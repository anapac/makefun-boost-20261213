# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/anapac/makefun-boost-20261213/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/anapac/makefun-boost-20261213/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)

Bounty page: https://make.fun/bounty/boost-x-daily-20261212-2000

## What it does

- It lists the X posts in POSTS.json, runs main.ts to copy that list into the output directory, and relies on the house counts in posts.counts.json for the score.

## Posts

- https://x.com/leo_thoomaz/status/2131947834169807234


## Main commands

- node --experimental-strip-types cli/makefun.mjs bundle --repo <your repository> --out transcripts.tar.gz
- node --experimental-strip-types cli/makefun.mjs check --kit . --repo <your repository> --transcripts transcripts.tar.gz
- node --experimental-strip-types cli/makefun.mjs submit --competition boost-x-daily-20261212-2000 --repo-url <repo-url> --commit <commit-sha> --title <entry title> --bundle transcripts.tar.gz --keypair <keypair-file>

## Repo

- Public GitHub repository URL: https://github.com/anapac/makefun-boost-20261213
- Commit SHA: see the submitted commit on GitHub

## Competition

- Bounty: Boost make.fun's newest posts on X (boost-x-daily-20261212-2000)
- Entry: one repo, up to 4 X posts in POSTS.json
