# Privacy Removal Tool

A free, semi-automatic DIY tool to remove your personal data from 25 major data broker sites. No backend, no database — everything runs in the browser.

## Features

- Auto-opens each opt-out page in a new tab
- Auto-copies your personalised removal email to clipboard
- Step-by-step guidance for every site
- Tracks your progress across all 25 brokers
- Guided queue mode + full site list view
- 100% private — your data never leaves your browser

## Tech stack

- React 18
- Vite 5
- CSS Modules
- No external dependencies

---

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

---

## Deploy to Vercel (recommended — free)

### Option A — Vercel CLI (fastest)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Inside the project folder
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name: privacy-removal-tool
# - Directory: ./
# - Override settings? No

# Your site is live at https://privacy-removal-tool.vercel.app
```

### Option B — Vercel dashboard (no CLI needed)

1. Push this project to GitHub (see Git section below)
2. Go to https://vercel.com and sign in with GitHub
3. Click **Add New Project**
4. Import your `privacy-removal-tool` repository
5. Vercel auto-detects Vite — click **Deploy**
6. Done! Your site is live in ~30 seconds

---

## Push to GitHub

```bash
# Inside the project folder

# 1. Initialise git repo
git init

# 2. Add all files
git add .

# 3. First commit
git commit -m "Initial commit — privacy removal tool"

# 4. Create a new repo on GitHub at https://github.com/new
#    Name it: privacy-removal-tool
#    Leave it empty (no README, no .gitignore)

# 5. Link and push
git remote add origin https://github.com/YOUR_USERNAME/privacy-removal-tool.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## Deploy to Netlify (alternative)

```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

Or drag and drop the `dist/` folder at https://app.netlify.com/drop

---

## Project structure

```
privacy-removal-tool/
├── public/
│   └── shield.svg          # Favicon
├── src/
│   ├── components/
│   │   ├── Setup.jsx        # Onboarding form
│   │   ├── Setup.module.css
│   │   ├── StatsBar.jsx     # Progress stats
│   │   ├── StatsBar.module.css
│   │   ├── QueueCard.jsx    # Main guided removal card
│   │   ├── QueueCard.module.css
│   │   ├── SiteList.jsx     # All-sites view
│   │   └── SiteList.module.css
│   ├── hooks/
│   │   └── useRemoval.js    # Shared state hook
│   ├── brokers.js           # All 25 broker data
│   ├── App.jsx              # Root component
│   ├── App.module.css
│   ├── index.css            # Global styles + CSS variables
│   └── main.jsx             # Entry point
├── index.html
├── vite.config.js
├── vercel.json
├── package.json
└── README.md
```

---

## Customisation

**Add more brokers** — edit `src/brokers.js`. Each broker needs:
- `name`, `diff` (easy/medium/hard), `time`, `optout`, `search`
- `emailNeeded` (boolean)
- `steps` (array of strings)
- `email.sub` and `email.body` (use `{{FULL}}`, `{{LOC}}`, `{{EMAIL}}` placeholders)
- `tip` (optional string)

**Change colours** — edit the CSS variables in `src/index.css`

---

## License

MIT — free to use, modify, and deploy.
