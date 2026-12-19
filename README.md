# Manjila Singh — Portfolio

A static portfolio site (plain HTML, CSS and JavaScript, no build step), ready for GitHub Pages.

```
index.html                        page content
styles.css                        all styling (dark + light themes)
script.js                         settings, terminal, ⌘K menu, skills, heatmap, contact form
assets/Manjila_Singh_Resume.pdf   résumé linked across the site
assets/images/                    your photos (see assets/images/README.md)
.nojekyll                         tells GitHub Pages to serve files as-is
```

## Settings (top of `script.js`)

| Setting | What it does |
| --- | --- |
| `GITHUB_USERNAME` | Contribution heatmap and GitHub links. Empty hides them. |
| `EMAIL` | Email icon, Email button in Contact, and the ⌘K "copy email" action. Empty hides them. |
| `FORM_ENDPOINT` | Optional. A form service URL (for example a free [Formspree](https://formspree.io) form) so "Send me a message" delivers messages straight to your inbox. If empty, the form opens the visitor's email app addressed to `EMAIL`. |

## Photos

Drop photos into `assets/images/` with the names listed in [assets/images/README.md](assets/images/README.md).
Each one replaces its placeholder automatically. No code changes needed.

## Before you publish

1. Fill in `EMAIL` (and optionally `FORM_ENDPOINT`) in `script.js`.
2. Your résumé PDF includes your phone number. If you don't want it public, upload a copy without it.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy to GitHub Pages

Name the repository `manjilasingh.github.io` and the site is served at `https://manjilasingh.github.io`.

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/manjilasingh/manjilasingh.github.io.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, choose `main` and `/ (root)`, and save. The site is live within a minute or two.

## Editing

- Text lives in `index.html`; each section is marked with a comment (`<!-- HERO -->`, `<!-- EDUCATION -->`, …).
- Colors are CSS variables at the top of `styles.css`.
- Skills are the `SKILL_GROUPS` list in `script.js` (one scrolling row per group; icons from the Devicon CDN).
- Terminal commands are the `COMMANDS` object in `script.js`.
- To add a project, copy one `<article class="project">` block and set its `data-tech` so the filters find it.
