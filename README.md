# Portfolio

Jules Levassort's portfolio, built with [Astro](https://astro.build). It is a static site: `npm run build` writes plain HTML, CSS and JS into `dist/`, which any static host can serve.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # writes dist/
npm run preview   # serves dist/ locally
```

## Pages

| Address | What it is |
|---|---|
| `/` | Home, with the yellow handheld that shows the featured project |
| `/work/` | The list of projects |
| `/about/` | A short bio |
| `/<project>/` | One project: `period`, `yaletown`, `kroak`, `fusion` |
| `/<project>/support/` | Help and contact for that app (Period. links to its own help page instead) |
| `/<project>/privacy/` | Privacy policy of that app |

For the App Store, give `https://juleslevassort.com/<project>/support/` as the **Support URL** and `https://juleslevassort.com/<project>/` as the **Marketing URL**. The **Privacy Policy URL** is `https://juleslevassort.com/<project>/privacy/`.

## Change the content

Everything about the projects lives in `src/data/projects.js`: name, one-line description, article text, screenshots, links and the support questions. Adding an entry there creates its project page, its support page and its row in `/work/`. Set `featured: true` on a project to show it on the yellow handheld of the home page.

Screenshots go in `public/work/` and are referenced by file name, without the extension.

The contact address and the LinkedIn link are in the same file, under `contact`.

## Search engines and link previews

Each page sets its own title, description, canonical address and preview image through `src/layouts/Base.astro`. Project pages take theirs from `seoTitle` and `seoDescription` in `src/data/projects.js`.

- `/sitemap.xml` and `/robots.txt` are generated at build time from the list of projects.
- Each page also carries structured data that tells search engines what it is: the person on the home and about pages, the app on each project page, the questions on each support page.
- Preview images (1200 x 630) are in `public/og/`, one per project plus `home.jpg`. They are plain image files: replace them when a project's look changes.

After the site is online, add it to Google Search Console and submit `https://juleslevassort.com/sitemap.xml` there. That step cannot be done from the code.

## Put it online with Caddy

`Caddyfile` at the root of the project serves the site on `juleslevassort.com` with HTTPS, compression, long caching for the build's fingerprinted files, a redirect from `www`, and the site's own 404 page.

1. Run `npm run build`.
2. Copy the contents of `dist/` to the server, for example `rsync -az --delete dist/ user@server:/var/www/juleslevassort.com/`.
3. Set `root` in the Caddyfile to that folder, then `caddy validate --config Caddyfile` and `caddy reload`.

If the server already has a Caddyfile for other sites, paste the two blocks into it instead of replacing it.

## Where things are

- `src/layouts/Base.astro`: the shell shared by every page.
- `src/components/Device.astro`: the yellow handheld.
- `src/scripts/site.js`: the walking man at the bottom, the stars, and the boat that follows the cursor.
- `src/styles/global.css`: all the styles. Colours are at the top; the page follows the visitor's light or dark setting.

The domain used for canonical links is set in `astro.config.mjs`.
