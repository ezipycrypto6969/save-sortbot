# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The general public with an overgrown Instagram Saved tab: everyday people who save reels about recipes, workouts, money, side hustles, AI tools and self-improvement, then never open them again. Most arrive on a phone, often straight from a SaveSort reel on Instagram, YouTube Shorts or TikTok. They are not developers or AI enthusiasts; someone who could build SaveSort themselves is not the customer (owner, confirmed 12 Nov 2026).

Their job: turn hundreds of saved reels into a short list of things worth doing, without logging in anywhere or handing over their data.

## Product Purpose

SaveSort reads the Saved file from Instagram's own data export and sorts every save by topic, with one of four labels: **Do it**, **Watch it**, **Skip it**, **Locked**. Success means a visitor drops in their zip (or loads the sample), sees their saves sorted, and acts on the Do it list. Some go on to Pro for AI breakdowns.

## Positioning

The sorting happens entirely in the visitor's browser. The file is never uploaded, there is no Instagram login, and it uses Instagram's official export rather than scraping. SaveSort also calls out hype and "comment GUIDE" gating in plain words instead of selling it.

## Operating Context

- Visitor gets their file: Instagram → Settings → Accounts Center → Your information and permissions → Download your information (some accounts: Export your information) → Some of your information → Saved → format HTML. Instagram emails a zip, usually within hours.
- They drop the zip (no unzipping) on savesortai.com. Only `saved_posts.html` inside is opened.
- Static site built from `site/src` by `node site/build.mjs` and served by a Cloudflare Worker (`site/worker.js`) that also runs the Pro API.
- A weekly SEO bot publishes blog posts in `site/src/blog/`, and reels are captured from the live site by `engine/capture/capture_site.js`.

## Capabilities and Constraints

