# Monorepo: Shared Component Library + Two Next.js Apps

## Context

Build a monorepo with two Next.js apps that consume a shared React component library developed in Storybook. The critical requirement: in dev, editing a component hot-reloads in both Next.js apps; in production, apps install the library as a published npm package.

## Architecture Overview

**pnpm workspaces + Turborepo** monorepo with this structure:

```
mine/
├── .npmrc
├── pnpm-workspace.yaml
├── package.json                    # root workspace (with Volta pins)
├── turbo.json
├── tsconfig.base.json
├── .gitignore
├── CLAUDE.md
├── PROJECT_INITIALIZATION_PLAN.md
│
├── packages/
│   ├── tailwind-config/            # shared Tailwind v4 theme
│   │   ├── package.json            # @mine/tailwind-config
│   │   └── theme.css
│   │
│   └── ui/                         # component library
│       ├── package.json            # @mine/ui
│       ├── tsconfig.json
│       ├── tsup.config.ts
│       ├── src/
│       │   ├── index.ts            # barrel export
│       │   ├── components/
│       │   │   └── Button/
│       │   │       ├── Button.tsx
│       │   │       ├── Button.stories.tsx
│       │   │       └── index.ts
│       │   └── styles/
│       │       └── globals.css
│       └── .storybook/
│           ├── main.ts
│           └── preview.ts
│
└── apps/
    ├── nextjsapp1/
    │   ├── package.json
    │   ├── next.config.ts
    │   ├── tsconfig.json
    │   ├── postcss.config.mjs
    │   └── src/app/
    │       ├── layout.tsx
    │       ├── page.tsx
    │       └── globals.css
    │
    └── nextjsapp2/                 # same structure as nextjsapp1
```

## Key Decisions

### 1. Node Version — Volta

- Volta pins Node 22 and pnpm in root `package.json` via the `"volta"` field
- Auto-switches versions when entering the project directory — no `nvm use` needed
- Install Volta: `curl https://get.volta.sh | bash`
- Pin versions: `volta pin node@22 pnpm@latest`

### 2. Hot-Reload Mechanism

- pnpm symlinks `packages/ui` into each app's `node_modules/@mine/ui`
- Next.js `transpilePackages: ["@mine/ui"]` compiles the raw TSX through the symlink
- File watcher detects changes through the symlink → triggers HMR
- No custom watchers or extra tooling needed

### 3. Dev vs Production Resolution

- **Dev:** `"@mine/ui": "workspace:*"` in app package.json → pnpm symlinks to local source
- **Publish:** `pnpm publish` replaces `workspace:*` with the actual version (e.g., `"^0.1.0"`)
- **Library build:** tsup produces ESM + CJS + `.d.ts` in `dist/`. The `files` field limits the published tarball to `dist/` only

`packages/ui/package.json` exports map with per-component paths:
```json
{
  "sideEffects": false,
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    },
    "./Button": {
      "types": "./dist/Button/index.d.ts",
      "import": "./dist/Button/index.mjs",
      "require": "./dist/Button/index.cjs"
    }
  },
  "files": ["dist"]
}
```

**Bundle safety (two layers):**
- `"sideEffects": false` — tells bundlers every export is safe to tree-shake. Unused components are dropped at build time.
- **Per-component export paths** — apps can import `@mine/ui/Button` directly, guaranteeing only that component enters the module graph regardless of tree-shaking quality.
- When adding a new component: update both `src/index.ts` barrel AND the `exports` map in `package.json`.

tsup produces per-component entry points:
```ts
entry: ["src/index.ts", "src/components/*/index.ts"]
```

### 4. Tailwind v4 Sharing

- Single theme defined in `packages/tailwind-config/theme.css` using `@theme` directives
- Each consumer (app1, app2, storybook) imports it in their CSS entry point:
  ```css
  @import "tailwindcss";
  @import "@mine/tailwind-config/theme.css";
  ```
