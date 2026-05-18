# 🔬 NGSS Study Hub

A free, comprehensive K–12 science study app aligned to the **Next Generation Science Standards (NGSS)**. Built for curious minds from Kindergarten through 12th grade.

**Live demo:** _Update this once your GitHub Pages site is live → https://YOUR-USERNAME.github.io/ngss-study-hub/_

## ✨ Features

- **36+ NGSS topics** organized into three grade bands (Elementary, Middle School, High School)
- **Interactive flashcards** for vocabulary drilling with progress tracking
- **Practice quizzes** with instant feedback and explanations
- **AI Science Tutor** — answers science questions using the built-in curriculum
- **Progress tracking** — XP, daily streaks, achievement badges
- **Saves automatically** to your browser (no accounts needed)
- **Completely free** — no API keys, no logins, no costs
- **Beautiful editorial design** — Fraunces + Lora fonts, color-coded science domains

## 📚 What's covered

Every topic includes a Big Idea, numbered Key Concepts, vocabulary with definitions, a real-world example, and a hands-on experiment.

| Grade Band | Topics |
|---|---|
| **Elementary (K–5)** | Forces, ecosystems, weather, waves, matter, energy, space, life cycles, fossils, and more |
| **Middle School (6–8)** | Atoms, Newton's laws, photosynthesis, cells, DNA, plate tectonics, climate, evolution |
| **High School (9–12)** | Thermodynamics, central dogma, Big Bang, natural selection, sustainability |

---

## 🚀 Quick start — putting this on GitHub

Follow these steps in order. Total time: about 10 minutes.

### Step 1 — Install dependencies and test locally

Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

This starts a local dev server (usually at `http://localhost:5173`). Open it in your browser to make sure everything works.

When you're done testing, press `Ctrl+C` in the terminal to stop the server.

### Step 2 — Create a new GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name the repo `ngss-study-hub` (or whatever you want)
3. Leave it set to **Public** (required for free GitHub Pages)
4. **Do NOT** check any of the "Initialize this repository with..." boxes — leave them all empty
5. Click **Create repository**

GitHub will show you a setup page with commands. Ignore those — use the ones below instead.

### Step 3 — Push the code to GitHub

In your terminal, in this project folder, run these commands one at a time. Replace `YOUR-USERNAME` with your actual GitHub username, and `ngss-study-hub` with your repo name if you chose a different one:

```bash
git init
git add .
git commit -m "Initial commit: NGSS Study Hub"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ngss-study-hub.git
git push -u origin main
```

> **First time pushing to GitHub?** It may ask you to log in. The easiest method is the [GitHub CLI](https://cli.github.com/) — install it, then run `gh auth login` once and you're set. Alternatively, use a [Personal Access Token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) as your password when prompted.

### Step 4 — Turn on GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** (top menu)
3. In the left sidebar, click **Pages**
4. Under **Build and deployment** → **Source**, select **GitHub Actions**

That's it! GitHub will now automatically build and deploy your site every time you push a change.

### Step 5 — Wait for the first deploy

1. Go to the **Actions** tab in your repo
2. You should see a workflow running called "Deploy to GitHub Pages"
3. Wait for the green checkmark (usually 1–2 minutes)
4. Your site will be live at: **`https://YOUR-USERNAME.github.io/ngss-study-hub/`**

🎉 **Done!** Share that URL with anyone.

---

## 🔧 Making changes later

Once it's set up, updating the site is easy:

1. Edit any file (the main app is in `src/App.jsx`)
2. Test locally with `npm run dev`
3. Commit and push:
   ```bash
   git add .
   git commit -m "Describe what you changed"
   git push
   ```
4. The site auto-redeploys in 1–2 minutes

---

## 🗂️ Project structure

```
ngss-study-hub/
├── .github/workflows/
│   └── deploy.yml        ← GitHub Actions auto-deploy workflow
├── public/
│   └── favicon.svg       ← Tab icon
├── src/
│   ├── App.jsx           ← The entire app (curriculum + UI)
│   ├── main.jsx          ← React entry point
│   └── index.css         ← Base styles
├── index.html            ← Page shell
├── package.json          ← Dependencies and scripts
├── vite.config.js        ← Build config (base path for GitHub Pages)
└── README.md             ← This file
```

## 🛠️ Available scripts

- `npm run dev` — Start local development server
- `npm run build` — Build for production (output in `dist/`)
- `npm run preview` — Preview the production build locally

## 🎨 Customizing

- **Add or edit topics:** Find the `CURRICULUM` array in `src/App.jsx`. Each topic has a clear structure — copy an existing one and modify.
- **Add quiz questions:** Find the `QUIZ_BANK` object in `src/App.jsx`. Add to the `elementary`, `middle`, or `high` arrays.
- **Change colors:** Each domain (Physical Science, Life Science, etc.) and grade band has its own color set defined near the top of `src/App.jsx`.
- **Change fonts:** The CSS `@import` near the top of the main component loads Google Fonts. Swap in your own.

## ❓ Troubleshooting

**Site shows a blank page after deploy.**
This almost always means the `base` path in `vite.config.js` doesn't match your repo name. The GitHub Actions workflow sets it automatically, so this shouldn't happen — but if you renamed the repo, push any commit to retrigger the deploy.

**`npm install` fails.**
Make sure Node.js version 18 or higher is installed: run `node --version` to check. If not, get it from [nodejs.org](https://nodejs.org).

**Deploy workflow fails on GitHub.**
Open the **Actions** tab on your repo, click the failed run, and read the logs. Most failures are auth-related — make sure GitHub Pages source is set to "GitHub Actions" under Settings → Pages.

## 📜 License

MIT — Free to use, modify, and share.

NGSS standards content is © Achieve, Inc., reproduced under the open NGSS terms. This app is an independent study tool and is not affiliated with NGSS or NextGenScience.org.
