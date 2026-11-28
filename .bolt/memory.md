# Project memory

## Product intent & audience

- Vite + React (TypeScript) project; full product intent and audience not yet specified.

## Brand personality & voice

- Not yet specified.

## Visual design & UX direction

- No design/UX direction inferred from this turn.

## Decisions, constraints & rationale

- Stack: Vite + React with `@vitejs/plugin-react`; config written in TypeScript as `vite.config.ts`.
- Build/deploy: local builds succeed; deployments run inside a WebContainer build environment.
- Recurring transient deployment failure: `[UNRESOLVED_IMPORT] Could not resolve 'vite'` / `'@vitejs/plugin-react'` plus `ERR_MODULE_NOT_FOUND` when Vite loads its config. Root cause assessed as environmental — the rolldown WASM binding download appears to interfere with module resolution at config-load time — not a code or dependency issue.
- Mitigations already performed: verified `vite` and plugin resolve locally; confirmed `.gitignore` excludes `node_modules`; checked lockfile intact; did full clean reinstall and lockfile regeneration; verified local build works.
- Rationale: since the project is healthy, the failure is treated as transient/environmental. Guidance is to retry deployment; if it persists after a second attempt, escalate to Bolt support.

## Open questions & assumptions

- Assumption: the deployment error is transient/environmental, not project-side.
- Open: whether the failure recurs on retry; if so, a build-environment-side fix may be needed.
- Open: product intent, audience, brand voice, and visual/UX direction are still unestablished — confirm with the user when relevant.