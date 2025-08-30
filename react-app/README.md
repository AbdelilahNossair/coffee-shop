# Dar Yemma React (Vite)

A React port of the Dar Yemma static mockup with the same CSS and visuals.

## Features
- Vite + React 18 + React Router
- Reuses original CSS (`assets/css/style.css`) for pixel-parity UI
- Responsive topbar/header and back-to-top
- Hero slider implemented in React

## Dev setup
1. Install deps
```bash
npm install
```
2. Run dev server
```bash
npm run dev
```
Then open the URL shown (usually http://localhost:5173).

## Notes
- Dev server is configured to serve assets from the original `assets/` folder. For production builds, consider copying `assets/` into `react-app/public/assets`.
- Extend pages by porting sections from the original HTML into React components.
