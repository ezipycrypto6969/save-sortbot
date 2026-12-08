# Reel lessons (updated Sat 5 Dec 2026, by the analyst)

> **Owner decision, 8 Dec 2026:** 1 story reel a day at 7:30pm Perth replaces 3 template reels a day. Reason: ~100 template reels got a median ~150 views, 5–7% watched and 0 followers, while the story reels held people about 3× longer. Non-story reels queued for 3am/7am were set to `held`. Judge stories on Instagram views, % watched and follows.

Data: `stats/summary.md` (4 Dec 09:25 Perth) + queue `stats`. Judged this week = posted 29 Nov–1 Dec (8 reels); 2–4 Dec are early signs. Instagram posting works again from 29 Nov (the 26–28 Nov reels were skipped on IG). **Those 10 skipped reels are live on YouTube and TikTok but have no stats** (`status: skipped` isn't collected), so `midnight-algorithm` (story), `ten-second-find` (crazy-hook) and `watch-them-sort` (before-after) can't be judged.

**How to read the numbers.** TikTok gives nearly every reel 70–330 views and 1.2–3.5 s watched whatever it is; 1 new follower ever. Judge on Instagram views + IG avg watch and YouTube views. Ignore `156-zero` / `full-tutorial` >100% watched (glitches). IG avg watch on under 10 views is noise.

**The big picture this week:** Instagram reach is still low (median 11 IG views per reel, same as last week) and YouTube fell too (median 9, was 47 last week; best this week 49). The only reels that broke through were **stories**.

## Do more of (confirmed)
- **Stories with a running clock.** `gym-at-6` ("Gym at 6. 40 workouts.", clock 5:40 → 5:50) IG 104 / 6.5 s in 14 hours; owner's AI story `nice-rental` IG 132 / 5.6 s (30% watched, our best non-episode). Every other reel this week got IG 1–46. Same reason as the episodes: one question stays open (which workout before 6?) and each scene moves the clock. `exam-at-9` (IG 29 / 3.6 s) had a deadline but no clock moving on screen. — confidence: medium (2 clear wins, 1 early)
- **Story episodes hold people longest** (carried over: Ep 1/Ep 2 IG ~13 s). — confidence: medium-high
- **Jokes about the viewer's own pile, not Sorty.** `january-workouts` ("37 workouts saved. January, apparently.") 227 views, best TikTok hold of the week (3.1 s), IG 27. — confidence: low-medium
- **Problem first, SaveSort on screen by scene 3, product-first** (carried over). — confidence: medium-high

## Stop doing (confirmed)
- **Reels about the download itself.** `zip-one-file` (IG 5 / 0.9 s, YT 6), `waiting-on-email` (IG 1, YT 6), `nothing-uploaded` (IG 5, YT 5): the 3 weakest of the week. Getting the zip is a chore, not a reason to watch. Mention it in one line inside a reel, never as the topic. — confidence: medium
- **Crazy-warning / fake-warning openers.** `one-pile-warning` IG 6 / 2.2 s, 0.7% engagement; `unsave-regret` IG 12 / 2.9 s last week. Style retired. — confidence: medium
- **Guess reels, "Be honest." callouts, inside-joke funny-ads, tip-led reels** (carried over). — confidence: medium / high

## Dropped this week
- "Plain search-question `yt_title`s get YouTube views" (was confirmed): every reel this week had one and YouTube still fell to a median of 9. Keep writing them (they cost nothing) but they don't carry a reel. Back to testing.
- "Real-question reels win": `who-sees-collections` IG 20, `folders-for-saves` IG 7 / YT 49. Only `who-sees-saves` (IG 123) ever won. Cut from 3 to 2 a week.

## Testing now
- **Show the result before the zip.** Every reel this week used the same order (cold open, talk, "DROP THE ZIP IN" at scene 3) and % watched is 4–10% everywhere. Test: in 5 reels, scene 3 is the sorted screen or a topic tap; the zip drop comes later in one line. Win = those 5 average higher TikTok avg watch than the other 16.
- **19:30 slot.** This week's IG median by slot: 19:30 39, 03:00 6, 07:00 5. Earlier weeks also had 03:00 weakest. Put the stories at 19:30. Owner decides on moving the 03:00 time.
- **exp-before-after** (1 slot), **exp-signs** and **exp-myth-fact** (new, 1 each). See `content/styles.md`.
- **Is Instagram limiting the account?** IG median ~10 for 2 weeks across styles, but 2 stories reached 100+, so the account can still reach people. Owner still to check Account Status.

## Next week's instructions for the writer
- Mix: base 17, funny-ad 1, experiments 3 (`exp-before-after` 1, `exp-signs` 1, `exp-myth-fact` 1) — total 21.
- **3 clock stories (base, `"hook_type": "story"`), all at 19:30.** Model: `2026-12-03-3-gym-at-6`. An everyday moment with a time ("Dinner at 7.", "Flight at 6 AM.", "Party Saturday. No gift."), the viewer is "you", the on-screen time moves forward in at least 3 scenes, one question stays open until the final SaveSort screen, a small twist mid-way. Real report numbers only. Not about AI tools.
- **2 real-question reels** (base, `"hook_type": "question"`), Help-Centre-checkable, `yt_title` = the question.
- **0 reels whose topic is the data download, the zip, the email wait or privacy.** One line inside a reel is fine.
- **5 reels test "result first":** scene 3 is a `screen` showing sorted topics or a topic tap; the zip drop comes later. Add `"test": "result-first"` to those 5.
- Topics: everyday piles (workouts, recipes, gifts, trips, money, home). Max 1 reel about AI tools.
- Funny-ad (1) at 07:00: the joke is the viewer's pile, like `january-workouts`. Not Sorty's life.
- Hooks: keep the AGENT.md cold open. Scene-1 vo max 8 words, names a moment (a time, a day, a deadline) plus the viewer's saves. No warnings, guesses or callouts.
- yt_title: still a question or how-to someone would type; none repeated within 2 weeks.
- Length: 30–32 s (never under 30). Trim the middle, not the demo.
- Asks: link ask on most; 1 "send this to the friend who…" on a story. Tag `"cta"`. Every queue file needs `"duration"`.

## Niche accounts
- Gym, kitchen, hype check: still nothing posted; `accounts/status.json` shows none connected (owner to-do). No lessons yet.
- Until there's data, writers follow `accounts/NICHE.md`: slide 1 names a concrete moment ("Gym at 6. Which workout?" works on the main account), SaveSort release slide last, current label names, quotes from saves word for word.

## Animated Sorty episodes (owner, 14 Nov 2026)
- Ep 1 v2 and Ep 2 are our best reels on watch time and shares. Keep improving every episode; keep what worked: a story (stakes, question, twist, rehook), 8 moving Kling 3 Pro clips from our Sorty stills (~4,000 credits), real SaveSort screens as the twist, one-word captions, cool light for the problem and gold for the win, Sorty's usual voice; build with `episodes/tools/build_ep01b.py` + `node render.mjs`.
- Music: the owner's own track ("reel sound ai", the bluewatercandy sound). Never someone else's sound. Never stills with zoom ("AI slop"). Episodes need the claims check (owner can approve in chat). Add `"duration"` to episode queue files.

## AI video reels (Higgsfield / Seedance, owner, 29 Nov 2026)
- Every AI reel prompt asks for **hard cuts between 5-6 camera angles**, opening on a **wide establishing shot**. Never one continuous zoomed shot.
- Look: **3D game-engine render** (GTA 6 style, PS2-era character look), not 2D. Push harder on real 3D.
- Flow: Nano Banana Pro wide shot + character close-up as references → Seedance 2.5, 15 s, 9:16, native voices → our edit (subtitles, HUD, real SaveSort phone insert, retro end card).
- Post through this repo's queue (Instagram + YouTube main accounts). Upload-Post is only for TikTok; its "savesort" profile is linked to the gym IG/YouTube.
- `nice-rental` (first one) was the week's best IG reel (132 / 5.6 s): the story shape works here too.
