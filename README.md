# InkWindow

A retro desktop-inspired Astro blog theme with Markdown posts, full-text search, a table of contents, and copyable code blocks.

## Get started

Create a new site from this template (requires Node.js and npm):

```sh
npm create astro@latest -- --template Secd0g/InkWindow
```

Follow the prompts to name your project and install dependencies, then run:

```sh
cd your-project-name
npm run dev
```

## Customize

- Edit `src/config.ts` for the site name, author, description, and sidebar introduction.
- Add Markdown posts to `src/content/posts/`. Each post needs a `title` and a `date` or `pubDate`; set `draft: true` to hide it.
- Edit `src/content/about/index.md` for the about page.
- Set your site URL in `astro.config.mjs` before deployment.
- Adjust the number of posts per page in `src/lib/posts.ts`.

Search indexes the title, description, and Markdown source of published posts at build time. The sample articles and about content are from [Zen](https://github.com/Secd0g/zen).

## Development

```sh
pnpm install
pnpm check
pnpm build
```

The project includes work derived from software by ondelva; see [LICENSE](LICENSE).
