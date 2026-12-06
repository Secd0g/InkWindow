# InkWindow

InkWindow is a retro desktop-inspired blog theme built with Astro. It combines a classic window interface with a comfortable reading layout.

![InkWindow theme preview](pic.png)

## Features

- Markdown posts with drafts and pagination
- Full-text search across published post titles, descriptions, and Markdown content
- Article table of contents and one-click code copying
- Responsive layouts for desktop and mobile
- Static site generation with Astro

## Getting started

Install a supported version of [Node.js](https://nodejs.org/). Then choose an installed package manager and run the corresponding commands:

**npm**

```sh
npm create astro@latest InkWindow -- --template Secd0g/InkWindow
cd InkWindow
npm run dev
```

**pnpm**

```sh
pnpm create astro@latest InkWindow --template Secd0g/InkWindow
cd InkWindow
pnpm dev
```

**Yarn**

```sh
yarn create astro InkWindow --template Secd0g/InkWindow
cd InkWindow
yarn dev
```

Follow the setup prompts and choose to install dependencies. Each command creates a local `InkWindow` directory using the [Secd0g/InkWindow](https://github.com/Secd0g/InkWindow) template. If you skip dependency installation, run `npm install`, `pnpm install`, or `yarn install` inside that directory before starting the server.

Open the local address printed in the terminal (usually `http://localhost:4321`). Press `Ctrl+C` to stop the server.

The `npm`, `pnpm`, and `yarn` commands must be installed and available in your terminal before use. If `npm` is not found, install Node.js (which normally includes npm), then reopen your terminal and check `node --version` and `npm --version`. See the [Node.js download page](https://nodejs.org/en/download) for installation options.

## Configuration

- **Site details:** Edit `src/config.ts` to set the title, owner, description, email, and sidebar introduction.
- **About page:** Edit `src/content/about/index.md`.
- **Posts:** Add or edit Markdown files in `src/content/posts/`. A file such as `hello-world.md` is available at `/posts/hello-world/`.
- **Posts per page:** Change `postsPerPage` in `src/lib/posts.ts`.
- **Site URL:** Set `site` in `astro.config.mjs` to your production URL before deployment.

### Writing a post

Start each Markdown file with frontmatter containing a title and a date:

```markdown
---
title: My first post
description: A short introduction.
date: 2026-12-06
tags: [notes]
---

## Hello, world

Write your post here.
```

You can use `pubDate` instead of `date`. The description, tags, and categories are optional. Add `draft: true` to hide a post from the site and search results. The included sample posts and about content come from [Zen](https://github.com/Secd0g/zen) and can be replaced with your own.

## Build and preview

```sh
npm run check
npm run build
npm run preview
```

The generated static site is written to `dist/`. Search indexes are generated during the build and loaded when a visitor searches. Deploy the contents of `dist/` to a static hosting provider.

## License and credits

This project includes work derived from software by ondelva; see [LICENSE](LICENSE). Fonts and other bundled assets have their own licenses.
