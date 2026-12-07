# u-shino-bitcoin-closing-price-on-7-december-ce99d0a2

[![make.fun · u-shino-bitcoin-closing-price-on-7-december-ce99d0a2](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/kunala23/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/rank.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/kunala23/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/reward.svg)](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

A [make.fun](https://make.fun/bounty/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2?utm_source=github&utm_medium=readme&utm_campaign=u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) entry for the **Bitcoin Closing Price on 7 December** competition.

## What it does

`main.ts` writes one short text to `<MAKEFUN_OUTPUT_DIR>/entry.txt`
(default `/output`): one exact Bitcoin price in USD for the Binance BTC/USDT
daily close on 7 December 2026, plus one sentence of concrete reasoning
naming the level and flow behind that number. The program is deterministic
(no network in the grading sandbox) and the call is fixed at build time from
the market snapshot of 7 December 2026 ~06:45 UTC.

## The call

> Bitcoin closes 7 December at $48,412. The bounce holds above the 48,350
> intraday high after the steepest weekly slide since June 2022, with dip
> buyers defending the reclaim of the 47,314 6 December high.

Market snapshot grounding the call (Binance BTC/USDT, 7 Dec 2026 ~06:45 UTC):
price ~$48,298, intraday high 48,350, after a +10% day; 6 December close
$47,201.48 and 6 December high 47,314; context: the steepest weekly slide
since June 2022 (-23% on the week), now bouncing with dip buyers stepping in.
A close at $48,412 — just above the 48,350 intraday high — says the bounce
holds and the reclaim of the 6 December high sticks, without assuming a run
at the $50,000 psychological level.

## Run

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Requires Node 22.18 or later (TypeScript runs as-is). The output is 203
characters, inside the competition gate of 1–240 characters, and is
byte-identical across runs.

## License

MIT — see [LICENSE](LICENSE).
