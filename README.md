# sk-portfolio

A minimal, clean personal portfolio + blog template built with [SvelteKit](https://svelte.dev/docs/kit), [Tailwind CSS](https://tailwindcss.com/), and Markdown-based blog posts.

## Features

- Home page with a short bio
- Blog with Markdown posts (frontmatter-driven)
- `/now` page ([/now movement](https://nownownow.com/about))
- Contact page with links
- RSS feed at `/rss.xml`
- Dark mode support
- Minimal, fast, no heavy dependencies

## Getting Started

### 1. Clone and install

```sh
git clone https://github.com/0xrpheus/sk-portfolio.git
cd sk-portfolio
npm install
```

### 2. Customize your info

Search for the following placeholders and replace them with your own details:

| Placeholder                                | Where to replace                                                                            |
| ------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `your-name` / `[your name]`                | `src/routes/+page.svelte`, `src/routes/now/+page.svelte`, `src/routes/contact/+page.svelte` |
| `you@yourdomain.com`                       | `src/routes/contact/+page.svelte`                                                           |
| `you@gmail.com`                            | `src/routes/contact/+page.svelte`                                                           |
| `your-username`                            | `src/routes/contact/+page.svelte`, `src/lib/components/Footer.svelte`                       |
| `YOUR_DISCORD_USER_ID`                     | `src/routes/contact/+page.svelte`                                                           |
| `YOUR_PGP_KEY_URL`                         | `src/routes/contact/+page.svelte`                                                           |
| `https://yourdomain.com`                   | `src/routes/rss.xml/+server.ts`                                                             |
| `https://your-blog-or-newsletter-url.com/` | `src/routes/+page.svelte`                                                                   |

### 3. Write blog posts

Add `.md` files to `src/lib/posts/` with this frontmatter:

```markdown
---
title: 'Your Post Title'
publishedAt: '2025-01-01'
summary: 'A short description shown in the post list.'
---

Your content here.
```

### 4. Run locally

```sh
npm run dev
```

## Deployment

Build for production:

```sh
npm run build
```

This project uses SvelteKit's default Node adapter. For static hosting (GitHub Pages, Netlify, Vercel), install the appropriate [adapter](https://svelte.dev/docs/kit/adapters).

## License

MIT
