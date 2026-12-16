# Pipeline Cone Mushroom

[![make.fun bounty](https://img.shields.io/badge/make.fun-boost--x--daily--20261216--2000-111111)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![Node](https://img.shields.io/badge/node-22-339933)](https://nodejs.org/)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261216-2000)
(`boost-x-daily-20261216-2000`, pot $100, top 50 paid).

Four quote posts from one public X account, each answering a different post
from @makefunai's pool, each carrying the bounty link, a @makefunai tag and
the entrant's play code, with a like on every answered post. `POSTS.json`
names the four post addresses; `main.ts` validates that list (single
account, unique status ids, never the house account) and copies it to the
output directory. Node 22, standard library only, no network.

Run locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see [LICENSE](./LICENSE).
