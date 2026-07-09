# Jason Benson Customer Success Resume Site

A static, Vercel-ready personal resume / marketing site. It defaults to a muted day-mode design and includes a retro-wave night mode with extra interactive details. No build step is required.

## Files

- `index.html` — page structure and content
- `styles.css` — day/night visual design, responsive layout, timeline fixes, and arcade styling
- `script.js` — interactivity, typewriter text, tabs, counters, theme toggle, strobe transition, and night-mode arcade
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
