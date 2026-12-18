# KanzleiPel Website

React + Vite + TypeScript + Tailwind. Homepage plus 13 landing pages, a blog overview and 3 blog posts.

## Requirements

- Node.js 18 or newer
- npm

## Commands

```bash
npm install          # install dependencies (or: npm ci)
npm run dev          # local development server
npm run build        # production build -> dist/
npm run preview      # preview the production build locally
```

`npm run build` does three things:
1. builds the site into `dist/`,
2. renders every page except the homepage to static HTML (headings, text and links are in the
   HTML itself, so search engines and SEO tools see the content without running JavaScript),
3. writes `sitemap.xml` and `robots.txt`.

## Domain & indexing

Set in `vite.config.ts` (`VITE_SITE_URL`, `VITE_ROBOTS`). All canonical URLs, the sitemap and
robots.txt are generated from these values. For a test domain override them when building:

```bash
VITE_SITE_URL=https://test.example VITE_ROBOTS="noindex, nofollow" npm run build
```

## Content

All page and blog texts (headings, paragraphs, FAQ, meta title/description, slug) are in
`src/content/content.json`. Edit the text there and run `npm run build` again.

## Deployment

Upload the **contents** of `dist/` (not the folder itself) to the web root of the domain.
`dist/` contains hidden files (`.htaccess`), so make sure they are uploaded too.

| Host | What to do |
|---|---|
| Apache / LiteSpeed (Hostinger, most shared hosting) | Upload `dist/` contents into `public_html`. `.htaccess` handles the clean URLs. |
| Netlify, Bolt (current live site www.taxlaw-pel.de) | Build command `npm run build`, publish directory `dist` (preset in `netlify.toml`). |
| Vercel | Works out of the box (`vercel.json`). |
| Cloudflare Pages | Build command `npm run build`, output directory `dist`. |
| Nginx | Add to the server block: `location / { try_files $uri $uri.html $uri/ /index.html; }` |

Clean URLs: `/steuerrecht-oberhausen` is served from `steuerrecht-oberhausen.html`,
`/blog/haftungsbescheid-finanzamt` from `blog/haftungsbescheid-finanzamt.html`.
