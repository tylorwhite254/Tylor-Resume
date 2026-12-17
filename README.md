# Tylor White resume

- `index.html` – the resume (HTML, CSS, JavaScript). Loads `themes.json` if present.
- `themes.json` – extra themes made from your images' colours.
- `tools/make_palettes.py` – Python: `python3 tools/make_palettes.py img1.jpg img2.jpg ...` rebuilds themes.json and themes.txt.
- `tools/contrast_check.cpp` – C++: `g++ -std=c++17 tools/contrast_check.cpp -o contrast_check && ./contrast_check themes.txt` checks text contrast.

- `sw.js` – service worker. After a first online visit it keeps the site cached; if a visitor later opens the page with no connection, it shows `offline.html`.
- `offline.html` – the offline game (a runner: jump over 404, 500 and NaN). Space, arrow up, click or tap to jump.

Everything here runs on GitHub Pages (HTTPS is required for service workers, which Pages provides).
To test offline: open the site, reload once, then in browser DevTools > Network choose "Offline" and reload.
