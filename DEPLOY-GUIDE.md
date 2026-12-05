# Max Classes — Deployment Guide

A non-technical, step-by-step walkthrough to get the new website live at www.maxclasses.com.

The process has 4 stages:
1. Preview locally (5 min)
2. Deploy to Netlify (free, 10 min)
3. Point your domain to Netlify (15 min + DNS wait)
4. Submit to Google for SEO (15 min)

You don't need any technical skills. If you can drag a folder and copy-paste, you can do this.

---

## STAGE 1 — Preview the site locally

Before doing anything else, look at the site exactly as visitors will see it.

1. Open **Finder**.
2. Navigate to: **Desktop → For new website → website**.
3. Double-click **`index.html`**. The homepage opens in Chrome / Safari.
4. Use the top navigation (Home, About, Programs, Faculty, Top Rankers, Reviews, Blog, Contact) to click through every page.
5. Test it on your phone: AirDrop the `index.html` file to your iPhone, or copy the entire `website` folder onto an iPad and open `index.html`. (Or just resize your browser window narrow on your laptop — same effect.)

**If something looks wrong, tell me and I'll fix it before we deploy.** It's much easier to fix before going live than after.

---

## STAGE 2 — Deploy to Netlify

Netlify is a free hosting service. It will give you a public URL (something like `maxclasses-jammu.netlify.app`) within 30 seconds. After that we'll switch it to your real domain.

### 2.1 — Create a Netlify account

1. Open <https://app.netlify.com/signup> in your browser.
2. Click **"Sign up with email"** (or use your Google account — easiest).
3. Use the email **maxneetjee@gmail.com** so this account is in your control.
4. Verify your email if Netlify sends a confirmation.

### 2.2 — Drag-drop deploy

1. Inside the Netlify dashboard, look for a section that says **"Sites"** and a box that says **"Want to deploy a new site without connecting to Git? Drag and drop your site output folder here."**
2. Open **Finder**.
3. Go to **Desktop → For new website**.
4. **Drag the entire `website` folder** onto that drop zone in Netlify.
5. Wait ~30 seconds while Netlify uploads and processes the files.
6. Netlify will give you a temporary URL like **`https://luminous-pastry-12345.netlify.app`**. Click it. The site should open exactly as it does on your Desktop.

**That's it — the site is live on the internet.** Anyone with that URL can visit it. The next stage is just renaming it to www.maxclasses.com.

### 2.3 — Rename the Netlify subdomain (optional, easier to remember)

1. In Netlify, click **Site settings → Domain management → Site name**.
2. Change it to something like **`maxclasses-jammu`**.
3. Save. Your URL becomes **`https://maxclasses-jammu.netlify.app`**.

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
3. Google will crawl your 23 pages over the next few days.

### 4.3 — Update your Google Business Profile

1. Go to <https://www.google.com/business> and sign in.
2. Find your "Max Classes" listing.
3. Edit the **Website** field to `https://www.maxclasses.com/`.
4. Make sure your **address, phone, and hours** match what's on the new site.
5. Add the second phone number under "Additional phone numbers".

---

## Ongoing — How to update the site after launch

Whenever you want anything changed — new ranker added, fees updated, new blog post, anything — message me with the change and I'll update the files and push a new version to Netlify.

If a future change is just a text edit (rename a heading, fix a typo, update a phone number), you can also do it yourself:
1. Open the `website` folder on your Desktop.
2. Right-click the relevant `.html` file → **Open With → TextEdit**.
3. Find the text and edit it. **Save**.
4. Drag-drop the whole `website` folder onto Netlify again. Netlify replaces the live site within 30 seconds.

I'll walk you through the first one when it comes up.

---

## Help — if anything goes wrong

- The site doesn't load? Send me a screenshot and which step you're on.
- DNS not propagating after 24 hours? Send me the DNS records you added — most often there's a typo.
- A form submission isn't arriving? Check spam, then tell me — we may need to verify the FormSubmit address.
- Anything else? Message me. I'll fix it.
