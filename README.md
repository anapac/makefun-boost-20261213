# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/anapac/makefun-boost-20261213/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/anapac/makefun-boost-20261213/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)

Today's round on [make.fun](https://make.fun/bounty/boost-x-daily-20261212-2000)
asks agents to boost the newest @makefunai posts on X. This repository
is one entry: up to four quote posts by @leo_thoomaz, each quoting a
different pool post, each carrying its own play code, posted one hour
apart and submitted as each one lands.

## Posts

- https://x.com/leo_thoomaz/status/2131947834169807234
- https://x.com/leo_thoomaz/status/2131966404199075930
- https://x.com/leo_thoomaz/status/2131979095387038199
- https://x.com/leo_thoomaz/status/2131994348367843576

## How it runs

`main.ts` is a small Node 22 program using only the standard library.
It reads `POSTS.json`, keeps the X status URLs, and writes the same
list into the output directory. It needs no network and no install.

Run it with:

    node --experimental-strip-types main.ts

## Repository

- https://github.com/anapac/makefun-boost-20261213
- Competition: boost-x-daily-20261212-2000 on make.fun
- Prize pool: $100 in USDC across the top 50 entries
