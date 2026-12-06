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

Install a supported version of [Node.js](https://nodejs.org/). Then use a package manager you have installed to create a site from the GitHub template:

**npm**

```sh
npm create astro@latest -- --template Secd0g/InkWindow
```

**pnpm**

```sh
pnpm create astro@latest --template Secd0g/InkWindow
```

When prompted, enter `my-inkwindow` as the project directory and choose to install dependencies. Once setup finishes, run:

```sh
cd my-inkwindow
pnpm dev
```

Open the local address shown in the terminal (usually `http://localhost:4321`). If you skipped installing dependencies during setup, run `pnpm install` before `pnpm dev`. Press `Ctrl+C` to stop the server.

**Yarn**

```sh
yarn create astro --template Secd0g/InkWindow
```

The `npm`, `pnpm`, and `yarn` commands must be installed and available in your terminal before use. If `npm` is not found, install Node.js (which normally includes npm), then reopen your terminal and check `node --version` and `npm --version`. See the [Node.js download page](https://nodejs.org/en/download) for installation options.

Follow the prompts to choose a project directory (for example, `my-inkwindow`) and install dependencies. The template is downloaded from [Secd0g/InkWindow](https://github.com/Secd0g/InkWindow). Enter your local project directory, then start the development server with your package manager:

```sh
cd my-inkwindow
npm run dev    # or: pnpm dev / yarn dev
```

Open the local address printed in the terminal. If you skipped dependency installation in the setup wizard, run `npm install`, `pnpm install`, or `yarn install` first.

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
