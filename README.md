# Mirror Mile Auto Detailing

Frontend-only React + TypeScript + Vite website using Atomic Design and React Router.

## Getting started

Use Node.js 22 or later.

```sh
yarn install
yarn dev
```

Open http://localhost:5173 and /admin for the local gallery editor.

Run `yarn build` to type-check and build the site, and `yarn format` to format source files.

## Structure

- src/components/atoms — reusable primitives
- src/components/molecules — cards and action controls
- src/components/organisms — page sections
- src/templates — shared layout
- src/pages — home and gallery editor
- src/hooks — local gallery state
- src/data — business configuration and packages

Set phone, Facebook and Google links in src/data/config.ts.

Gallery edits are stored locally in the current browser only. Admin authentication and live Google reviews require a later integration. No API keys or backend are included. Configure production hosting to serve index.html for all React Router routes.
