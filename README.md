# Pronoia Capital Intelligence site

The front page of pronoia.capital, shown there inside a full-window frame.

- `index.html`, `reports.html`, `philosophy.html`, `readiness.html`, `realms.html`, `opportunities.html`, `clients.html`, `about.html`: the Pronoia Capital Intelligence site. All share `assets/site.css` and `assets/site.js`. The header and footer are repeated in each file, so change them in all eight.
- `mission.html`: Peace Engineers projects (autonomous regenerators, heat cell, 12 realms, hubs, films). This was the previous front page. It is kept apart from the research brand because Peace Engineers has a financial interest in what it shows.

This repository is public. No page names the brand of any project or partner: describe each one in plain words. The same goes for images, films, code comments and commits. Never add a key to the numbers in `opportunities.html`.

Static site. Open it through any web server (the 3D viewer uses ES modules, so `file://` won't work).

- `assets/video/hero-*.mp4` looping 3D hero animations, with posters in `assets/img/hero/`. Rendered from `animation/` (see the note at the top of `scene.js`).
- `assets/video/` welcome film and Regenerators film (1080p and 720p)
- `assets/3d/` three.js r160, the procedural Regenerator models (`regen-model.js`) and the viewer
- `assets/img/regen/` concept renders

Regenerators are concept designs. Heat cell figures are the partner's own and under independent validation.
