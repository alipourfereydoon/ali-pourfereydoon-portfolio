# Ali Pourfereydoon — Personal Portfolio

A responsive personal portfolio built with semantic **HTML5**, modern **CSS3**, and **vanilla JavaScript**. The website is designed for GitHub Pages and does not require a framework, package manager, build process, or backend.

## Pages

- **Home (`index.html`)** — introduction, profile, expertise, selected work, research publication, professional development, journey, and contact.
- **Projects (`projects.html`)** — expanded project catalog with client-side category filters.
- **Resume (`resume.html`)** — professional profile with a print-friendly layout and browser-based PDF export.
- **404 (`404.html`)** — custom not-found page for GitHub Pages.

## Features

- Responsive layouts for desktop, tablet, and mobile.
- Accessible mobile navigation and skip-to-content links.
- Project catalog filters (All, Web Development, Python, Education, Research).
- Scroll reveal effects and a lightweight reading-progress indicator.
- Dismissible seasonal announcement.
- Automatically updated copyright year.
- Print-friendly resume (`Print / Save as PDF`).
- Custom SVG favicon, robots.txt, and `.nojekyll` for static hosting.
- Reduced-motion support and semantic landmarks.
- No external JavaScript dependencies and no build step.

## Technology

- HTML5
- CSS3 (custom properties, grid, flexbox, responsive media queries)
- Vanilla JavaScript
- GitHub Pages

Google Fonts (Manrope and DM Mono) are loaded remotely. If the visitor is offline, the site falls back to system fonts.

## Project structure

```text
ali-pourfereydoon-portfolio/
├── index.html
├── projects.html
├── resume.html
├── 404.html
├── styles.css
├── projects.css
├── resume.css
├── script.js
├── projects.js
├── resume.js
├── assets/
│   └── favicon.svg
├── .nojekyll
├── .gitignore
├── LICENSE
├── robots.txt
└── README.md
```

## Run locally

Open `index.html` directly, or run a local server from the project directory:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `ali-pourfereydoon-portfolio`.
2. Upload the **contents** of this folder to the repository root (not an extra nested folder).
3. Commit and push to the `main` branch.
4. In the repository, open **Settings → Pages**.
5. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the website.

GitHub Pages serves `index.html` automatically. The custom `404.html` is used for missing pages.

## Content to verify before publishing

Please review these details before using the site for job or academic applications:

- Confirm the public email address and all social profile URLs.
- Confirm each repository URL. If a repository is private, renamed, or not yet published, update or remove its link.
- Verify project descriptions and project status labels.
- Verify education dates, experience descriptions, language levels, and thesis/degree status in `resume.html`.
- Add formal certificate titles, issuers, and completion dates only when the credentials have actually been awarded. The learning cards currently describe areas of study, not completed certificates.
- The publication link points to the DOI supplied for the research paper.

## Customize

- Main page content: `index.html`
- Project catalog and filters: `projects.html`, `projects.css`, `projects.js`
- Resume content: `resume.html`
- Global design: `styles.css`
- Resume print layout: `resume.css`
- Shared interactions: `script.js`

## License

Released under the MIT License. See `LICENSE`.
