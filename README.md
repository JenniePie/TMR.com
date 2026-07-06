# The Modern Ritualist

Editorial site and guides for The Modern Ritualist, built on TanStack Start with Lovable Cloud.

## Internal tools

The `/internal/phrase-scan` route is gated by a developer access token (`INTERNAL_ACCESS_TOKEN`). Use it to audit customer-facing copy for disallowed phrases (e.g. "Ritual Technology", "smudging") by route.

If you don't have the token, or the page rejects yours, see [docs/internal-access-token.md](./docs/internal-access-token.md) for how to find, create, rotate, and store it.

## Scripts

- `npm run check` — typecheck, lint, format check
- `npm run scan:phrases` — scan customer-facing copy for disallowed phrases
- `npm run scan:phrases:suggest-allow` — turn a failed scan report into suggested `.phrase-scan-allow.json` entries
