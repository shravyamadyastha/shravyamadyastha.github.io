# Shravya Madyastha — Portfolio

A single-page portfolio site: `index.html`, `style.css`, `script.js`. No build step, no dependencies — just static files.

## Publish it on GitHub Pages

1. Create a new repo on GitHub. If you want it at `https://<yourusername>.github.io`, name the repo exactly `<yourusername>.github.io`. Otherwise, name it anything (e.g. `portfolio`) and it'll live at `https://<yourusername>.github.io/portfolio`.
2. Upload `index.html`, `style.css`, and `script.js` to the repo root (drag-and-drop on github.com works fine, or use `git push`).
3. Go to the repo's **Settings → Pages**.
4. Under **Build and deployment**, set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
5. Wait a minute or two, then visit the URL GitHub gives you.

## Adding a new project later

Open `script.js` and add an entry to the `PROJECTS` array at the top — copy the shape of an existing one. Set `category` to `hardware`, `software`, or `research` and it'll automatically show up in the grid and the filter tabs. No other file needs to change.

## Swapping content

- Hero text, About copy, and Experience entries live directly in `index.html`.
- Colors and fonts are defined once at the top of `style.css` under `:root` — change a value there and it updates everywhere.
