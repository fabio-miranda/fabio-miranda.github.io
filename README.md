# fmiranda.me

Fabio Miranda's website, built with [VitePress](https://vitepress.dev) from the data files below. Every push to
`master` builds the site, checks it, and deploys it to GitHub Pages (`.github/workflows/deploy.yml`); a failing
build or check leaves the live site as it was. Pushes to other branches only build and check (`ci.yml`).

## Where things live

| To change | Edit |
|---|---|
| Bio, links, Urban Toolkit note, prospective students note | `site/index.md` |
| Recent updates | `site/data/news.yaml` (newest first; `date: 'YYYY-MM'`, `text`, optional `link`) |
| Papers | `site/data/papers.bib` (the header comment lists the site-only fields) |
| Grants | `site/data/grants.yaml` (same schema as urbantk.org's, plus `role`) |
| Courses | one folder per course under `site/courses/`, its `index.md` with `title`, `code` and `term` in the frontmatter; slides, data and other files sit next to the pages that link them |
| Old URLs that now forward | `site/data/redirects.yaml` |
| Top bar, home page counts | `site/.vitepress/config.ts`, `site/.vitepress/site.ts` |

The Urban Toolkit wheel on the home page reads urbantk.org's `site/data/categories.yaml` at build time; each arc
opens urbantk.org's papers in that category.

## Running it locally

```sh
npm ci
npm run dev      # http://localhost:5173
npm run build && npm run check
```

`npm run check` verifies every link in the built site and that every URL of the old site
(`site/data/legacy-urls.txt`) still resolves.