- **Free sorter (live):** sorts by topic, labels Do it / Watch it / Skip it, flags Locked ("comment GUIDE" / DM gating), runs in the browser, no limit, re-sort any time, remembers the last report on the device only.
- **Pro (live):** A$1.99 a week through a Stripe Payment Link, no free trial. AI breakdowns (what it is, tools, steps, cost, the catch) written from a reel's caption with Anthropic's Claude. Pro code to use it on other devices. Cancel any time; full refund within 14 days of a charge.
- **Send it to Sorty (live, free, 8 Dec 2026):** paste ONE TikTok, YouTube Shorts or Instagram link (or a caption) into the box at the top of `#try`; the server reads that reel's public caption/title and Claude gives an instant verdict (Do it / Watch it / Skip it, Locked, topic, "your move"). Rate limited 6 a minute per IP. The list of sent reels stays in the visitor's browser. Also works from `savesortai.com/?u=REEL_LINK`.
- **Site counters (live, 8 Dec 2026):** daily totals only (visits by source, sample, sorts, links, breakdowns, Pro clicks, new Pro) in a Durable Object. Owner view: `savesortai.com/api/stats` (owner key). JSON for n8n: POST `/api/stats` with `{"key": OWNER_KEY}`.
- **Pro breakdowns (8 Dec 2026):** discovery-first card. Claude searches the web (up to 3 searches) for the real source, price, and free alternatives, and for Locked reels where the gated thing is public. Fields: what the reel didn't tell you, unlocked, your move, steps, tools with prices, time, cost, better option, catch, sources.
- **Instagram DM bot (LIVE, 8 Dec 2026):** share any reel to @savesortai by DM and Sorty replies in the chat within seconds: Do it / Watch it / Skip it, Locked, topic, your move, why, and a link to savesortai.com. Also accepts a pasted TikTok/YouTube link or a caption in the DM. Code: `site/functions/api/ig.js`. Owner tested it working on 8 Dec 2026. Shared reels are judged from the caption plus up to 2 web searches, and the reply adds "🔎 What the reel didn't tell you" (Instagram does not give apps other people's reel videos: checked 8 Dec 2026). If someone DMs a video file instead, Sorty transcribes it with OpenAI (OPENAI_API_KEY) and adds "👂 What they actually said"; the owner doesn't want screen recordings promoted. Website links stay caption-only.
- **Sorty collections (live, 8 Dec 2026):** every reel sent to Sorty (website box or Instagram DM) is kept in the sender's private collection (up to 500), opened with a secret link savesortai.com/?c=TOKEN. The DM reply links to savesortai.com/?c=TOKEN&r=ID, which opens that reel with the Pro breakdown button ready. No usernames or IG IDs stored. Code: `site/functions/_collection.js`, `api/collection.js`.
- **Light check vs Full check (live, 8 Dec 2026):** free = ⚡ Light check (Sorty reads the caption/title + digs the web), by DM or the website box. Pro = 🎬 Full check: the user drops a video they saved themselves (Instagram ⋯ → Download, TikTok Share → Save video) on savesortai.com; the browser grabs up to 10 stills + a 16 kHz WAV of the sound; `/api/fullcheck` transcribes (OpenAI whisper-1, OPENAI_API_KEY) and Claude Sonnet watches the stills, reads the transcript, searches the web (3) and writes: what the reel didn't tell you, your move, what they said (with times), what's on screen, step-by-step (recipe method / workout session / setup steps), what you'll need, time, cost, better option, catch. Saved to the collection. YouTube full watching is NOT available yet (needs a Gemini key from an adult account): say "coming soon". We never download videos from links.
- **Share menu (Android):** SaveSort is an installable web app; once on the home screen it appears in every app's share menu (links → light check, saved videos → full check). iPhone: copy link → savesortai.com → Paste.
- **Honest line for reels:** "Free: Sorty reads it. Pro: Sorty watches the whole thing." (For Pro, the viewer saves the video first.)
- **Does not exist (never promise):** sorting a whole TikTok or YouTube saved list, watching videos or transcripts, an app, monthly refresh, accounts.
- No third-party requests: self-hosted fonts (Bricolage Grotesque, Figtree), no analytics, strict CSP in `site/public/_headers`.
- Page hooks used by the reel capture script must keep their names: `#try`, `#drop`, `#file`, `#report`, `#r-stats .rstat`, `#r-topics .bar`, `.chip[data-l]`, `.nav`, `SAMPLE`, `buildReport`.
- Build-enforced SEO rules: title ≤ 60 characters, description 70–160, one h1, alt text on images, posts link to `/#try` and another post.
- Not affiliated with Instagram or Meta.

## Brand Commitments

- Name: SaveSort (domain savesortai.com).
- Mascot: **Sorty**, a blue bookmark-ribbon character (head colour #4C5CFF): blunt, deadpan, a bit smug, secretly helpful. Roasts the saves, never the visitor. Character bible: `content/sorty.md`.
- Labels are exactly **Do it, Watch it, Skip it, Locked** (owner, 11 Nov 2026).
- Voice: plain words, short sentences, a professional software product. Prices stated as A$ on the site.
- Location: don't mention Perth or Western Australia outside the legal pages. No country-specific laws in marketing copy.

## Evidence on Hand

- **Our sample report:** one real Saved tab, October 2026. 156 saves: 30 Do it, 65 Watch it, 10 Skip it, 22 Locked (owner wants this called "our sample report", not "our founder's saves", confirmed 12 Nov 2026).
- **The loadable sample** on the home page (`SAMPLE` in `site/public/app.js`) is 40 real captions from that same Saved tab. It does not reproduce the 156 totals, so the site must never say loading it shows the 156 report.
- Three example Pro breakdowns in `app.js` (`BREAKDOWNS`), written from real saved captions.
- Four blog guides in `site/src/blog/`.
- **Absent, never fabricate:** user counts, reviews, testimonials, customer logos, press, ratings, results, growth figures.

## Product Principles

1. Only true numbers. Every figure comes from the real report or it isn't shown.
2. Nothing leaves the device for the free sort. Privacy is the product, not a footnote.
3. Promise only what ships today.
4. Honest over hype: no get-rich-quick claims, no financial or legal advice, say what SaveSort can't do.
5. Phone first: the visitor is usually one tap away from a reel.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast, 44px tap targets on phones, keyboard-operable sorter, reduced-motion respected for every animation. Lighthouse accessibility, SEO and best practices 95+ on mobile.
