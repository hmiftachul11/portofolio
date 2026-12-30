# Portofolio

Personal portfolio built with Next.js (App Router, Turbopack), React and plain CSS.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

Everything you read on the site comes from [`lib/content.ts`](lib/content.ts). Items marked `TODO` are placeholders: name, role, contact email, education, companies, publications and the sample case study.

| What | How |
| --- | --- |
| Resume | Put a PDF in `public/` and set `site.resume` (e.g. `/resume.pdf`) |
| Portrait | Put an image in `public/` and set `about.photo` |
| Video on Career | Set `career.youtubeId` |
| Social links | Fill in `href` in `socials`; empty ones show without a link |
| Case study screens | Replace the fictional mock-ups in `components/Mockups.tsx` |
| Domain | Set `NEXT_PUBLIC_SITE_URL` (used for Open Graph URLs); GitHub Pages sets it automatically |

The contact form opens the visitor's email app; there is no backend.

## Deploy

Every push to `main` builds the static site and publishes it to GitHub Pages: https://hmiftachul11.github.io/portofolio/

First time only: in the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.

## Credits

Layout and interaction inspired by [muhammadsaadiqbal.com](https://muhammadsaadiqbal.com). Code, illustrations and copy are original. Fonts: Outfit and Mona Sans (SIL OFL). Icons: Hugeicons Free (MIT).
