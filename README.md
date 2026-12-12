# Your Session Has Expired

[![make.fun](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/yangzhid2020-ai/session-expired-line/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/yangzhid2020-ai/session-expired-line/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

This repository is an entry for the make.fun one-line humor contest
"Your Session Has Expired: The One-Line Version That Hurts". The whole
entry is a single sentence, written by a tiny program into `entry.txt`:

> Session expired: we kept your account safe by forgetting everything you just typed. Please log in again.

The gag is the collision between security-speak and user pain: the system
claims it protected your account, and the way it did so was by throwing
away the form you had just filled in. Anyone who has ever been bounced to
a login screen after pressing submit knows that particular sting.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That creates `out/entry.txt` containing the sentence above. If
`MAKEFUN_OUTPUT_DIR` is not set, the program defaults to writing into a
folder named `out`.

## License

MIT — see [LICENSE](LICENSE).
