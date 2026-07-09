# Jason Benson Retro-Wave Resume Site

A static, Vercel-ready personal resume / marketing site. No build step is required.

## Files

- `index.html` — page structure and content
- `styles.css` — retro-wave visual design and responsive layout
- `script.js` — interactivity, typewriter text, tabs, counters, and theme toggle
- `assets/` — headshot, favicon, and resume download files
- `vercel.json` — small Vercel configuration for clean URLs

## Deploying to Vercel through GitHub

1. Unzip this folder.
2. Create a new GitHub repository.
3. Upload the **contents** of this folder to the repository root. The repository should show `index.html`, `styles.css`, `script.js`, `vercel.json`, and the `assets` folder at the top level.
4. In Vercel, choose **Add New Project** and import that GitHub repository.
5. Framework preset can be **Other** or left as Vercel's default static site detection.
6. Build command: leave blank.
7. Output directory: leave blank.
8. Deploy.

## Editing quick wins

- Update the hero headline in `index.html` inside the `<h1>` tag.
- Update metric cards in the `#impact` section.
- Update the interactive tab content in `script.js` under the `panels` object.
- Replace the headshot by overwriting `assets/jason-benson-headshot.jpg` and `assets/jason-benson-headshot.webp`.
- Replace resume download files in `assets/` if you revise the resume.
