# WOODCRAFT

Educational woodworking platform (not a shop). Single-page site: pages are views switched by the URL hash.

## Run
Open `index.html` in Chrome/Edge/Firefox. For best results (registration needs secure hashing, pointer lock) serve it locally:

    python3 -m http.server 8000     # then open http://localhost:8000

Works offline except Google Fonts (falls back to system fonts). three.js r128 is included in `js/`.

## Files
- `index.html` – page shell, home page
- `css/style.css` – all styles
- `js/main.js` – home page data and navigation
- `js/app.js` – pages (Q&A, Gallery, Community, Account, About, Help, Login, Register, Contact, Privacy, Terms) and the 3D Workshop game
- `js/three.min.js` – three.js r128

## 3D Workshop controls
W A S D move (Shift run), mouse look (click scene), E/F pick up and place, hold E to cut/sand/fasten/finish, 1-5 or mouse wheel inventory slot, G put down, Esc pause/settings.
Five levels: Stool, Table, Bookshelf, Cabinet, Kitchen unit. Levels unlock in order.

## Limitations
- All data (profiles, progress, posts, follows) is stored in this browser's LocalStorage only. No server, no sync between devices or users.
- Login/registration is a local demo (salted SHA-256), not secure server authentication.
- Contact form does not send anything.
- People, projects and questions in the Community/Gallery/Q&A are sample data.
- Email/phone/address are intentionally empty: set them in the `CFG` object in `js/app.js`.
- Not yet implemented: separate HTML file per page, IndexedDB photo uploads, JSON export/import, rotate/measure/mark in the game, sound.

