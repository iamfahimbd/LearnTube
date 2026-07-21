# LearnTube

LearnTube is a modern video discovery app built with Next.js 14 and Tailwind CSS. It displays video cards from local JSON data, allows navigation to a video detail page, and loads remote thumbnails and channel avatars using Next.js `Image` optimization.

## Features

- Video grid homepage with thumbnail preview, title, channel, views, and publish date
- Dynamic video detail pages at `/video/[slug]`
- Embedded YouTube player for each selected video
- Similar video recommendations based on shared categories
- Responsive UI with Tailwind CSS styling
- Remote image support for YouTube thumbnails and avatars

## Tech Stack

- Next.js 14
- React 18
- Tailwind CSS
- ESLint

## Project Structure

- `app/page.js` — homepage listing all videos
- `app/video/[title]/page.js` — dynamic video detail page
- `components/Header.jsx` — top navigation and search UI
- `data/videos.json` — local video metadata source
- `utils/slugify.js` — generates URL-friendly slugs from video titles
- `utils/embedVideo.js` — builds YouTube embed URLs
- `next.config.mjs` — remote image host configuration

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build and Production

Build the app for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Notes

- Video metadata is stored in `data/videos.json`.
- Slugs are generated from `videoTitle` values using `utils/slugify.js`.
- Remote images are allowed from `i.ytimg.com`, `yt3.ggpht.com`, and `www.youtube.com` via `next.config.mjs`.
- The search input in the header is currently UI-only and does not perform filtering by default.

## License

This project is provided as-is.
