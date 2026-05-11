# My Portfolio

A personal portfolio site showcasing projects, work experience, and a blog. Built with TanStack Start and deployed on Netlify.

## Features

- **Home page** — hero section with featured projects and recent blog posts
- **Projects** — showcase of work with GitHub and live demo links
- **Resume** — interactive resume with AI assistant (requires an AI API key)
- **Blog** — markdown-driven articles via Content Collections
- **Contact** — serverless contact form via Netlify Forms

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Content | Content Collections (type-safe markdown) |
| AI | Anthropic Claude (optional) |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at http://localhost:3000 (or port 8888 when using the Netlify CLI for full platform emulation).

## Adding Your Content

- **Projects** — edit files in `content/projects/`
- **Jobs / Resume** — edit files in `content/jobs/` and `content/education/`
- **Blog posts** — add markdown files to `content/blog/`
- **Profile photo** — replace `public/headshot-on-white.jpg`
- **Your name** — search for "My Portfolio" in `src/` and replace with your name

## Environment Variables

For the AI resume assistant, set one of:

```
ANTHROPIC_API_KEY=...
OPENAI_API_KEY=...
GEMINI_API_KEY=...
```
