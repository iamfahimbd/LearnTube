# LearnTube

LearnTube is a YouTube-inspired video browsing application built with **Next.js 14** and **Tailwind CSS**. The application loads video data from a local JSON file and provides a clean interface for browsing videos, viewing video details, and discovering related content.

## Live Demo

🌐 https://learn-tube-ten.vercel.app/

## Repository

📁 https://github.com/iamfahimbd/LearnTube

---

## Features

- Display videos from a local JSON data source
- Dynamic routing using URL-friendly slugs
- Individual video details page
- Embedded YouTube player
- Similar video recommendations based on categories
- Responsive layout for desktop and mobile devices
- Optimized remote images using Next.js Image component
- Custom 404 handling for invalid video routes

---

## Built With

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- JavaScript (ES6+)

---

## Project Structure

```
app/
├── page.js
├── layout.js
└── video/
    └── [title]/
        └── page.js

components/
├── Header.jsx

data/
└── videos.json

utils/
├── embedVideo.js
└── slugify.js

public/
```

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/iamfahimbd/LearnTube.git
```

Navigate to the project directory:

```bash
cd LearnTube
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:3000
```

---

## Production Build

Build the application:

```bash
npm run build
```

Run the production server:

```bash
npm start
```

---

## Data Source

All application data is loaded from the local `videos.json` file located inside the `data` directory.

No external API or backend service is used.

---

## Routing

Home Page

```
/
```

Video Details

```
/video/[slug]
```

Example:

```
/video/how-to-build-an-entire-iphone-android-app-from-scratch-ai-no-code-rork-ai
```

---

## Image Configuration

Remote images are configured through `next.config.mjs`.

Supported hosts include:

- i.ytimg.com
- yt3.ggpht.com

---

## Future Improvements

Some features that could be added in the future:

- Search functionality
- Category filtering
- Pagination
- Dark/Light mode
- Bookmark or Favorite videos
- Recently watched videos

---

## Author

**Fahimur Rahman**

GitHub: https://github.com/iamfahimbd

LinkedIn: https://www.linkedin.com/in/iamfahimbd/

---

## License

This project was created for learning purposes and as part of a Next.js assignment.
