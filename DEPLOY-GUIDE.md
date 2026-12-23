# Max Classes — Deployment Guide

A non-technical, step-by-step walkthrough to get the new website live at www.maxclasses.com.

The process has 4 stages:
1. Preview locally (5 min)
2. Deploy to Netlify (free, 10 min)
3. Point your domain to Netlify (15 min + DNS wait)
4. Submit to Google for SEO (15 min)

You don't need any technical skills.

> **Status (Dec 2026):** the site is live. It deploys automatically from GitHub (repo `maxneetjee/maxclasses-website-2026`) through the Git-linked Netlify project `subtle-dolphin-3aa3e8`. **Do not use Netlify drag-and-drop any more:** it skips the build plugins and headers in `netlify.toml` and can overwrite the Git deploy. Stages 2 to 4 below are kept as a record of the one-time setup.

---

## STAGE 1 — Preview the site locally

Before doing anything else, look at the site exactly as visitors will see it.

1. Open **Finder**.
2. Open your copy of the repo (GitHub Desktop: **Repository → Show in Finder**).
3. Double-click **`index.html`**. The homepage opens in Chrome / Safari.
4. Use the top navigation (Home, About, Programs, Faculty, Top Rankers, Reviews, Blog, Contact) to click through every page.
5. Test it on your phone: AirDrop the `index.html` file to your iPhone, or copy the entire `website` folder onto an iPad and open `index.html`. (Or just resize your browser window narrow on your laptop — same effect.)

**If something looks wrong, tell me and I'll fix it before we deploy.** It's much easier to fix before going live than after.

---

## STAGE 2 — Deploy to Netlify (from GitHub)

1. Sign in at <https://app.netlify.com> with the Max Classes account.
2. **Add new site → Import an existing project → GitHub**, pick `maxneetjee/maxclasses-website-2026`.
3. Leave the build command empty and set the publish directory to `.` (this is already in `netlify.toml`).
4. Deploy. Netlify now publishes `main` on every merge and posts a preview link on every pull request.

This is already done: the live project is `subtle-dolphin-3aa3e8`.

---

## STAGE 3 — Point www.maxclasses.com to Netlify

Right now your domain `www.maxclasses.com` points to your old Wix site. We need to redirect it to the new Netlify site.

### 3.1 — Add your domain to Netlify

1. In Netlify, go to **Domain management → Custom domains**.
2. Click **"Add a domain you already own"**.
3. Enter `maxclasses.com` and click **Verify**, then **Add domain**.
4. Also add `www.maxclasses.com` as a domain alias.
5. Netlify will show you DNS records you need to add at your domain registrar. Keep this tab open — you'll need it in the next step.

### 3.2 — Find your domain registrar

Your registrar is where you originally bought `maxclasses.com` (GoDaddy, Namecheap, BigRock, Hostinger, Wix's own registrar, etc.). If you don't remember:
- Go to <https://www.whois.com/whois/maxclasses.com>
- Look at the "Registrar" field — that tells you who manages your DNS.

### 3.3 — Update DNS at your registrar

1. Log in to your registrar.
2. Find the **DNS settings** or **Manage DNS** option for `maxclasses.com`.
3. **Delete or replace any existing A records and CNAME records** that point to Wix.
4. **Add these new records** (Netlify will tell you the exact values — these are placeholders):
   - Type: `A`, Name: `@`, Value: `75.2.60.5` (Netlify's load balancer IP — confirm in Netlify dashboard)
   - Type: `CNAME`, Name: `www`, Value: `<your-site-name>.netlify.app` (e.g. `maxclasses-jammu.netlify.app`)
5. Save changes.

### 3.4 — Wait for DNS to propagate

DNS changes take 15 minutes to 24 hours to spread worldwide (usually under an hour). You can check progress at <https://www.whatsmydns.net/#A/maxclasses.com>.

Once propagation finishes:
- `www.maxclasses.com` → new Netlify-hosted site
- Wix site stops being visible (you can cancel your Wix subscription whenever you like)

### 3.5 — Enable HTTPS

1. Back in Netlify → **Domain management → HTTPS**.
2. Click **"Verify DNS configuration"** then **"Provision certificate"**.
3. Netlify will issue a free SSL certificate from Let's Encrypt automatically. Takes a few minutes.

The site is now live at `https://www.maxclasses.com` with the green padlock.

---

## STAGE 4 — Tell Google about the new site

This is what makes the site rank in search.

### 4.1 — Set up Google Search Console

1. Open <https://search.google.com/search-console>.
2. Sign in with **maxneetjee@gmail.com**.
3. Click **"Add property"**.
4. Choose **URL prefix** and enter `https://www.maxclasses.com/`.
5. Verify ownership — easiest way is the **HTML tag** method. Google gives you a small `<meta name="google-site-verification" content="..." />` tag. Send it to me and I'll add it to the homepage in 30 seconds, then you click Verify.

### 4.2 — Submit your sitemap

Once verified:
1. In Search Console, go to **Sitemaps** (left sidebar).
2. Enter `sitemap.xml` and click **Submit**.
3. Google will crawl the pages over the next few days. Do the same once in Bing Webmaster Tools (already verified).

### 4.3 — Update your Google Business Profile

1. Go to <https://www.google.com/business> and sign in.
2. Find your "Max Classes" listing.
3. Edit the **Website** field to `https://www.maxclasses.com/`.
4. Make sure your **address, phone, and hours** match what's on the new site.
5. Add the second phone number under "Additional phone numbers".

---

## Ongoing — How to update the site after launch

1. Changes are made on a branch and opened as a pull request on GitHub.
2. Netlify posts a **Deploy Preview** link on the pull request. Open it and check the change.
3. Merge the pull request into `main`. Netlify publishes the live site within a minute or two.

For a quick text fix you can also edit the file on github.com (pencil icon), choose **Create a new branch and start a pull request**, check the preview, then merge.

`sitemap.xml` is edited by hand: when a page is added, add it there and to `llms.txt`.

---

## Help — if anything goes wrong

- The site doesn't load? Send me a screenshot and which step you're on.
- DNS not propagating after 24 hours? Send me the DNS records you added — most often there's a typo.
- A form submission isn't arriving? Check spam, then tell me — we may need to verify the FormSubmit address.
- Anything else? Message me. I'll fix it.

## Adding a student photo

Phone photos are 2 to 6 MB each and make the site slow, so pages use small copies.

1. Put the original in `images/rankers/<year>/`.
2. Run `python3 tools/make-web-images.py images/rankers/<year>/<file>`.
3. Paste the tag it prints into `rankers.html` and fill in the name, college and year.

If you change `css/styles.css` or `js/script.js`, also change the `?v=` date on every page that links to it, so returning visitors get the new version.
