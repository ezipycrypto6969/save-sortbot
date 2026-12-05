# Owner to-do, week of Mon 7 Dec 2026 (from the marketing council, Sat 5 Dec)

At most 5 items. All 5 are still open from earlier weeks (last week's poster fix is done: Instagram has posted again since 29 Nov). **If you only do one thing, do #1: every reel is showing the old label names on screen while the voice says "Do it".**

1. **Still open (since 13 Nov): re-capture the sorter screens with your real export.** (10 min)
   Why: `engine/screens/` is still the 16 Nov capture. The chips, stat tiles and cards say "worth doing / need the video / be careful / Gated guides", and `hero.png` shows "312 reels / 21 worth doing", which aren't our numbers. Every reel from 29 Nov on used these, so the picture contradicts the voice. This week's writer can only use 3 safe shot types until it's done.
   Steps: run `node engine/capture/capture_site.js <site> <fonts> engine/screens <path to your saved_posts.html>` (or put the file where Sunday's writer can reach it and say "re-capture the screens"). Delete `hero.png` afterwards or ask Claude to.

2. **Still open (since 14 Nov): say yes or no to the label clean-up, and settle Pro.** (3 min to reply)
   Why: `CHECKER.md` rule 1, `content/sorty.md` (Sorty's stamp lines) and `accounts/hypecheck.md` still use the old names, and the site headline still says "30 worth doing". `PRODUCT.md` says Pro is live at A$1.99 a week and the site sells it; `AGENT.md` and `CHECKER.md` say it isn't launched and prices must be USD. The claims checker is working from rules that disagree.
   Steps: read `marketing/drafts/2026-11-28/site-copy.md` (3 small edits) and reply to Claude: "yes, rename the labels everywhere and apply the site copy", plus one line: "Pro is live, mention it in A$/USD" or "don't mention Pro".

3. **Still open (since 28 Nov): fix the stats, and check Instagram's Account Status.** (5 min)
   Why: 10 reels from 26–29 Nov are live on YouTube and TikTok but the stats skip them (they're marked `skipped`), so three styles can't be judged. Weeks are also compared at different ages, which made YouTube look like it collapsed (49 → 8) when most of that is age. And we still don't know whether Instagram is limiting the account (median ~7–11 views, but stories reach 100+).
   Steps: (a) reply to Claude: **"yes, fix the stats"**: count a reel when any platform posted it, save each reel's views at 72 hours, add YouTube viewed-vs-swiped, and fix the >100% watched and 0-length glitches. (b) Instagram app → Settings → Account Status: tell Claude whether anything is flagged under recommendations.

4. **Still open (since 7 Nov): profile, link and pins.** (8 min)
   Why: 0 followers and 0 TikTok profile views: people who like a reel have nowhere obvious to go.
   Steps: YouTube Studio → Customisation → Basic info: paste the channel description and add `savesortai.com/#try` (both in `drafts/2026-11-28/yt-channel.md`). Instagram → Edit profile: bio and link from `drafts/2026-11-21/site-copy.md`. Pin `gym-at-6` ("How to find a saved workout fast") and `nice-rental` on Instagram and TikTok, plus Ep 1.

5. **Still open (since 11 Nov): connect Google Search Console.** (5 min)
   Why: there are 7 blog posts (an 8th comes Sunday, on saved workout reels) and nobody can see whether anyone finds them.
   Steps: search.google.com/search-console → Add property → Domain `savesortai.com` → add the TXT record at your domain host → Verify → Sitemaps → submit `sitemap.xml`.

**When you have time (not this week):**
- Set the repo variable `TIKTOK_SOUND=off` (1 min): TikTok posts attach other people's trending tracks.
- AI reels: change "GTA 6 style" in `content/lessons.md` and your prompts to "3D game-engine render", with no GTA-like HUD, logo or font (a look isn't copyrightable, but naming the game invites lookalike trouble). Keep AI labels on. `nice-rental` ran 18.6 s, under your 30 s rule.
- Before the niche accounts connect: `poster/post_niche.py` sends `auto_add_music=true` and turns the AI label off on slideshows. Check music rights and the label.
- Sorter topics: there's no topic for recipes, travel, gifts or home, and "workout" or "budget" alone don't match. The piles our reels talk about land in "Everything else". Ideas in `drafts/2026-12-05/product-notes.md`.
- TikTok captions get "How many saved reels have you got? 👇" added automatically: a comment ask that gives the viewer nothing (your 1 Nov rule). Your call to remove it.
- Clock sound: `engine/build.py` only ticks on `stat` scenes, so "Clock's ticking" plays with no tick. Optional: add a tick to clock title cards.
- Post the community answer (`drafts/2026-11-28/community.md`) and, if you like it, the creator note in `drafts/2026-12-05/outreach.md`. Both you send yourself.
- Paste real comments and DMs into a note each week: the team still has no real viewer words.
