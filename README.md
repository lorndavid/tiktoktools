# TikTok Link Collector

Collect up to 20 TikTok links, then open them all at once or copy them together.
Works as a PWA on iPhone and Android (add to home screen).

---

## Project Structure

```
tiktok-link-collector/
├── index.html          ← Main app page
├── manifest.json       ← PWA manifest (add to home screen)
├── vercel.json         ← Vercel deployment config
├── css/
│   └── style.css       ← All styles
├── js/
│   └── app.js          ← All logic
├── icons/
│   ├── icon-192.png    ← App icon (192×192) — YOU MUST ADD THIS
│   └── icon-512.png    ← App icon (512×512) — YOU MUST ADD THIS
└── README.md
```

---

## Step 1 — Run locally in VS Code

### Requirements
- [VS Code](https://code.visualstudio.com/)
- [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)

### Steps
1. Open VS Code
2. Go to **File → Open Folder** → select `tiktok-link-collector/`
3. Install the **Live Server** extension (search in Extensions tab)
4. Right-click `index.html` → click **"Open with Live Server"**
5. Browser opens at `http://127.0.0.1:5500` — the app is running!

---

## Step 2 — Add App Icons

The `icons/` folder needs two PNG images:
- `icon-192.png` — 192 × 192 pixels
- `icon-512.png` — 512 × 512 pixels

**Quick way:** Use [favicon.io](https://favicon.io) or [Canva](https://canva.com) to make a simple TikTok-themed icon (black background, white TikTok logo). Export as PNG, resize to 192×192 and 512×512, save into the `icons/` folder.

---

## Step 3 — Push to GitHub

### First time setup
```bash
# 1. Install Git if you don't have it: https://git-scm.com/
# 2. Open terminal inside the project folder

git init
git add .
git commit -m "first commit"
```

### Create GitHub repo
1. Go to [github.com](https://github.com) → click **New repository**
2. Name it `tiktok-link-collector`
3. Keep it **Public**
4. Do NOT add README (you already have one)
5. Click **Create repository**

### Push your code
```bash
git remote add origin https://github.com/YOUR_USERNAME/tiktok-link-collector.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Step 4 — Deploy to Vercel

### Option A — Vercel Dashboard (easiest)
1. Go to [vercel.com](https://vercel.com) → sign up with GitHub
2. Click **Add New → Project**
3. Find `tiktok-link-collector` in the list → click **Import**
4. Leave all settings as default → click **Deploy**
5. Done! Your app is live at `https://tiktok-link-collector.vercel.app`

### Option B — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## Step 5 — Enable GitHub Pages (optional, free hosting)

1. Go to your GitHub repo → **Settings → Pages**
2. Under **Source**, select `main` branch → `/ (root)`
3. Click **Save**
4. Your site is live at `https://YOUR_USERNAME.github.io/tiktok-link-collector/`

---

## Add to Home Screen (mobile)

**iPhone (Safari):**
1. Open your Vercel URL in Safari
2. Tap the Share button (box with arrow)
3. Tap **Add to Home Screen**
4. Tap **Add** — it's now a real app icon!

**Android (Chrome):**
1. Open your Vercel URL in Chrome
2. Tap ⋮ menu → **Add to Home screen** or **Install app**
3. Tap **Add**

---

## Features
- Paste up to 20 TikTok links one at a time
- Open all links at once in new tabs
- Copy all links to clipboard at once
- Remove individual links
- Works offline after first load
- Installable as a PWA on iPhone and Android

---

## Tech Stack
- Pure HTML + CSS + Vanilla JS (no frameworks, no build tools)
- PWA manifest for home screen install
- Clipboard API for paste/copy
- No backend, no database — runs 100% in the browser
