"""Publishes the next due reel from queue/ to Instagram (official Instagram API with Instagram Login).

Runs inside GitHub Actions. Needs env: IG_USER_ID, IG_ACCESS_TOKEN.
The video for queue/<id>.json lives as <id>.mp4 on the "media" branch (rewritten weekly with only upcoming reels).
Posts at most one reel per run. Set repo variable PAUSED=true to stop posting, DRY_RUN=true to test without posting.
"""
import platform_copy, datetime as dt, glob, json, os, subprocess, sys, time, urllib.parse, urllib.request

API = "https://graph.instagram.com/v21.0"
IG_USER = os.environ["IG_USER_ID"].strip()
TOKEN = "".join(os.environ["IG_ACCESS_TOKEN"].split())  # drop stray spaces or line breaks from pasting
DRY = os.environ.get("DRY_RUN", "").lower() == "true"


def call(method, url, params=None, data=None, headers=None, soft=False):
    if params: url += ("&" if "?" in url else "?") + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, data=data, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            return json.loads(r.read() or b"{}")
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")
        if soft:
            print(f"::warning title=Instagram option not accepted::{body[:400]}".replace(TOKEN, "***")); return None
        msg = f"Instagram API error {e.code} on {url.split('?')[0]}: {body}".replace(TOKEN, "***")
        if "190" in body or "OAuth" in body:
            msg += " -- The Instagram token is wrong or expired. Generate a new one in the Meta app and update the IG_ACCESS_TOKEN secret."
        print(f"::error title=Instagram said no::{msg}")  # shows on the run's summary page
        raise SystemExit(msg)


def ig_ready(src, dst):
    """Re-mux to Instagram's Reels spec: AAC 128 kbps / 48 kHz, no MP4 edit lists, moov atom first."""
    if subprocess.run(["which", "ffmpeg"], capture_output=True).returncode:
        subprocess.run(["sudo", "apt-get", "update", "-qq"], check=True)  # runner images no longer ship ffmpeg; install fails without a fresh package list
        subprocess.run(["sudo", "apt-get", "install", "-y", "-qq", "ffmpeg"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-map", "0:v:0", "-map", "0:a:0", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "128k", "-ar", "48000", "-ac", "2", "-use_editlist", "0",
                    "-movflags", "+faststart", dst], check=True)


def head(url):
    """(status, content-type) of a URL, as seen from the runner."""
    r = subprocess.run(["curl", "-sIL", "--max-time", "30", "-o", "/dev/null", "-w", "%{http_code} %{content_type}", url],
                       capture_output=True, text=True)
    code, _, ctype = r.stdout.strip().partition(" ")
    return code, ctype


def public_url(path, name):
    """Instagram fetches the video from a public link.
    1. VIDEO_BASE_URL (repo variable) if you host the videos yourself.
    2. GitHub Pages for this repo's "media" branch (works once the repo is public and Pages is on).
    3. Otherwise a short-lived public file host (deleted automatically)."""
    base = os.environ.get("VIDEO_BASE_URL", "").strip()
    if base: return base.rstrip("/") + "/" + name
    repo = os.environ.get("GITHUB_REPOSITORY", "")
    if "/" in repo:
        owner, rname = repo.split("/", 1)
        url = f"https://{owner.lower()}.github.io/{rname}/{name}"
        code, ctype = head(url)
        print(f"GitHub Pages link {url}: {code} {ctype}")
        if code == "200" and ctype.startswith("video/"): return url
    hosts = [
        ["curl", "-sS", "--fail", "--max-time", "240", "-F", f"file=@{path}", "https://tmpfiles.org/api/v1/upload"],
        ["curl", "-sS", "--fail", "--max-time", "240", "-F", "reqtype=fileupload", "-F", "time=24h", "-F", f"fileToUpload=@{path}",
         "https://litterbox.catbox.moe/resources/internals/api.php"],
    ]
    for cmd in hosts:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=300)
        out = r.stdout.strip()
        if r.returncode == 0 and out:
            if out.startswith("{"):  # tmpfiles.org answers with JSON; the direct-download link has /dl/
                try: out = json.loads(out)["data"]["url"].replace("tmpfiles.org/", "tmpfiles.org/dl/", 1).replace("http://", "https://")
                except Exception: continue
            if out.startswith("https://"):
                code, ctype = head(out)
                print(f"File host link {out}: {code} {ctype}")
                if code == "200": return out
        print(f"File host failed ({cmd[-1]}): {r.stderr.strip()[:200]} {out[:200]}")
    raise SystemExit("Couldn't put the video on a public link for Instagram. Try again later.")


