# Widget token and chain search whitespace regression

Fix commit `90a29da26d8daefddb6cc3ddb91a2b0ac0caea7c`.

The same nine component tests yield five failures and four passes against the base component. The full widget suite passes 328 tests after trimming surrounding whitespace for token filtering, scoring and chain filtering.

```sh
pnpm exec vitest run --project swap-widget
pnpm run lint --fix
pnpm run type-check
```

The package build, lint and root TypeScript checks passed. Lint has nine existing HDWallet warnings. Node 22.22.3 emits the project's >=22.23.4 <23 engine warning.

The browser screenshots show the production TokenSelectModal with the same `  ETH  ` input before and after. The local fixture supplies two simulated assets and stubs wallet/data hooks. It uses the real virtualized list in the browser. The component tests simulate the list renderer to exercise filtering without viewport layout.

To reproduce the browser fixture, copy search-check.html, search-check.tsx and search-check.vite.mts into packages/swap-widget, then run `pnpm exec vite --config search-check.vite.mts` there and visit `/search-check.html`. The temporary fixture files are excluded from the application PR.
