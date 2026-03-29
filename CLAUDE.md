# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server (Turbopack) on http://localhost:3000 |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint using the flat config (eslint.config.mjs) |
| `npm run lint -- --fix` | Run ESLint and auto-fix issues |

## Architecture

This is a **Next.js 16.2** project using the **App Router** with the following stack:

- **Framework**: Next.js 16.2.1 with React 19.2.4
- **Language**: TypeScript 5.x (strict mode enabled)
- **Styling**: Tailwind CSS v4 with PostCSS
- **Bundler**: Turbopack (default, use `--webpack` flag to use Webpack instead)
- **Linter**: ESLint 9 with flat config (`eslint.config.mjs`)

### Key Configuration Files

- `next.config.ts` - Next.js configuration (TypeScript)
- `tsconfig.json` - TypeScript with path alias `@/*` mapped to `./*`
- `eslint.config.mjs` - ESLint flat config using `eslint-config-next`
- `postcss.config.mjs` - PostCSS with `@tailwindcss/postcss` plugin

### Project Structure

```
app/
├── layout.tsx    # Root layout with Geist font configuration
├── page.tsx      # Home page component
├── globals.css   # Global styles with Tailwind v4 @import syntax
└── favicon.ico   # App favicon
public/           # Static assets
```

### Important Notes

- **Next.js 16 has breaking changes** from earlier versions. Always read the bundled docs at `node_modules/next/dist/docs/` before writing code.
- **Linting**: Starting with Next.js 16, `next build` no longer runs the linter automatically. Run `npm run lint` separately in CI.
- **Tailwind v4**: Uses `@import "tailwindcss"` syntax in CSS files, not the traditional `@tailwind` directives.
- **Turbopack**: The default bundler for dev and build. No additional configuration needed.
- **React 19**: This project uses React 19 (canary releases built-in with App Router).

### Path Aliases

The `@/*` alias is configured in `tsconfig.json` to map to the project root:

```tsx
// Example
import { Button } from '@/components/button'
```
