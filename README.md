# Portfolio — React + Vite + Tailwind + Framer Motion

A premium, cinematic personal portfolio site with a futuristic, glowing-purple
"Black Panther movie palette"-inspired aesthetic (no Marvel branding or
imagery — colors, light, and motion only).

## Signature design element

A vertical **energy conduit** runs down the left edge of the page on desktop.
It fills and glows in sync with scroll progress, with a small glowing node
that travels down it — a quiet, technology-flavored progress indicator that
ties every section together instead of relying on generic scroll bars.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. Build for production with:

```bash
npm run build
npm run preview
```

## Customizing content

Almost everything you'll want to personalize lives in one place:

```
src/data/siteData.js
```

Edit `profile`, `stats`, `about`, `skills`, `projects`, `experience`, and
`certifications` there — no need to touch component code.

- **Resume**: drop your PDF at `public/resume.pdf` (the download buttons
  already point to `/resume.pdf`).
- **Photos**: the hero and about sections currently use glass placeholder
  cards. Add your images under `src/assets/` and swap them into
  `src/sections/Hero.jsx` and `src/sections/About.jsx`.
- **Project images**: same idea — add images under `src/assets/` and update
  `src/sections/Projects.jsx`, or pass an `image` URL per project in
  `siteData.js` and render it in the card.
- **Contact form**: `src/sections/Contact.jsx` currently simulates a submit.
  Wire the `handleSubmit` function up to your form backend of choice
  (Formspree, a serverless function, EmailJS, etc.).

## Folder structure

```
src/
├── assets/        # images, icons you add
├── components/    # shared UI (Navbar, Button, backgrounds, etc.)
├── sections/      # one file per page section
├── data/          # siteData.js — all editable content
├── hooks/         # useTypingEffect, useActiveSection
├── App.jsx
├── main.jsx
└── index.css
```

## Tech stack

- React 18 + Vite
- Tailwind CSS (custom palette + tokens in `tailwind.config.js`)
- Framer Motion (scroll reveals, hover states, the energy conduit)
- React Icons

## Accessibility & performance notes

- Respects `prefers-reduced-motion`.
- Visible focus rings on interactive elements.
- Sections lazy-reveal via `whileInView` rather than on load, so nothing
  blocks first paint.
- Semantic headings and `aria-label`s on icon-only buttons.
