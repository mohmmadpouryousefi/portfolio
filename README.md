# Mohammad Pouryousefi — Portfolio

Single-page portfolio built with React 18, Vite and Tailwind CSS, animated with GSAP and hosted on Cloudflare Pages.

## Edit the content

All text lives in [`src/data/site.js`](src/data/site.js): contact details, experience, skills and projects.
To add a project, append an object to `PROJECTS`. Put screenshots in `public/projects/` and set `image`
(without one, the card shows a gradient placeholder). Replace the CV by overwriting
`public/Mohammad_Pouryousefi_CV.pdf`.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # outputs to dist/
pnpm preview
```

Node 20 or newer (`.node-version`).

## Deploy on Cloudflare Pages

| Setting | Value |
| --- | --- |
| Build command | `pnpm build` |
| Build output directory | `dist` |
| Node version | from `.node-version` |

- `public/_redirects` sends every path to `index.html` (single-page routing).
- `public/_headers` sets security headers and long-term caching for `/assets/*`.
- After you attach a custom domain, update the canonical and `og:` URLs in `index.html`.

## Blog (optional, not linked)

`/blog` and `/admin/*` still exist as code-split routes and need the Express/MongoDB API in [`server/`](server/)
(configured through `VITE_API_URL`). They are not linked from the portfolio and do not affect its load time.

## Contact

Mohammad Pouryousefi — Full-Stack Developer, Vienna, Austria
· [mohamadpuryosefi@gmail.com](mailto:mohamadpuryosefi@gmail.com)
· [LinkedIn](https://www.linkedin.com/in/mohammad-pouryousefi)
