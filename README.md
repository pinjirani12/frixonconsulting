# Frixon Consulting website – frixonconsulting.in

A static website (HTML/CSS/JS), ready for GitHub Pages.

## Files
| File | Purpose |
|---|---|
| index.html | Home: segments, services, approach, contact form |
| friction-materials.html | Friction material details: 2W, 3W, 4W/CV, railway |
| 404.html | "Page not found" page |
| CNAME | Tells GitHub Pages to use frixonconsulting.in (do not delete) |
| robots.txt, sitemap.xml | For Google search |
| assets/css/style.css | Design and colours |
| assets/js/main.js | Menu, enquiry form |
| assets/img/favicon.svg | Logo / browser icon |

## Before going live, replace these placeholders
1. **Phone and WhatsApp:** in index.html and friction-materials.html, replace `+91 00000 00000`, `tel:+910000000000` and `wa.me/910000000000` with your number (format for links: 91 followed by the 10-digit number).
2. **Location:** "Noida, Uttar Pradesh" (change it if needed).
3. **Enquiry form:** get a free access key at https://web3forms.com (enter info@frixonconsulting.in). Paste the key in assets/js/main.js in place of `YOUR_WEB3FORMS_ACCESS_KEY`. Until you do, the form opens the visitor's email app instead.
4. **Email:** info@frixonconsulting.in must exist. Set it up with Zoho Mail (free plan) or Cloudflare Email Routing.

## Publish on GitHub Pages
1. GitHub → New repository → name it `frixonconsulting` → Public → Create.
2. **Add file → Upload files** → drag in ALL files and folders from this zip → Commit.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
4. **Custom domain:** enter `frixonconsulting.in` → Save.

## DNS at your domain registrar (GoDaddy)
Delete any existing A / CNAME records for `@` and `www` (for example the "Parked" record), then add:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOUR-GITHUB-USERNAME.github.io |

Wait 15 minutes to a few hours. Then in GitHub **Settings → Pages**, tick **Enforce HTTPS**.

## After it's live
- Add the site to Google Search Console and submit `sitemap.xml`.
- Create a Google Business Profile.
