# Owner to-do, week of Mon 14 Dec 2026 (from the marketing council, Sat 12 Dec)

At most 5 items. Last week's 5 are all still open; two new jobs are folded into them so the list stays at 5. **If you only do one thing, do #1: TikTok brought 76% of our views and has been off since 6 Dec.**

Already sent at 18:48 tonight: `alarm-at-5` (19:30 today) invents "half of them are the same speech" and copies the `gym-at-6` lines. Tomorrow's `12-days-one-pile` is true but is a demo, not a story (your 8 Dec rule); keep it or delete it, your call.

1. **New + still open (since 28 Nov): switch the doors back on.** (8 min)
   Why: TikTok has been off since 6 Dec because Upload-Post paused your account after its subscription payment failed. Instagram shows each reel to about 8 people, and we still don't know whether the account is limited.
   Steps: (a) Log in to Upload-Post, update the payment card on your subscription and retry the payment, then check that one TikTok post goes through. (b) Instagram app → Settings → Account Status: if anything is flagged under recommendations, ask for a review, and tell Claude what it says. (c) Delete the reel `junk-drawer-b` on Instagram: it's a near-copy of the 8 Nov reel, and Instagram recommends recycled-looking reels less.

2. **Still open (since 13 Nov): re-capture the sorter screens, plus 2 new screenshots.** (15 min)
   Why: `engine/screens/` is still the 16 Nov capture with the old labels, and `hero.png` shows "312 reels / 21 worth doing" (not our numbers). Four reels this week ask people to DM a reel to Sorty, and we have no real picture of what comes back.
   Steps: run `node engine/capture/capture_site.js <site> <fonts> engine/screens <path to your saved_posts.html>` and delete `hero.png`. Then on your phone, DM one reel to @savesortai from a second account that doesn't follow us (this also checks it doesn't get stuck in Requests), and screenshot Sorty's reply. Do the same with the Send it to Sorty box on savesortai.com. Put both in `engine/screens/` (e.g. `dm-reply.png`, `send-it.png`).

3. **Still open (since 14 Nov): say yes or no to the label clean-up, and settle Pro.** (3 min to reply)
   Why: `CHECKER.md` rule 1, `content/sorty.md` stamp lines and `accounts/hypecheck.md` still use the old label names. `PRODUCT.md` says Pro is live at A$1.99 a week; `AGENT.md` and `CHECKER.md` say it isn't launched and prices must be USD. Until you decide, reels say nothing about Pro.
   Steps: read `marketing/drafts/2026-12-12/site-copy.md` and reply to Claude: "yes, rename the labels everywhere" plus "Pro is live, mention it in A$/USD" or "don't mention Pro". Optional: "apply the site copy".

4. **Still open (since 7 Nov): profile, link and pins, now with the DM line.** (8 min)
   Why: 0 followers and 0 shares. The bio doesn't say people can DM a reel to Sorty, which is the easiest way in.
   Steps: Instagram → Edit profile: make sure the name reads SaveSort (Sorty's fallback reply tells people to pick "SaveSort"), paste the bio and link from `drafts/2026-12-12/site-copy.md`. YouTube Studio → Customisation → Basic info: description and `savesortai.com/#try` from `drafts/2026-11-28/yt-channel.md`. Pin `gym-at-6` and Sorty Ep 1 on Instagram.

5. **Still open (since 28 Nov): fix the stats, and send us the numbers that judge the DM test.** (5 min a week)
   Why: we can't see whether anyone visits the site or DMs Sorty, so this week's DM test can't be judged without you. The stats also skip 10 reels from 26–29 Nov and mix TikTok and Instagram watch time.
   Steps: (a) Reply "yes, fix the stats" (count a reel when any platform posted it, add `test` and `cta` columns, separate IG and TikTok watch time, fix the >100% and 0-length rows). (b) Next Saturday morning, paste into a note: the daily lines from `savesortai.com/api/stats` for 7–20 Dec, how many people (not you) DMed a reel to @savesortai each day, and up to 5 of their messages with names removed.

**When you have time (not this week):**
- Still open (since 11 Nov): connect Google Search Console (5 min). There are 8 blog posts and nobody can see whether anyone finds them.
- Post one community answer yourself (`drafts/2026-12-12/community.md`): check that subreddit's self-promotion rules first.
- Sorty Ep 3 (Ep 1/2 held 12.7–12.9 s and earned our only shares; Ep 1 promised "Sorty vs your recipe saves"). It needs paid Kling clips: your call.
- `team/tools/caption.py` doesn't count "DM it to @…" as a call to action, and lets "Send this to…" sneak in as a second ask. Small tool fix if you want it.
- Add a short "automated reply" note to the DM bot's first message (Meta recommends it).
- Carried over: `TIKTOK_SOUND=off`; "GTA 6 style" → "3D game-engine render"; niche poster `auto_add_music` and the AI label; topics for recipes, travel, gifts and home.
