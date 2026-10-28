# Dar Yemma Restaurant Website

A React/Vite restaurant-site prototype with a homepage, menu categories, about and chef pages, contact content, and a blog placeholder. The React application reuses shared images and CSS from the repository's top-level `assets/` directory.

## Features

- Responsive header/navigation and back-to-top control.
- Timed hero-image slider with manual controls.
- Restaurant story, services, special-dish, testimonial, and event sections.
- Menu page with Breakfast, Appetizers, and Drinks category selection.
- Chef cards and contact/reservation presentation.

The site is a frontend prototype. Reservation/contact forms are not evidence of a connected booking, payment, email, or persistence service.

## Repository layout

```text
assets/
  css/style.css       Shared site stylesheet
  images/             Restaurant and decorative assets
  js/script.js        Earlier static-site interaction code
react-app/
  package.json        App scripts and dependencies
  vite.config.js      Development/build configuration
  src/main.jsx        Entry point and shared CSS import
  src/App.jsx         Layout and routes
  src/components/     Reusable homepage and layout sections
  src/pages/          Home, Menu, About, Chefs, Contact, Blog
```

Keep both `assets/` and `react-app/` when cloning. Image imports use paths outside the React subfolder.

## Run locally

Use Node.js/npm compatible with Vite 5 and React 18.

```bash
git clone https://github.com/AbdelilahNossair/coffee-shop.git
cd coffee-shop/react-app
npm install
npm run dev
```

Open Vite's printed address, normally `http://localhost:5173`. There is no root package.json; run npm commands inside `react-app/`.

## Build

```bash
npm run build
npm run preview
```

The build output is in `react-app/dist/`. BrowserRouter is used, so a deployed host must serve `index.html` for application routes such as `/menu` and `/about`. Check direct navigation and refresh on these routes after deployment.

## Content customization

| Change | Start here |
| --- | --- |
| Hero images and timing | `react-app/src/components/Hero.jsx` |
| Menu categories/items | `react-app/src/pages/Menu.jsx` |
| Homepage menu preview | `react-app/src/components/MenuSection.jsx` |
| Restaurant identity and links | `Header.jsx`, `Footer.jsx`, `Topbar.jsx` |
| Chef details | `react-app/src/pages/Chefs.jsx` |
| Global visual style | `assets/css/style.css` |

Replace placeholder copy, example chef details, and `#` social links before using the site publicly. Contact strings and link targets should be checked together: visible phone/email text is not always identical to its `tel:`/`mailto:` destination.

## Manual verification

After building, inspect all pages at desktop and mobile widths, switch menu categories, test the slider and navigation, and check asset loading in the browser network panel. Confirm form behavior before describing reservations as functional.

The repository has no declared lint/test script in the React package and no backend. The Blog page currently presents a heading and introduction rather than a working publishing system. Shared assets and template-derived material should retain their original attribution and usage rights; no standalone license file is included.
