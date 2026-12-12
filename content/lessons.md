# Reel lessons (updated Sat 12 Dec 2026, by the analyst)

> **Owner rule, 8 Dec 2026 (AGENT.md):** 1 story reel a day at 7:30pm Perth, 7 a week. Every reel is a story: a character, a problem with a clock or stakes, an "aha" where SaveSort changes the ending, a call to action that fits. No template demo, guess, how-to or warning reels.

Data: `stats/summary.md` (Fri 11 Dec 23:42 Perth). Judged this week = posted 2–8 Dec (21 reels). 9–11 Dec (3 stories) are early signs. Judge on Instagram views, IG avg watch and follows (owner).

**Read this first: TikTok has been off since 6 Dec.** Every post since the 6 Dec 7am reel failed at the TikTok step: Upload-Post paused uploads because its subscription payment failed (owner to fix). So no TikTok numbers after 6 Dec. This is not a content problem.

**The big picture:** reach is now tiny everywhere. IG median views per reel: ~40 (mid-Nov) → 11 (last week) → 8 (this week). YouTube median ~10, and 0 for the last 3 reels. 0 shares on every reel, 0 follows. With numbers this small, most differences are noise; watch-time patterns repeated across several reels are the only things worth trusting.

## Do more of (confirmed)
- **Stories hold people longer than anything else we make.** `gym-at-6` IG 6.5 s, `nice-rental` 5.6 s, Sorty Ep 1/2 ~13 s, vs a week median of ~3 s. — confidence: medium-high
- **A real question the viewer wants answered keeps them watching.** `unsave-gone` IG 7.1 s, `learn-by-january` 6.8 s, `folders-for-saves` 6.2 s, `who-sees-collections` 6.0 s: the 4 best IG holds outside stories, all built on one open question. Use that inside stories now: the story's open question is one people really ask. — confidence: medium (watch time, 4 reels)
- **Everyday gym/routine piles.** `gym-at-6` IG 105, `leg-day-615` IG 16 in 1 day (best of the 1-a-day week so far), `january-workouts` and `morning-routines` IG 27 each. — confidence: low-medium
- **Problem first, a real SaveSort screen by scene 3** (carried over). — confidence: medium-high

## Stop doing (confirmed)
- **Copying one story script.** `shops-shut-at-9` and `leg-day-615` are `gym-at-6` line for line ("Still scrolling. A cat.", "That's not X. That's Y. Keep going.", "Twist: half are…", "N minutes left. One tap."). Results: IG 105 → 5 → 16. People who saw it once scroll past the copy. — confidence: medium
- **Made-up numbers as twists.** "Half your workout saves are smoothies", "half your money saves are crypto hype" aren't in our report. Breaks the owner's never-invent-numbers rule. — confidence: high (rule)
- **Template reels** (download/zip topics, guess, warning, signs, before-after, myth-fact, non-story funny-ads): ended by the owner's 8 Dec rule. This week's bottom 3 were all templates: `waiting-on-email` IG 1, `ai-tools-pile` IG 2, `156-one-tap` IG 3. — confidence: high

## Dropped this week
- **"Clock stories break through on Instagram"** (was confirmed): only 1 of 4 did (`gym-at-6` 105; `exam-at-9` 29, `shops-shut-at-9` 5, `leg-day-615` 16 early). A moving clock alone doesn't carry a reel. Back to testing as one shape among several.
- **"Result first" test closed, no answer:** only 2 judged (`dinner-at-7` IG 8 / 2.4 s, `learn-by-january` IG 4 / 6.8 s), and TikTok, the planned measure, went off.
- **19:30 slot test:** settled by the owner (everything posts at 19:30).

## Testing now
- **Question stories.** 3 of 7 stories hang on a real, checkable Instagram question (tag `"test": "question-story"`). Win = their median IG avg watch beats the other 4 by 1 s+.
- **DM call to action.** The owner's new "DM the reel to @savesortai" ask on 4 of 7 (`"cta": "dm"`). Win = any shares, DMs or follows; we've had 0 shares on every reel so far.
- **Is Instagram limiting the account?** IG reach has fallen 3 weeks running across every style. Owner still to check Account Status (asked twice before).

## Next week's instructions for the writer
- Mix: base 7 (all stories, owner rule), funny-ad 0, experiments 0 — total 7 (1 a day at 19:30, 14–20 Dec). Tests run inside the stories as `"test"` tags.
- **7 different stories, not 7 copies.** Each has a different situation, a different twist and a different scene order. Don't reuse lines from `gym-at-6`, `shops-shut-at-9` or `leg-day-615`: no "Still scrolling", "Keep going", "Twist: half are…" or "One tap" scenes. Max 1 gym story, max 1 money story.
- **A character:** "you" in a moment, or a named everyday character (clearly a story, never presented as a real user or review). Something changes because of SaveSort; that's the aha.
- **3 question stories** (`"test": "question-story"`): the open question is one people really ask about saves (e.g. does the creator know I saved it; where did my saved reel go; can I get it back after unsaving). The checker confirms the answer at help.instagram.com.
- **Twists only from real things:** our report (156 saves: 30 Do it, 65 Watch it, 10 Skip it, 22 Locked) or what a real screen shows. Never "half your X are Y".
- Hooks: scene-1 vo max 8 words: a moment plus what's at stake. Real SaveSort screen by scene 3 (the sorted pile, a topic or "Send it to Sorty"); the zip drop, if needed, in one line later.
- CTA: 4 reels "DM the reel to @savesortai" / "Send it to Sorty" (`"cta": "dm"`), with a reason the viewer gets (the verdict). 3 reels link ask. Never both in one reel.
- Length: 30–35 s (never under 30). Every queue file needs `"duration"`.
- yt_title: a question or how-to someone would type; none repeated within 2 weeks.

## Niche accounts
- Gym, kitchen, hype check: still not connected (`accounts/status.json`), nothing posted, no data. They also post through Upload-Post, which is paused until its payment is fixed.
- Until there's data, writers follow `accounts/NICHE.md`: slide 1 names a concrete moment, SaveSort release slide last, current label names, quotes from saves word for word.

## Owner notes (carried over)
- **Sorty episodes (14 Nov):** Ep 1 v2 and Ep 2 are our best on watch time and shares. Story shape (stakes, question, twist, rehook), 8 moving Kling 3 Pro clips from our Sorty stills, real SaveSort screens as the twist, one-word captions, cool light for the problem and gold for the win; build with `episodes/tools/build_ep01b.py` + `node render.mjs`. Owner's own track only; never stills with zoom. Claims check needed.
- **AI video reels (29 Nov):** hard cuts between 5–6 angles opening on a wide shot; 3D game-engine look; Nano Banana Pro refs → Seedance 2.5 (15 s, 9:16) → our edit with a real SaveSort phone insert. Post through this repo's queue; Upload-Post is TikTok only.
