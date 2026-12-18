# Birhanu Lamesa — Portfolio

Personal portfolio website built with **React + Vite**. Dark, gradient-accented design with animated scroll reveals, scroll-spy navigation, featured project cards, a screenshot lightbox, and a working contact form.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production build is written to `dist/`. Preview it locally at `http://localhost:4173/birhanu-portifolio/`.

## Deploy (GitHub Pages)

Live site: **https://buruk4.github.io/birhanu-portifolio/**

- Every push to `main` runs `.github/workflows/deploy.yml`, which installs dependencies, builds the site, and publishes `dist/` to the `gh-pages` branch.
- GitHub Pages is served from the `gh-pages` branch (**Settings → Pages → Deploy from a branch → `gh-pages` / root**). Pushing to `main` alone does not update the live site unless this workflow runs or you deploy manually.
- Manual deploy from your machine: `npm run deploy` (builds and pushes `dist/` to `gh-pages`).
- `vite.config.js` sets the production `base` to `/birhanu-portifolio/` so assets load correctly under the project Pages URL; `npm run dev` still uses `/`.

## Where to edit your content

| What | File |
| --- | --- |
| Name, email, phone, location, social links | `src/assets/site_data.js` |
| Featured projects (PoolPoint, GalGo, Replog, StockForge) and the "Inside the apps" gallery | `src/assets/mywork_data.js` |
| Portrait photo (used in Hero and About) | `src/assets/birhanu.jpg` |
| Services cards | `src/assets/services_data.js` |
| Hero headline, stats, tech marquee | `src/Components/Hero/Hero.jsx` |
| Bio, tools, skill bars, achievements | `src/Components/About/About.jsx` |
| Contact form fields and Web3Forms key | `src/Components/Contact/Contact.jsx` |

### Adding links to a project

In `src/assets/mywork_data.js`, fill in any of these fields on a project:

```js
live: "https://your-live-demo.com",
github: "https://github.com/your-username/repo",
```

Buttons appear on the card automatically when a link is present. When both are empty, the card shows "Links coming soon" and the arrow opens an email enquiry instead.

### Project screenshots

Screenshots live in `src/assets/pro_1.jpg` … `pro_7.jpg` and are imported at the top of `src/assets/mywork_data.js`.

- **Featured card cover** — set `coverType` on a project:
  - `"phones"` shows two overlapping phone frames; `coverImages` is `[frontImage, backImage]`.
  - `"browser"` shows a browser window; `coverImages` is `[desktopScreenshot]`.
  - Omit `coverType` to fall back to the gradient monogram cover (currently used for Replog, which has no screenshot yet).
- **Gallery** — each `gallery` entry needs `project`, `title`, `device` (`"mobile"` renders a phone frame, `"desktop"` renders a browser window), `img`, and matching `accent` / `accent2` colors. Items are grouped into the phone row(s) and desktop row automatically; the lightbox supports arrow keys, previous/next buttons, Esc, and backdrop click.

### Social links

`src/assets/site_data.js` currently points GitHub, LinkedIn, and X to their home pages as placeholders — replace them with your real profile URLs.

### Resume

The old "My resume" button had no file behind it, so it was replaced with an "Explore my work" button. To add a resume later, put your PDF in `public/` and link to `/resume.pdf`.

## Project structure

```text
src/
  App.jsx                 Page layout and section order
  index.css               Design tokens, resets, shared utilities, animations
  assets/                 Images, content data (projects, services, site info)
  hooks/useScrollSpy.js   Highlights the active navbar link while scrolling
  Components/
    Navbar/               Sticky glass navbar + mobile drawer
    Hero/                 Intro, portrait, floating cards, tech marquee
    About/                Bio, media badges, tool tags, skill bars, stats
    Service/              Services grid
    MyWork/               Featured project cards, gallery, lightbox
    Contact/              Contact details + Web3Forms-powered form
    Footer/               CTA banner, footer links, socials
    Reveal/               IntersectionObserver reveal wrapper
    ScrollProgress/       Thin gradient progress bar at the top
    BackToTop/            Floating back-to-top button
    Icons/                Inline SVG icon set
```

## Contact form

The form posts to [Web3Forms](https://web3forms.com/) using the access key in `src/Components/Contact/Contact.jsx`. Replace it with your own key if you change the receiving email address.
