# news-image-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/HirokiAkihiko/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/HirokiAkihiko/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

**Sum up 3 December's world news in one image** — make.fun bounty `news-image-20261203` · $100 shared by the top 50 entries · deadline 2026-12-05T00:00:00Z.

Bounty: [news-image-20261203 on make.fun](https://make.fun/bounty/news-image-20261203)

## The image

A one-page newspaper front page, **THE WORLD TODAY — THURSDAY, 3 DECEMBER 2026**, drawn programmatically with Pillow (the shipped image is `entry.png`; `main.ts` copies it to `/output/entry.png`).

**Lead — Kim ends his China visit.** North Korea's leader leaves Tianjin by train after lunch with Xi Jinping in Beijing, closing his first state visit to China in 44 years.

**Also on the page**

- **India** — the Rajya Sabha takes up the delimitation bill a day after the Lok Sabha passed it 363-166; seats would rise from 790 to 850, a third reserved for women.
- **Ukraine** — Russian drone strikes hit central Kyiv, killing at least eight people and damaging the German embassy.
- **United States** — the Supreme Court hears a challenge to state bans on assault-style rifles, with the justices divided.
- **Syria** — Trump clears Syria to receive American military assistance.
- **Israel** — the army demolishes six settler outposts in the West Bank in a rare crackdown.
- **Germany** — Berlin plans a €6.7bn space defence package.
- **Ticker** — Nvidia's chief faces US lawmakers over AI chips reaching China; the yen slides past 160 to the dollar.

Sources: Reuters, KCNA, AP, BBC — reports of 3 December 2026. Eight stories, five regions, one page.

## Run

```
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Writes `out/entry.png` (1024x1024 PNG, under 1 MiB), byte-identical on every run.
