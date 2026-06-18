# Northwind Studio — GA4 practice site

A small, multi-page business website built to give you real data to explore while you work through the Google Analytics certification course. It's plain HTML/CSS/JS — no build step — so it deploys to Vercel in a couple of clicks.

## Pages

- `index.html` — home (hero, services preview, stats, CTAs)
- `services.html` — service cards with "get a quote" buttons
- `about.html` — team + story
- `contact.html` — lead form (fires a conversion event)
- `thank-you.html` — post-submit landing page (your conversion page)

## Step 1 — Connect Google Analytics 4

1. Go to [analytics.google.com](https://analytics.google.com) → **Admin** (gear, bottom left).
2. Create a **GA4 property** if you don't have one, then create a **Web data stream** for your site's URL.
3. Copy the **Measurement ID** — it looks like `G-XXXXXXXXXX`.
4. Open `assets/js/analytics.js` and replace the placeholder on the first line:

   ```js
   const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; // <-- paste your real ID here
   ```

5. Save. Every page loads this one file, so that's the only edit you make.

> Until you add a real ID, the site shows a small yellow reminder banner and prints every event to the browser console, so you can still watch tracking work.

## Step 2 — Deploy to Vercel

**Easiest (drag & drop):**
1. Create a free account at [vercel.com](https://vercel.com).
2. Install the CLI: `npm i -g vercel`, then from this folder run `vercel` and follow the prompts. Or use the Vercel dashboard → **Add New → Project → deploy from a folder / Git repo**.

**Via GitHub (recommended for ongoing edits):**
1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project**, import the repo, accept the defaults (it's a static site — no framework, no build command), and **Deploy**.
3. Every time you push a change, Vercel redeploys automatically.

`vercel.json` is included so URLs are clean (e.g. `/services` instead of `/services.html`).

## Step 3 — What to look for in GA4 (course practice)

Once live with your ID, interact with the site (and open it on your phone) to generate data. Things to find:

| In GA4 | What this site sends |
| --- | --- |
| **Realtime** report | Live `page_view`s as you click around |
| **DebugView** (Admin → DebugView) | Every event in real time — the site sets `debug_mode` on, so it shows here immediately |
| **Events** report | `cta_click`, `select_content`, `outbound_click`, `phone_click`, `email_click`, `scroll_depth`, `generate_lead` |
| **Key events / Conversions** | Mark `generate_lead` (or a `page_view` of `/thank-you`) as a key event |
| **Engagement → Pages and screens** | Traffic split across home / services / about / contact |
| **Audiences & Tech** | Device, browser, country breakdowns |

### Custom events this site fires

- `cta_click` — any call-to-action button (includes a `cta_label`)
- `select_content` — clicking a service card (`item_id`)
- `outbound_click` — links leaving your domain
- `phone_click` / `email_click` — tapping the phone or email links
- `scroll_depth` — at 25 / 50 / 75 / 100% of a page
- `generate_lead` — submitting the contact form (then redirects to `thank-you.html`)

## Run it locally first (optional)

From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Open the browser console (F12) to watch events fire even before GA4 is connected.

---

Tip: GA4's standard reports can take 24–48h to fully populate, but **Realtime** and **DebugView** update within seconds — use those while practicing.
# Google-Analytics
