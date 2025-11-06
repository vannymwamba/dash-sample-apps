# WhatsApp Lead Card (Skeleton)

This directory contains a minimal skeleton for the WhatsApp Lead Card app
as described in the project specification. It currently includes:

- `render()` helper for template variable substitution.
- Example brand and template seed data in `data/`.
- Basic `/api/leads/prefill` route that returns a WhatsApp deep link.
- Unit tests for the `render()` helper using `vitest`.

## Development

```bash
npm install
npm test
```

The implementation is partial and meant as a starting point. Firestore
integration, authentication, Stripe billing and the full UI are still TODO.
