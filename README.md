# Knowledge OS

Knowledge OS is a polished Next.js demo app for the UTA Handshake Codex Creator Challenge. It turns messy class notes into a mock AI-powered study workspace with a landing page, dashboard, notes view, Ask AI experience, and knowledge graph.

## Run locally in this Codex environment

The dependencies are already installed in this workspace.

```bash
node scripts/run-next.mjs dev -p 3000
```

Then open:

`http://localhost:3000`

## Production check

```bash
node scripts/run-next.mjs build
node scripts/run-next.mjs start -p 3000
```

## Standard Next.js workflow

If you move this project to a machine that has `npm` installed, the usual commands still work:

```bash
npm install
npm run dev
```
