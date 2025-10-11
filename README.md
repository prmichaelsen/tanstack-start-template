# TanStack Start Template

Production-ready TanStack Start template with React 19, Vite 7, Tailwind CSS v4, and Cloudflare Workers deployment.

## Features

- ⚡ **Modern Stack**: React 19, Vite 7, TanStack Start 1.132
- 🎨 **Tailwind CSS v4**: Latest Tailwind with @import syntax
- 🔒 **TypeScript**: Strict mode with path aliases (@/*)
- 🚀 **Edge Deployment**: Cloudflare Workers via Nitro V2
- 📁 **File-Based Routing**: Auto-generated type-safe routes
- 🔥 **Hot Reload**: Fast development with Vite HMR
- 📱 **Mobile First**: Responsive design patterns
- 🎯 **Type Safety**: Full TypeScript coverage

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone or use this template
cd tanstack-start-template

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Scripts

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Build for production
npm run serve    # Preview production build
```

## Project Structure

```
tanstack-start-template/
├── src/
│   ├── routes/              # File-based routing
│   │   ├── __root.tsx      # Root layout
│   │   ├── index.tsx       # Home page (/)
│   │   └── about.tsx       # About page (/about)
│   ├── components/         # React components
│   │   └── Header.tsx      # Navigation header
│   ├── router.tsx          # Router configuration
│   ├── routeTree.gen.ts    # Auto-generated (don't edit)
│   └── styles.css          # Global styles
├── package.json
├── vite.config.ts          # Vite + plugins
├── tsconfig.json           # TypeScript config
└── .gitignore
```

## Creating Routes

TanStack Start uses file-based routing. Create a new file in `src/routes/` and it becomes a route:

```tsx
// src/routes/blog.tsx → /blog
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/blog')({
  component: Blog,
})

function Blog() {
  return <div>Blog Page</div>
}
```

### Nested Routes

Use dots for nested routes:

```tsx
// src/routes/blog.posts.tsx → /blog/posts
// src/routes/blog.about.tsx → /blog/about
```

### Dynamic Routes

Use `$` for parameters:

```tsx
// src/routes/blog.$postId.tsx → /blog/:postId
export const Route = createFileRoute('/blog/$postId')({
  component: Post,
})

function Post() {
  const { postId } = Route.useParams()
  return <div>Post: {postId}</div>
}
```

## Server Functions

Create server-side functions with `createServerFn()`:

```tsx
import { createServerFn } from '@tanstack/react-start'
import fs from 'node:fs'

const getData = createServerFn({ method: 'GET' })
  .handler(async () => {
    // Node.js APIs available here
    const data = await fs.promises.readFile('data.json', 'utf-8')
    return JSON.parse(data)
  })

export const Route = createFileRoute('/data')({
  loader: async () => await getData(),
  component: DataPage,
})

function DataPage() {
  const data = Route.useLoaderData()
  return <div>{JSON.stringify(data)}</div>
}
```

## API Routes

Create API endpoints using `server.handlers`:

```tsx
// src/routes/api.users.ts → /api/users
import { createFileRoute } from '@tanstack/react-router'
import { json } from '@tanstack/react-start'

export const Route = createFileRoute('/api/users')({
  server: {
    handlers: {
      GET: () => json({ users: [] }),
      POST: async ({ request }) => {
        const body = await request.json()
        return json({ success: true })
      },
    },
  },
})
```

## SSR Modes

Configure SSR per route:

```tsx
// Full SSR (default)
export const Route = createFileRoute('/page')({
  component: Page,
})

// SPA mode (client-side only)
export const Route = createFileRoute('/spa')({
  ssr: false,
  component: SpaPage,
})

// Data-only SSR (server data, client render)
export const Route = createFileRoute('/hybrid')({
  ssr: 'data-only',
  loader: async () => data,
  component: HybridPage,
})
```

## Deployment

### Cloudflare Workers

This template is configured for Cloudflare Workers deployment:

```bash
# Build the project
npm run build

# Deploy with wrangler
wrangler deploy .output/server/index.mjs \
  --site .output/public \
  --name your-app-name \
  --compatibility-date 2025-01-17 \
  --route "yourdomain.com/*"
```

### Environment Variables

Set environment variables in Cloudflare dashboard or `.env`:

```bash
# .env
VITE_API_URL=https://api.example.com
```

Access in code:

```tsx
const apiUrl = import.meta.env.VITE_API_URL
```

## Styling

This template uses Tailwind CSS v4 with the new @import syntax:

```css
/* src/styles.css */
@import "tailwindcss";

.my-class {
  @apply bg-purple-600 text-white;
}
```

### Dark Theme

The template includes a dark theme by default. Customize in `src/styles.css`:

```css
body {
  @apply bg-gray-950 text-white;
}
```

## TypeScript

Path aliases are configured for cleaner imports:

```tsx
// Instead of: import { Header } from '../../components/Header'
import { Header } from '@/components/Header'
```

## Learn More

- [TanStack Start Docs](https://tanstack.com/start)
- [TanStack Router Docs](https://tanstack.com/router)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)

## License

MIT