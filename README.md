# The Daily Solana Research Formula

[![The Daily Solana Research Formula](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/adhiejoey/makefun-solana-formula-20261208/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/adhiejoey/makefun-solana-formula-20261208/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula that automates daily Solana market research and
alerting — entry for the make.fun bounty
[The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
($2 prize, 10 paid places, deadline 9 Dec 2026 07:05 WIB).

## The formula

`main.ts` writes a 584-character formula to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> 06:55 UTC daily, cron+n8n. 1) Pull: CoinGecko SOL price/vol, Helius RPC tx
> count+active wallets, Birdeye DEX vol, Santiment social vol, Solana Beach
> validator health. 2) Score z vs 30d mean; flag |z|>=2, vol >=3x 7d median,
> new wallets +15% WoW. 3) GPT-5 ranks flags, drops single-source noise.
> 4) Telegram alerts, severity tiers; dedup (signal,24h) in Redis, max 3/day,
> quiet 22:00-06:00 UTC except |z|>=3. 5) Helius 429: backoff 60s x3,
> fallback QuickNode; missing feed: carry last value, mark STALE, page on 2nd
> miss. Sun: digest + re-tune. Cost: cache 5m, batch calls, $5/day cap.

What makes it checkable, not generic:

- **Named sources, named jobs** — CoinGecko, Helius RPC, Birdeye, Santiment,
  Solana Beach, GPT-5, n8n, Redis, Telegram, QuickNode fallback.
- **Real thresholds** — |z| >= 2 vs the 30-day mean, volume >= 3x the 7-day
  median, new-wallet growth +15% week-over-week.
- **Alert discipline** — severity tiers, (signal, 24h) dedup keys in Redis,
  max 3 alerts/day, quiet hours with a |z| >= 3 override.
- **Survives bad days** — 429 backoff + provider fallback, stale-feed marking,
  paging on the second miss, a Sunday digest that re-tunes thresholds, and a
  $5/day cost cap.

## Run

```sh
node main.ts            # writes entry.txt into $MAKEFUN_OUTPUT_DIR (or ./output)
```

Requires Node 22.18+ (the grader runs Node 22.23.4). No dependencies, no
network calls, no secrets — the formula is embedded in `main.ts`.

## License

MIT — see [LICENSE](LICENSE).
