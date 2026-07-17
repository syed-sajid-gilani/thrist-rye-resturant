# Thistle & Rye — Restaurant Website

A full, responsive React website for a modern American bistro. Built with
React 18, React Router, and Vite. All styling is hand-written CSS driven by
a design-token system — no UI framework — so it's easy to re-skin for a
different restaurant, café, or bar.

Distinct from the coffee shop and gym sites built earlier: a moody,
dark-forest-green base with brass gold and burgundy accents, Playfair
Display + Karla typography, and a printed-menu "dotted leader" motif for
dish listings instead of a stamp or tag-chip system.

## What's included

- **Home** — hero with a floating "tonight's signatures" menu card,
  scrolling ticker, featured dishes, philosophy section, testimonials, CTA
- **Menu** — full menu grouped by course (Starters/Mains/Desserts/Drinks),
  filterable, styled like a printed menu with dotted price leaders
- **Private Events** — three bookable spaces with an inquiry CTA
- **Our Story** — philosophy, timeline, team bios
- **Contact** — reservation info, hours, location, working form UI
- **Reserve a Table drawer** — slide-out booking form (date, time, party
  size, notes), persists in the browser (localStorage) between visits
- Sticky header with mobile hamburger menu, full responsive layout down to
  small phones, custom 404 page

### Motion & polish

- Scroll-triggered reveal animations throughout
- Floating gold/wine gradient orbs behind the hero
- The "tonight's signatures" menu card gently floats
- A scoreboard-style scrolling ticker under the hero
- Header shrinks and gains a shadow on scroll
- Smooth animated transitions between pages
- Hover lift/glow on dish cards, team cards, and buttons
- Respects `prefers-reduced-motion`

## Getting started

Requires [Node.js](https://nodejs.org) 18+.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Building for production

```bash
npm run build
```

Outputs a static site to `dist/`. Deploy `dist/` to any static host, or run
`npm run preview` to check the production build locally.

### Deploying to Vercel

```bash
npm install -g vercel
vercel login
vercel          # preview deploy
vercel --prod   # production deploy
```

## Making it your own

- **Menu items, team & timeline**: edit the files in `src/data/`
- **Colors & fonts**: edit the CSS variables at the top of `src/index.css`
- **Business info**: `src/components/Footer.jsx` and `src/pages/Contact.jsx`
- **Pages/routes**: `src/App.jsx` and the files in `src/pages/`

## Connecting real reservations & email

This is a front-end site. To take real reservations and send real emails
you'll want to wire up:
- A reservation backend (e.g. OpenTable, Resy, Tock, or your own API) in
  `src/components/ReservationDrawer.jsx`, where submissions currently just
  show a success message without sending anywhere
- A form backend (e.g. Formspree, Resend) in `src/pages/Contact.jsx` and
  `src/pages/Events.jsx`
