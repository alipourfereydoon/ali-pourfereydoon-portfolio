# Ali Pourfereydoon — Personal Portfolio

A polished, responsive portfolio for presenting software development work, academic research, professional experience, and contact information. Built with semantic **HTML5**, custom **CSS3**, and dependency-free **vanilla JavaScript**. It is suitable for GitHub Pages and requires no build step or backend.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Profile, expertise, selected projects, research publication, learning interests, and career journey |
| `projects.html` | Project catalog with combined category filters and live text search |
| `resume.html` | Professional profile with print-friendly styling and browser-based PDF export |
| `contact.html` | Contact channels and a validated form that prepares an email in the visitor's mail application |
| `404.html` | Custom not-found page for static hosting |

## Highlights

- Responsive desktop, tablet, and mobile layouts.
- Accessible navigation, skip links, visible keyboard focus, and reduced-motion support.
- Project filtering by category, combined with instant keyword search.
- Dedicated contact page with native form validation and encoded `mailto:` composition.
- Print / Save as PDF for the resume.
- Scroll reveal, reading progress indicator, dismissible seasonal notice, and dynamic copyright year.
- Search-engine metadata, `robots.txt`, `sitemap.xml`, web app manifest, SVG favicon, and `.nojekyll`.
- No framework, package manager, external JavaScript library, or server-side dependency.

> **Contact form note:** this is a static website. The form does not transmit or store data. It opens the visitor's configured email application with a prefilled message.

## Technology

- HTML5
- CSS3 (custom properties, Grid, Flexbox, responsive media queries)
- Vanilla JavaScript (ES6+)
- Git and GitHub Pages

Google Fonts (Manrope and DM Mono) are loaded remotely; system-font fallbacks are provided.

## Project structure

```text
.
├── index.html
├── projects.html
├── resume.html
├── contact.html
├── 404.html
├── styles.css
├── projects.css
├── resume.css
├── contact.css
├── script.js
├── projects.js
├── resume.js
├── contact.js
├── assets/
│   ├── favicon.svg
│   └── site.webmanifest
├── .nojekyll
├── .gitignore
├── robots.txt
├── sitemap.xml
├── LICENSE
└── README.md
```

## Run locally

Open `index.html` in a browser, or start a local server in the project root:

```bash
python -m http.server 8000
```

Visit <http://localhost:8000>.

## Deploy to GitHub Pages

1. Create a GitHub repository (for example, `ali-pourfereydoon-portfolio`).
2. Upload the **contents** of this folder to the repository root.
3. Commit and push the files to the `main` branch.
4. Open **Settings → Pages** in the repository.
5. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
6. After deployment, open the published Pages URL and test every page and link.

The sitemap and `robots.txt` currently use an example project-site URL. Update them to your actual GitHub Pages URL or custom domain before publishing.

## Personal content to verify

Before using this website for job, academic, or immigration applications, review:
- Public email and social profile URLs.
- Repository URLs and whether each repository is public.
- Project descriptions, implementation status, and technology claims.
- Education dates and formal degree/defense status.
- Employment dates, role titles, and experience duration.
- Language levels and certificates.
- Publication metadata and DOI.

Learning topics in the resume describe areas of study; they should not be presented as awarded certificates unless earned. Update the contact form email if you use a different public email.

## Customization

- Home content: `index.html`
- Project cards and categories: `projects.html`
- Project filtering/search: `projects.js`
- Resume content and print behavior: `resume.html`, `resume.js`
- Contact page and form: `contact.html`, `contact.js`
- Shared interactions and design: `script.js`, `styles.css`
- Page-specific styles: `projects.css`, `resume.css`, `contact.css`

## License

Released under the MIT License. See `LICENSE`.


## Visual theme update

The portfolio now uses a WhatsApp-inspired dark interface with a subtle chat-doodle texture, deep blue-green surfaces, WhatsApp green accents, and higher-contrast text. Secondary text sizes have been increased by approximately 2px across all pages for improved readability.
