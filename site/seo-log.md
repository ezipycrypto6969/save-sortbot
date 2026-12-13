# SEO log

The SEO worker (`SEO.md`) adds an entry here every week: what went live, the search phrase it targets, and what it learned.

## 2026-11-11: blog launched

- Published with the site revamp: `how-to-organise-instagram-saved-posts` (organise instagram saved posts), `download-instagram-saved-posts` (download instagram saved posts), `comment-for-the-guide-reels` (comment for the guide reels), `spot-hype-reels` (how to spot hype reels).
- Noticed: Instagram now shows "Export your information" instead of "Download your information" for some accounts, and is renaming Accounts Center to "Meta Account" for some people. The guides mention both names.
- Ideas for next posts: how to find a saved reel on Instagram; how to delete or unsave everything at once; what Instagram's data export contains; how to save a recipe from a reel so you actually cook it.
- To do (owner): connect Google Search Console and submit `https://savesortai.com/sitemap.xml`.

## 2026-11-15: find a saved reel

- **Published:** `find-saved-reel-instagram` ("How to find a saved reel on Instagram (and when you can't)"). Target phrase: **how to find saved reels on instagram** (also "where are my saved reels", "search saved reels instagram").
- **Why this one:** first idea on last week's list, a common everyday question, and none of our posts answered it. SaveSort fits honestly: Instagram has no search inside Saved, so the export (browser Find in page) and topic sorting are real answers.
- **Ranking now:** how-to pages on techloy.com, contentstudio.io, lilachbullock.com, guidingtech.com, beebom.com (watch history). All give the menu path; none explain how to search old captions.
- **Steps checked against:** lilachbullock.com (updated 13 Nov 2026: profile → menu → Saved → All posts → reels icon; no search inside Saved; deleted/private reels vanish without notice), contentstudio.io (updated 1 Apr 2026), techloy.com (June 2025), guidingtech.com (Your activity → Likes, filter to Reels; web: More menu → Saved). Watch history (beebom.com, Jan 2026) is only one source, so the post says "some versions of the app". Instagram's own help pages render blank without JavaScript, so couldn't be read directly.
- **Updated:** linked the new post from `how-to-organise-instagram-saved-posts` and `download-instagram-saved-posts` (added a "Search it" tip there); set `updated` 2026-11-15 on both. Label names in all posts already current.
- **Checks:** build passed; 390/768/1440 px screenshots reviewed, no sideways scroll, no text under 12px, body 18px+, no console errors. Lighthouse not installed on this machine, so not run this week.
- **Noticed:** people want to *search* their saves. SaveSort's report has topic/label filters but no text search; a caption search box in the report would be a natural feature (suggestion for the owner, not built).
- **Next ideas:** how to unsave/delete all saved posts at once; what Instagram's data export contains; how to save a recipe from a reel so you actually cook it.

## 2026-11-22: unsave all saved posts

- **Published:** `unsave-all-instagram-saved-posts` ("How to unsave all saved posts on Instagram"). Target phrase: **how to unsave all saved posts on instagram** (also "delete all saved posts instagram", "unsave everything instagram").
- **Why this one:** top of last week's idea list, a common everyday question, no post of ours answered it, and it pairs with this week's reel (Mon 23 03:00, "Unsaving all? You'll regret it."). SaveSort fits honestly: download and sort first, then clear the rest.
- **Ranking now:** guidingtech.com (updated Aug 2024), alphr.com (Sep 2023), codeitbro.com (updated Oct 2025), techcult.com (Jun 2023). None warns about giving passwords to "unsave all" extensions.
- **Steps checked against:** the four pages above. They disagree on whether every phone shows Select in Saved (iOS yes; Android mixed) and on whether deleting a collection unsaves its posts (techcult and codeitbro: no; alphr 2023: yes). The post says so plainly and tells readers to check All posts. Instagram's own help pages still render blank without JavaScript.
- **Updated:** linked the new post from `download-instagram-saved-posts` (backup tip) and `how-to-organise-instagram-saved-posts` (unsave tip); set `updated` 2026-11-22 on both.
- **Checks:** build passed; 390/768/1440 px screenshots: no sideways scroll, no text under 12px, no console errors (served over http). Lighthouse not installed here, not run.
- **Noticed:** every ranking page leans on third-party unsave extensions. A "what to keep before you clear your saves" angle is our honest edge.
- **Next ideas:** what Instagram's data export contains; how to save a recipe from a reel so you actually cook it; can people see what you save on Instagram (pairs with Wed 25 reel).

