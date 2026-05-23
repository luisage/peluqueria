# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start development server (Turbopack, outputs to .next/dev)
npm run build    # Production build (Turbopack)
npm run start    # Start production server
npm run lint     # Run ESLint directly (not next lint — that was removed in v16)
```

There is no test runner configured yet.

## Architecture

This is a **Next.js 16** App Router project using **React 19.2** and **Tailwind CSS v4**.

- `app/layout.tsx` — root layout; loads Geist Sans and Geist Mono via `next/font/google`, applies them as CSS variables `--font-geist-sans` / `--font-geist-mono`
- `app/globals.css` — Tailwind v4 entry point (`@import "tailwindcss"`); theme tokens defined via `@theme inline`, not `tailwind.config.*`
- `app/page.tsx` — home route (`/`)
- Path alias `@/*` resolves to the project root

## Next.js 16 breaking changes to know

**Async-only Request APIs** — `cookies()`, `headers()`, `draftMode()`, `params`, and `searchParams` are now async-only (the sync compatibility shim from v15 is gone). Always `await` them:

```ts
export default async function Page(props: PageProps<'/blog/[slug]'>) {
  const { slug } = await props.params
}
```

Run `npx next typegen` to generate `PageProps`, `LayoutProps`, and `RouteContext` helper types.

**`middleware` → `proxy`** — The `middleware.ts` convention is deprecated. Rename the file to `proxy.ts` and the exported function to `proxy`. The proxy runtime is Node.js only (no `edge` runtime).

**`next lint` removed** — Use `eslint` directly (`npm run lint`). `next build` no longer runs linting.

**Turbopack is default** — Both `next dev` and `next build` use Turbopack. Use `--webpack` to opt out. Webpack custom config in `next.config.ts` will break the build.

**PPR / `experimental.dynamicIO`** — PPR is now enabled via `cacheComponents: true` (not `experimental.ppr`). `experimental.dynamicIO` is removed.

**Caching APIs** — `unstable_cacheLife` and `unstable_cacheTag` are now stable; drop the `unstable_` prefix. `revalidateTag` now requires a second `cacheLife` profile argument. New `updateTag` and `refresh` APIs available from `next/cache`.

**Parallel routes** — All `@slot` directories must have an explicit `default.js`; builds fail without it.

**`next/image` defaults changed** — `minimumCacheTTL` is now 4 hours (was 60 s), `qualities` defaults to `[75]`, `imageSizes` no longer includes `16`. Use `images.remotePatterns` instead of the deprecated `images.domains`.

**`serverRuntimeConfig` / `publicRuntimeConfig` removed** — Use `process.env` directly in Server Components; prefix client-accessible vars with `NEXT_PUBLIC_`.

## Tailwind CSS v4

This project uses Tailwind v4. Key differences from v3:

- CSS entry point is `@import "tailwindcss"` (not the three `@tailwind` directives)
- Custom theme tokens go inside `@theme inline { }` in CSS, not in a `tailwind.config.*` file
- No tilde (`~`) prefix when importing from `node_modules` in Sass/CSS
