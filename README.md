# Ryan Chung: Portfolio

Personal portfolio site for Ryan Chung, a Business Analytics & AI master's student at Ontario Tech University. It showcases data analysis and data storytelling projects, presentations, a resume and skills.

Plain HTML, CSS and JavaScript. No build step, no dependencies, no framework.

## Sections

1. Home
2. About
3. Resume (with downloadable PDF)
4. Projects
5. Presentations (photo lightbox)
6. Skills
7. Contact (email with copy button, GitHub, LinkedIn)

## Features

- Responsive layout with a sidebar on desktop and a slide-out menu on mobile
- Automatic light and dark mode (follows the visitor's system setting)
- Nav link highlights the section currently in view
- Presentation photo lightbox with keyboard (arrow keys, Esc) and backdrop-click support
- One-click "Copy" button for the email address
- Content fades in as you scroll
- Skip-to-content link and ARIA labels for accessibility

## Project structure

```
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── resume.pdf
    └── img/
        ├── home-beach.png
        ├── contact-trail.png
        ├── project-airline.png
        ├── project-bank.png
        ├── project-snow-map.png
        ├── project-survive-month.png
        └── talks/
            ├── talk-regression.jpg
            ├── talk-survive-month.jpg
            └── team-photo.jpg
```

`index.html` links to `css/style.css` and `js/script.js`, and the images and resume are loaded from `assets/`, so keep this folder layout.

## Run locally

Open `index.html` in a browser. Or serve the folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Customize

- **Colors, fonts and sizes:** edit the CSS variables at the top of `css/style.css` (`--bg`, `--accent`, `--font`, etc.). Dark mode values are in the `prefers-color-scheme: dark` block just below.
- **Email, GitHub, LinkedIn:** update the Contact section in `index.html`. The sidebar also has GitHub and LinkedIn links.
- **Resume:** replace `assets/resume.pdf`.
- **Presentation photos:** each photo is a `.shotButton` in the Presentations section, with `data-full` (image path) and `data-caption` (lightbox caption).
- **Font:** Crimson Text, loaded from Google Fonts. The site falls back to Georgia if it is offline.

## Deploy

It's a static site, so any static host works. For GitHub Pages: push the repo, then go to **Settings → Pages**, choose the main branch and the root folder.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The lightbox uses the native `<dialog>` element.
