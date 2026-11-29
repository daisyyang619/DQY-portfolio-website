# Daisy Qing Yang

A personal portfolio built with Next.js, TypeScript, Tailwind CSS, Motion and Lucide. Markdown articles are rendered at build time.

## GitHub Pages

[Visit the portfolio](https://daisyyang619.github.io/DQY-portfolio-website/).

Pull requests run a build check. A push to `main` builds and publishes the static export to the existing GitHub Pages environment. Keep personal drafts, chat exports, credentials and private files outside this public repository.

To reproduce the Pages build in PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = '/DQY-portfolio-website'
$env:SITE_URL = 'https://daisyyang619.github.io'
pnpm build
```

For rollback, deploy a previously verified clean build. Private recovery materials stay outside this repository.

## Run locally

Use Node.js 24 and pnpm 11.25.0. Run `pnpm install --frozen-lockfile`, then `pnpm dev` and open http://localhost:3000. Run `pnpm build` to type-check the app and export static files into `out/`.

## Update content

- Put an approved square photograph at `public/images/profile.jpg`. The site detects it and displays it in colour. Aim for at least 640 × 640 pixels and a compressed JPEG.
- Put the finished CV at `public/files/Daisy-Qing-Yang-CV.pdf` to enable both download buttons.
- Edit `data/experience.ts` to update titles, dates, summaries, tags and locations.
- Edit `data/projects.ts` for the selected publication and lab ideas. Add technology, demo and repository fields as they become available. Use the Live status when the demo works.
- Edit `data/profile.ts` to update GitHub, LinkedIn, personal email.
- To publish an article, add a lowercase hyphenated Markdown filename under `content/insights/`. Supply title, category, description, date and draft metadata as shown below. The filename is the URL slug. The content appears on rebuild if draft is false.

```md
---
title: Your title
category: Climate
description: A one-sentence summary
date: YYYY-MM-DD
draft: true
---

Write the article here. Start body headings at level two.
```

## Deploy on Vercel

Push this folder as a repository or set it as the project root when importing a larger repository into Vercel. Choose the Next.js preset and set `SITE_URL` to your production origin before building. The site can also be hosted by serving the `out/` directory on a static host that supports directory indexes.


## Journey, Impact and Insights

- Update the career cards in `data/experience.ts`. Array order controls the journey. Use `positions` for simultaneous or successive roles.
- Update education in `data/education.ts` and city relationships in `data/locations.ts`. City relationships use institution and programme IDs. The map outlines use public-domain Natural Earth 1:110m land data.
- Edit investment projects, country platforms and portfolio monitoring entries in `data/impact.ts`. Set `featured` on gallery highlights, `order` for display order and `hidden` to remove an item from display. Include official links, verify status and financing, and fill `contribution` only with approved personal wording. Provide an optional local `cover` when you have permission to use the image.
- Edit external publications in `data/publications.ts`. Supply the original reading link, authors, optional DOI, date, cover and expandable summary. Set `featured` to include a publication on the homepage, `order` for its position and `hidden` to withhold it.
- Original Markdown articles support `authors` and `tags` separated by pipes, plus optional `cover`, `doi`, `citation`, `featured: true`, and numeric `order`. The site calculates reading time from the body. A draft is omitted from the site build. Keep private writing outside this public repository. Published articles are indexed at `/insights/`.

- Edit Climate’s introduction, caption, and photo metadata in data/climate.ts. Replace the photo in public/images/ or update its path and dimensions in the data file.

## Knowledge sharing and community

Edit `data/community.ts` to update host references, events, exhibition photos and ClimateNow research themes. Event cards appear only when `published` is true and the event has a title, date, location, category, description and authentic photo. Add image files under `public/images/` and use their web paths in the data.
