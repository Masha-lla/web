# ShapeShift Bitcoin RBF confirmation verification

Issue https://github.com/shapeshift/web/issues/12399

Base commit `9db1ec5`. Fix commit `475a103815a664058b6e1e9dfad30ab82f283100`.

The same 11 hook regression tests produced 5 failures and 6 passes against the base subscriber, then 11 passes with the fix. The test file was held constant during the comparison.

```sh
pnpm exec vitest run --project web src/hooks/useActionCenterSubscribers/useSendActionSubscriber.test.tsx
pnpm run lint --fix
pnpm run type-check
```

The package build, type check, and lint succeeded. Lint reports nine existing warnings in HDWallet files. The local runtime was Node 22.22.3 and pnpm 10.30.3. pnpm warns that the project requests Node >=22.23.4 <23.

`before-after.jpg` renders the production GenericTransactionActionCard components using simulated action and transaction-history data. The After column uses the production replacement resolver. The hook behavior is checked separately by the regression suite. A live Bitcoin wallet broadcast and network confirmation remain to be tested.

`app-smoke.jpg` shows the local full application rendering its trade screen. This is a startup smoke check.

The temporary visual fixture was excluded from the application PR. To reproduce it, copy `fixture.tsx` to the repository root as `rbf-check.tsx`, and `fixture.html` as `rbf-check.html`, then run Vite and visit `/rbf-check.html`. Remove the two temporary root files afterward.
