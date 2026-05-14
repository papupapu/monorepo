Don't assume. Don't hide confusion. Surface tradeoffs.

Minimum code that solves the problem. Nothing speculative.

Touch only what you must. Clean up only your own mess.

Define success criteria. Loop until verified.

## Coding guidelines

- Never use the spread operator for props in React components. Destructure and pass props explicitly.

---

## Project

pnpm workspaces + Turborepo monorepo. Three packages:

- `packages/ui` — `@mine/ui` shared React component library (tsup + Storybook)
- `packages/tailwind-config` — `@mine/tailwind-config` shared Tailwind v4 theme
- `apps/nextjsapp1`, `apps/nextjsapp2` — Next.js 15 apps consuming `@mine/ui`

Node 22 is pinned via Volta (see `package.json` `"volta"` field).

## Commands

Run from the monorepo root:

- `pnpm dev` — starts all packages in parallel (apps on :3001 and :3002)
- `pnpm build` — production build (Turborepo builds `@mine/ui` first, then apps)
- `pnpm build:ui` — build just the component library
- `pnpm storybook` — Storybook on :6006
- `pnpm --filter <name> run <script>` — run a script in a specific package

Always use `pnpm`, never `npm` or `yarn`.

## Adding a new component to @mine/ui

Every new component requires ALL of these steps:

1. Create `packages/ui/src/components/MyComponent/MyComponent.tsx`
2. Create `packages/ui/src/components/MyComponent/MyComponent.stories.tsx`
3. Create `packages/ui/src/components/MyComponent/index.ts` — re-exports the component
4. Add to barrel: `export * from "./components/MyComponent"` in `packages/ui/src/index.ts`
5. Add per-component export path to `packages/ui/package.json` `"exports"` map:
   `"./MyComponent": { "types": "...", "import": "...", "require": "..." }`

Missing step 5 means the granular import path (`@mine/ui/MyComponent`) won't resolve.

### Client vs server components

Components that use React hooks (`useState`, `useRef`, etc.) must declare a client boundary. Add `"use client"` as the first line of their `index.ts` (not the component file — tsup's chunk splitting strips directives from implementation files):

```ts
// packages/ui/src/components/MyComponent/index.ts
"use client";
export { MyComponent } from "./MyComponent";
```

The barrel (`src/index.ts`) already has `"use client"` at the top because it mixes client and server components in one flat module graph — this is unavoidable with chunk splitting. The consequence:

| Import | RSC behavior |
|--------|-------------|
| `import { X } from "@mine/ui"` | Always client — the barrel is a client module |
| `import { X } from "@mine/ui/Icon"` | Server-compatible if `Icon/index.ts` has no `"use client"` |
| `import { X } from "@mine/ui/TextInput"` | Client boundary (declared in its `index.ts`) |

Rule: if a component has no hooks and could render on the server, do NOT add `"use client"` to its `index.ts`. Consumers who need server rendering should use the granular import path.

## Architecture rules — do not break

- `packages/ui/package.json` must have `"sideEffects": false` for tree-shaking
- Apps must have `transpilePackages: ["@mine/ui"]` in `next.config.ts` — this is what enables hot-reload of workspace components
- Design tokens live in `packages/tailwind-config/theme.css` (Tailwind v4 uses CSS `@theme`, not JS config). All consumers import this one file.
- Apps use `@tailwindcss/postcss`; Storybook uses `@tailwindcss/vite`. Do not mix them.
- Workspace deps use `"workspace:*"` protocol. On `pnpm publish` this becomes a real version.

## Verification

After any structural change, confirm:

1. `pnpm build` succeeds (all packages)
2. `pnpm storybook` renders components with correct theme
3. If you modified a component: verify the change appears in both Next.js apps via `pnpm dev`