- Tailwind v4 auto-detects classes from the module graph (via `transpilePackages`)
- Fallback if auto-detection misses files: `@source "../../packages/ui/src/**/*.tsx";`
- Apps use `@tailwindcss/postcss`, Storybook uses `@tailwindcss/vite`

### 5. Turborepo

`turbo.json` task graph:
- `build` depends on `^build` (packages build before apps)
- `dev` runs all in parallel, persistent
- `lint` and `type-check` run independently
- Build outputs are cached

### 6. Storybook (latest stable)

- Lives inside `packages/ui/`
- Uses `@storybook/react-vite` framework
- Tailwind integrated via `@tailwindcss/vite` plugin in `viteFinal`
- Stories co-located with components (`Button.stories.tsx` next to `Button.tsx`)

## Implementation Steps

### Step 0: Node version (Volta)
```bash
curl https://get.volta.sh | bash   # if not installed
volta pin node@22 pnpm@latest      # run from project root
```

### Step 1: Root scaffolding
Files: `.npmrc`, `.gitignore`, `pnpm-workspace.yaml`, `package.json`, `turbo.json`, `tsconfig.base.json`

### Step 2: Tailwind config package
`packages/tailwind-config/package.json` + `theme.css`

### Step 3: Component library (`packages/ui/`)
- `package.json`, `tsup.config.ts`, `tsconfig.json`
- `src/index.ts` barrel
- `src/components/Button/` — sample component
- `src/styles/globals.css`

### Step 4: Storybook
- `.storybook/main.ts` + `.storybook/preview.ts`
- `Button.stories.tsx`

### Step 5: nextjsapp1
- `next.config.ts` with `transpilePackages: ["@mine/ui"]`
- `postcss.config.mjs` with `@tailwindcss/postcss`
- `globals.css` importing shared theme
- `page.tsx` rendering `<Button>` from `@mine/ui`

### Step 6: nextjsapp2
Same structure as nextjsapp1.

### Step 7: Install & verify
```bash
pnpm install      # from root
pnpm dev          # all three run in parallel
pnpm build        # verify production builds
pnpm storybook    # verify Storybook
```

## Critical Files

| File | Purpose |
|------|---------|
| `pnpm-workspace.yaml` | Workspace package roots |
| `turbo.json` | Task graph and caching |
| `packages/ui/package.json` | `sideEffects: false` + dual exports map |
| `packages/ui/tsup.config.ts` | Per-component entry points |
| `packages/tailwind-config/theme.css` | Single source of design tokens |
| `apps/nextjsapp1/next.config.ts` | `transpilePackages` for hot-reload |
| `packages/ui/.storybook/main.ts` | Storybook + Tailwind vite integration |

## Verification Checklist

1. **Hot-reload:** Edit `packages/ui/src/components/Button/Button.tsx` → both Next.js apps update without page refresh
2. **Storybook:** `pnpm storybook` → Button renders with correct Tailwind theme colors
3. **Production build:** `pnpm build` → all packages succeed
4. **Library dist:** `packages/ui/dist/` contains `index.mjs`, `index.cjs`, `index.d.ts` + per-component chunks
5. **Tailwind consistency:** Same theme colors in app1, app2, and Storybook
6. **Bundle isolation:** app2 (which doesn't import Button) has no Button code in its bundle

## Adding a New Component (Checklist)

1. Create `src/components/MyComponent/MyComponent.tsx`
2. Create `src/components/MyComponent/MyComponent.stories.tsx`
3. Create `src/components/MyComponent/index.ts` (re-export)
4. Add to `src/index.ts` barrel: `export * from "./components/MyComponent"`
5. Add to `packages/ui/package.json` exports map:
   ```json
   "./MyComponent": {
     "types": "./dist/MyComponent/index.d.ts",
     "import": "./dist/MyComponent/index.mjs",
     "require": "./dist/MyComponent/index.cjs"
   }
   ```
