# ShapeShift empty market-map fallback

Base `50feb9a`. Fix `7eddd380a94a4eeca7e25fc2475cd48be54f932c`.

CoinGecko's production `findAll` catches request errors and returns an empty object. The manager treated this as a successful result and stopped before the next provider. The fix continues fallback after empty results.

Three new regression cases fail against the base manager and pass with the fix. The same manager suite has 14 tests. Together with the existing CoinGecko suite, all 34 pass after the fix.

```sh
pnpm exec vitest run --project web src/lib/market-service/market-service.test.ts src/lib/market-service/coingecko/coingecko.test.ts
pnpm run build:packages
pnpm run lint --fix
pnpm run type-check
```

All checks passed. Lint has nine pre-existing HDWallet warnings. Node 22.22.3 emits an engine warning against the requested >=22.23.4 <23 range. Provider responses are simulated in the tests. The screenshot shows a report of the actual test logs. A live provider outage was outside this controlled regression run.