## 2026-11-29: can people see what you save

- **Published:** `can-people-see-what-you-save-instagram` ("Can people see what you save on Instagram?"). Target phrase: **can people see what you save on instagram** (also "does instagram notify when you save a post", "can you see who saved your instagram post", "who can see my saved collections").
- **Why this one:** chosen by the marketing brief (D7): `who-sees-saves` was our best Instagram reel in a quiet week, it pairs with this week's Wed 2 Dec "who sees collections" reel, and no post of ours answered it. SaveSort fits honestly: private saves are a reason not to hand your login to an app; the export plus an in-browser sort keeps them private.
- **Ranking now:** guidingtech.com (Jul 2024), romper.com (old), dexerto.com (updated Sep 2024), stealthoptional.com, entrepreneurshiplife.com, peekstories.com (2026), nichepursuits.com. Most are short and dated; few explain collaborative collections, which is the one real exception.
- **Facts checked against:** Instagram's own pages: business.instagram.com/blog/introducing-saved-posts (saved posts "only visible to you"), about.instagram.com/blog/announcements/introducing-new-ways-to-organize-your-saved-posts (collections private, only you can see them), help.instagram.com/iphone-app/3129045784070725 (collaborative collections let you and others see and add posts; page body renders blank without JavaScript, the description confirms it). No notification on save: guidingtech.com (2024), nichepursuits.com, contentstudio.io (updated 17 Nov 2026). Save count only, never who, professional accounts: dexerto.com (2024), spacecoastdaily.com (Jan 2025), nichepursuits.com, view-ig-story.com; saves listed as an Insights metric: lilachbullock.com (updated 11 Nov 2026). Collaborative collection steps, linked chat, members add/remove, no public link: contentstudio.io (17 Nov 2026), techcrunch.com (Mar 2023). Kontentino's page (quoting Instagram's head) couldn't be opened this week, so it isn't relied on.
- **Cut:** "unsaving doesn't notify anyone" (only one 2024 source), screenshot claims, collaborative-collection member limits and "can't be made private again" (one non-official source), a "no setting turns it on" line.
- **Updated:** `how-to-organise-instagram-saved-posts`: collections line now says "unless you make a collaborative one" with a link to the new post, plus the brief's new H2 "How do I go through hundreds of old saves fast?" (download, sort, start with the 30 Do it). `download-instagram-saved-posts`: "Keep it private" tip linking to the new post. Set `updated` 2026-11-29 on both.
- **Checks:** build passed (14 pages, 7 posts); new post 628 words; links checked. 390/768/1440 px screenshots of the new post (and the two updated posts measured): no sideways scroll, no text under 12px, prose 18.5px, no console errors (served over http). Lighthouse not installed here, not run.
- **Noticed:** the organise post said collections are "only you can see them", which was out of date once collaborative collections arrived; fixed. People asking about privacy of saves are also the people wary of "unsave all" extensions; a privacy angle runs through both.
- **Next ideas:** how to search your Instagram saved posts (no search inside Saved is confirmed in our find post); who can see your saved collections (now partly covered here, so fold into this post rather than a new one); Instagram watch history vs Saved.

## 2026-12-06: organise saved workout reels

- **Published:** `organise-saved-workout-reels-instagram` ("How to organise saved workout reels on Instagram"). Target phrase: **how to organize saved workout videos instagram** (also "saved workouts instagram", "workout collection instagram").
- **Why this one:** the marketing brief's D7 outline (`marketing/drafts/2026-12-05/seo-page.md`): `gym-at-6` was last week's best reel, `january-workouts` the best TikTok hold, Thu 10 Dec's clock story is leg day, and no post of ours covered workouts. Everyday topic, SaveSort fits honestly (sort the backlog, then file keepers into collections).
- **Ranking now:** a workout-organiser app listing (apps.apple.com, "FitSaver"), bustle.com and socialmediaexaminer.com collection how-tos (old), androidcentral.com, online-tech-tips.com, zapier.com "save to collection". None is about workouts specifically or about which saves to keep; ours is the only one with a "routine collections" answer.
- **Facts checked against:** collection steps and "press and hold the bookmark" reuse the wording already checked in `how-to-organise-instagram-saved-posts`; privacy line links to `can-people-see-what-you-save-instagram`. Topic rule checked in `site/public/app.js` (LIFE regex: health, sleep, gym, fitness, nutrition, cleaning, parent…): "workout" alone is **not** a keyword, so the post says captions mentioning gym, fitness or nutrition land in Health & lifestyle and admits others can land in Everything else. Do it / Watch it wording matches the home page ("The steps are in the caption"). Numbers: Health & lifestyle 8 and Watch it 65 of 156 (our sample report).
- **Updated:** `how-to-organise-instagram-saved-posts`: one line linking the new post; `updated` 2026-12-06.
- **Checks:** build passed (15 pages, 8 posts); new post ~640 words; links checked. 390/768/1440 px screenshots of the new post and the updated organise post: no sideways scroll (scrollWidth = viewport), smallest text 14px, body 18–20px, no console errors (served over http). Lighthouse not installed here, not run.
- **Noticed:** the sorter has no "workout" keyword, so a caption like "leg day workout 🔥" may miss Health & lifestyle. Product suggestion for the owner: add workout|exercise|squat to the LIFE pattern (not done here: SEO worker doesn't touch app.js).
- **Next ideas:** how to see reels you liked on Instagram (pairs with Fri 11 reel; path is Your activity → Interactions → Likes, 300 most recent); what happens when you unsave a post (pairs with Mon 7 reel).

## 2026-12-13: save recipes from Instagram reels

- **Published:** `save-recipes-from-instagram-reels` ("How to save recipes from Instagram reels"). Target phrase: **how to save recipes from instagram reels** (also "saved recipe reel disappeared", "comment RECIPE reel").
- **Why this one:** the CMO's D7 suggestion (`marketing/drafts/2026-12-12/seo-page.md`), on our idea list since 11 Nov, never written. Pairs with this week's kitchen stories (Fri 18 bread, Sat 19 vanished dessert reel). First post to mention the Instagram DM bot (@savesortai) and the Send it to Sorty box.
- **Ranking now:** recipe-app pages (cooklang.org, deglaze.app, flavorish.ai, stashcook, plantoeat, Pestle on techcrunch.com). All sell an app; none covers vanished saves or "comment RECIPE" gating.
- **Facts checked against:** a saved reel goes when the creator deletes it or goes private (contextbolt.com/blog/instagram-saved-posts, lilachbullock.com/how-to-find-saved-reels-on-instagram, unfollr.com); collection steps reuse wording already checked in the workout and organise posts; DM bot and website check per PRODUCT.md (free check reads the caption and searches the web, doesn't watch the video). Topic rule from `site/public/app.js`: no recipe topic, so the post says recipes land in whichever topic matches or Everything else. Numbers: 156, 65 Watch it, 22 Locked (our sample report).
- **Cut / softened:** "the recipe is often on their website" → "may already be"; no speed promise for the DM reply.
- **Updated:** `comment-for-the-guide-reels`: one line linking the new post; `updated` 2026-12-13.
- **Checks:** build passed (16 pages, 9 posts); ~650 words; 390/768/1440 px: no sideways scroll, smallest text 14px, body 18–20px, no console errors (served over http). Lighthouse not installed here, not run.
- **Next ideas:** how to find a reel you watched but didn't save (Watch history: sort by date or filter by account; pairs with Thu 17 reel); does Instagram tell someone when you save their reel (largely covered by `can-people-see-what-you-save-instagram`; fold in, don't duplicate).