def due_item():
    now = dt.datetime.now(dt.timezone.utc)
    items = []
    for p in sorted(glob.glob("queue/*.json")):
        spec = json.load(open(p))
        if spec.get("status") != "queued": continue
        if spec.get("check") == "pending": continue  # not yet passed by the claims checker
        if "instagram" not in spec.get("platforms", ["instagram", "youtube", "tiktok"]): continue  # not for this platform
        when = dt.datetime.fromisoformat(spec["post_at"])
        if when <= now + dt.timedelta(minutes=20): items.append((when, p, spec))
    return min(items)[1:] if items else (None, None)


def main():
    if os.environ.get("PAUSED", "").lower() == "true":
        print("PAUSED is set; not posting."); return
    if DRY:  # check the token works before anything else
        me = call("GET", f"{API}/me", {"fields": "user_id,username", "access_token": TOKEN})
        print(f"Token OK for @{me.get('username')} (user_id {me.get('user_id')})")
    path, spec = due_item()
    if not path and DRY:  # in test mode, rehearse with the next queued reel even if it isn't due yet
        nxt = sorted((json.load(open(p))["post_at"], p) for p in glob.glob("queue/*.json") if json.load(open(p)).get("status") == "queued")
        if nxt: path = nxt[0][1]; spec = json.load(open(path))
    if not path:
        print("Nothing due."); return
    vid = f"{spec['id']}.mp4"
    subprocess.run(["git", "fetch", "--depth", "1", "origin", "media"], check=True)
    with open("reel.mp4", "wb") as f:
        subprocess.run(["git", "show", f"FETCH_HEAD:{vid}"], stdout=f, check=True)
    size = os.path.getsize("reel.mp4")
    print(f"Posting {spec['id']} ({size/1e6:.1f} MB)")
    if DRY:
        print("DRY_RUN: would post with caption:\n" + platform_copy.ig_caption(spec)); return
    # 1. give Instagram a public link to the video (resumable upload needs Facebook Login, so we use video_url)
    ig_ready("reel.mp4", "ig.mp4")
    video_url = public_url("ig.mp4", vid)
    print(f"Video is at {video_url}")
    params = {"media_type": "REELS", "video_url": video_url, "caption": platform_copy.ig_caption(spec),
              "share_to_feed": "true", "thumb_offset": spec.get("cover_offset_ms", 1500), "access_token": TOKEN}
    c = None
    if spec.get("ig_trial"):  # trial reel: shown to non-followers first; Meta shares it with followers if it does well
        grad = spec.get("ig_trial_graduation", "SS_PERFORMANCE")
        c = call("POST", f"{API}/{IG_USER}/media", {**params, "trial_params": json.dumps({"graduation_strategy": grad})}, soft=True)
        if not c:  # posting it normally would put a near-duplicate of its A version on the grid
            spec.update(status="skipped", skip_reason="Instagram refused the trial reel (account can't use trial reels yet); not posted as a normal reel to avoid a duplicate")
            json.dump(spec, open(path, "w"), ensure_ascii=False, indent=2)
            print("Trial reels not available for this account; skipped (no duplicate post)"); return
        print("Posting as a trial reel")
    if not c:
        c = call("POST", f"{API}/{IG_USER}/media", params)
    cid = c["id"]
    # 3. wait for Instagram to process it
    for _ in range(60):
        st = call("GET", f"{API}/{cid}", {"fields": "status_code,status", "access_token": TOKEN})
        if st.get("status_code") == "FINISHED": break
        if st.get("status_code") in ("ERROR", "EXPIRED"):
            print(f"::error title=Instagram couldn't process the video::{st} (video link: {video_url})")
            raise SystemExit(f"Processing failed: {st}")
        time.sleep(10)
    else:
        raise SystemExit("Timed out waiting for Instagram to process the video")
    # 4. publish
    pub = call("POST", f"{API}/{IG_USER}/media_publish", {"creation_id": cid, "access_token": TOKEN})
    info = call("GET", f"{API}/{pub['id']}", {"fields": "permalink", "access_token": TOKEN})
    spec.update(status="posted", posted_at=dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
                media_id=pub["id"], permalink=info.get("permalink"))
    json.dump(spec, open(path, "w"), ensure_ascii=False, indent=2)
    print(f"Posted: {info.get('permalink')}")


if __name__ == "__main__":
    main()
