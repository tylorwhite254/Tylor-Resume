# Tylor White: gold industry website

Static site (HTML, CSS, JS). No build step.

## Deploy with GitHub Pages
1. Create a new repository on GitHub and push these files to the `main` branch (files at the repo root).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then **Save**.
4. After a minute your site is live at `https://<username>.github.io/<repo>/`.

```bash
git init && git add . && git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

## Customise
- Brand name, text and links: `index.html`
- Colours and fonts: variables at the top of `styles.css`
- Live gold price: set `PRICE_API` in `script.js` (it shows sample data until you do)
- Newsletter: point the form in `index.html` at your email provider
