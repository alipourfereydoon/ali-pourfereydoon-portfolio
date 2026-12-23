# Ali Pourfereydoon — Personal Portfolio

A polished, responsive, single-page personal portfolio for **Ali Pourfereydoon**, built with semantic HTML, modern CSS, and vanilla JavaScript.

The visual direction pairs a deep midnight palette with restrained evergreen and warm-gold accents. Seasonal details — including evergreen tree motifs, a star, and a cross — appear as subtle decorative elements in the seasonal banner and selected sections.

## Live preview

No build step or package installation is required. Open `index.html` in a browser, or use the recommended local server below.

## Features

- Responsive layout for desktop, tablet, and mobile screens
- Sticky navigation with an accessible mobile menu
- Hero section, profile, expertise, project highlights, research publication, certifications and professional development, journey, and contact sections
- Scroll-triggered reveal effects using the native `IntersectionObserver` API
- Automatically updated copyright year
- Dismissible seasonal announcement
- Reduced-motion support for visitors who prefer less animation
- Semantic landmarks, descriptive page metadata, and accessible control labels
- No frameworks, libraries, build tools, or backend dependencies

## Tech stack

- **HTML5** — semantic page structure
- **CSS3** — responsive layout, custom properties, transitions, and visual styling
- **Vanilla JavaScript** — lightweight navigation and interaction

Google Fonts are loaded remotely (Manrope and DM Mono). A system serif stack is used for editorial accents. An internet connection is needed to load the hosted fonts; the site remains usable without them.

## Project structure

```text
ali-pourfereydoon-portfolio/
├── index.html
├── styles.css
├── script.js
├── resume.html
├── resume.css
├── resume.js
├── .gitignore
└── README.md
```

## Additional page: Resume

The project includes a dedicated `resume.html` page, linked from the main navigation. It shares the portfolio styles and adds a print-friendly layout. Use **Print / Save as PDF** in the browser to create a PDF copy. Verify all contact details, dates, role titles, and language levels before using the resume for formal applications.

## Certifications & Professional Development

The main page includes a learning overview, while the resume provides a more detailed summary of professional development areas. These sections describe learning topics, not awarded credentials. Add formal certificates only after verifying the exact title, issuer, and completion date.
\n## Run locally

### Option 1 — Open directly

Double-click `index.html` to open the website in your browser.

### Option 2 — Use Visual Studio Code

1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Option 3 — Python local server

From the project directory, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Customize before publishing

Review the following items in `index.html` before making the repository public:

1. **Email address:** Replace the sample contact address in the `mailto:` link with the preferred public email address.
2. **Social profiles:** Confirm the GitHub, LinkedIn, and Kaggle destinations.
3. **Project links:** Replace the GitHub profile links with direct repository URLs when the final project repositories are ready.
4. **Biography and dates:** Verify the education, experience, and timeline wording.
5. **Profile assets:** If you add a portrait or downloadable CV, place the files in an `assets/` directory and link them from the relevant section.

The portfolio uses a designed monogram illustration rather than a fabricated personal photograph.

## Deploy to GitHub Pages

1. Create a new GitHub repository, for example `ali-pourfereydoon-portfolio`.
2. Add `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root.
3. Commit and push the files to the `main` branch.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)` folder, then save.
7. Wait for GitHub Pages to publish the site. The published URL will appear in the Pages settings.

## Browser support

Designed for current versions of Chrome, Edge, Firefox, and Safari. The layout includes a graceful fallback for browsers without `IntersectionObserver`.

## License

This project is provided as a personal portfolio starter. Add a license file if you intend to distribute or reuse the source under specific terms.
