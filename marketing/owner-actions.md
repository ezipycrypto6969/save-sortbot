# Owner to-do, week of Mon 21 Dec 2026 (from the marketing council, Sat 19 Dec)

At most 5 items. All 5 of last week's items are still open, so this week's new jobs are folded into them. **If you only do one thing, do #1. TikTok brought 76% of our views and has been off since 6 Dec.**

Sent at about 18:50 tonight: `dessert-gone` (19:30 tonight) says "Or went private. Your save goes too." We couldn't confirm that on Instagram's Help Centre (the deleted half is fine). Delete `queue/2026-12-19-3-dessert-gone.json` to hold it, or let it run.

1. **Still open (since 28 Nov): switch the doors back on.** (8 min)
   Why: TikTok is still off because Upload-Post paused your account after a failed payment. Instagram shows each reel to about 12 people, and we still don't know whether the account is limited.
   Steps: (a) Upload-Post: update the card and retry the payment, then check that one TikTok post goes through. (b) Instagram app → Settings → Account Status: if anything is flagged under recommendations, request a review, and tell Claude what it says. (c) Delete the near-copy reel `junk-drawer-b` on Instagram.

2. **Still open (since 7 Nov): bio, link and pins, with the DM line.** (8 min)
   Why: four reels a week ask people to DM a reel to @savesortai, and nothing on the profile says you can. 0 follows so far.
   Steps: Instagram → Edit profile. Check that the name reads SaveSort. Paste the bio from `drafts/2026-12-19/site-copy.md` and set the link to `savesortai.com/#try`. Pin `12-days-one-pile` and Sorty Ep 1. YouTube description: `drafts/2026-11-28/yt-channel.md`.

3. **Still open (since 13 Nov): re-capture the sorter screens, plus 2 new screenshots.** (15 min)
   Why: `engine/screens/` is the 16 Nov capture of the old site (old fonts, old labels on the report and topic shots). `hero.png` shows numbers that aren't ours. Five of the last 8 reels used the same screen. There's no picture of what Sorty sends back.
   Steps: run `engine/capture/capture_site.js` against the live site (it currently renders a local file, which is why the screens are old) and delete `hero.png`. Then DM one reel to @savesortai from a second account that doesn't follow us, and screenshot the reply. Do the same with the Send it to Sorty box. Save them as `engine/screens/dm-reply.png` and `send-it.png`.

4. **Still open (since 14 Nov): settle the clashing owner rules.** (3 min to reply)
   Why: the checkers keep guessing. (a) Pro: PRODUCT.md says it's live at A$1.99 a week; AGENT.md and CHECKER.md say it isn't launched. (b) Labels: CHECKER rule 1, AGENT.md line 152, `content/sorty.md` and `accounts/hypecheck.md` still use the old names. (c) Currency: AUD or USD? (d) Calls to action: AGENT.md's list (comment / follow / save / link) doesn't include the DM ask you added on 8 Dec. (e) `content/sorty.md` still has "That's a DM trap", which clashes with the DM ask. (f) Niche slides quoting saves "word for word" (NICHE.md) vs paraphrase only (CHECKER rule 4).
   Steps: reply to Claude in one line each, for example "rename labels everywhere; Pro: don't mention; USD; add dm to the CTA list; drop the DM-trap line; paraphrase".

5. **Still open (since 28 Nov): send us the numbers only you can see, and OK the stats fix.** (5 min)
   Why: we can't judge the DM test (4 reels a week) without your DM count. We also have no real viewer words to write from.
   Steps: (a) Reply "yes, fix the stats". That means: IG-only watch time, TikTok separate, add `test`/`cta`/`opening` columns, and flag rows over 100% or with 0 length. YouTube also shows 0 views for `guide-never-came` after 3.5 days; please check it's public. (b) Next Saturday morning, paste into a note: the daily lines from `savesortai.com/api/stats` for 14–27 Dec, how many people (not you) DMed a reel to @savesortai each day, and every comment or DM word for word, with names removed.

**When you have time (not this week):**
- Still open (since 11 Nov): connect Google Search Console (5 min). 9 blog posts, all unmeasured.
- Post one community answer yourself (`drafts/2026-12-19/community.md`). Check the subreddit's self-promotion rules first.
- Optional creator DM (`drafts/2026-12-19/outreach.md`): one small recipe creator who writes the full method in captions.
- Site proposals (`drafts/2026-12-19/site-copy.md`): the DM line under the hero, "worth doing" → "Do it", and the FAQ answer on Pro. Say "apply the site copy" if you want them.
- Carried over: Sorty Ep 3 (paid Kling clips; your call); `team/tools/caption.py` doesn't recognise DM asks; an "automated reply" note in the DM bot's first message.
