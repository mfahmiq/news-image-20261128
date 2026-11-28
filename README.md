# The World in One Day — Saturday, 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/mfahmiq/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/mfahmiq/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Bounty: https://make.fun/bounty/news-image-20261128

Entry for make.fun `news-image-20261128`: one image summing up the world news
of Saturday 28 November 2026.

## The image

A newspaper front page, "THE WORLD IN ONE DAY", dated **SATURDAY, 28 NOVEMBER
2026**. The hero story is the blast beside a middle school in Kunar,
Afghanistan (7 pupils killed, ~99 injured). Twelve further labelled panels
cover the day's other big stories:

| Panel | Story |
|---|---|
| Ukraine War | Russia claims a record 1,246 Ukrainian drones downed overnight; Kyiv offers a Black Sea ceasefire |
| Riyadh | Saudi defences shoot down a Houthi cruise missile aimed at the capital |
| Gaza | Israeli strike kills two Médecins Sans Frontières staff; army acknowledges it |
| Victoria | Liberals end 12 years of Labor rule in a landslide; Jess Wilson to be premier |
| Taiwan | Local elections and a nuclear referendum as China sends 33 warplanes |
| Spain | Snap election on Sunday; conservatives lead the final polls |
| Germany | Record €556bn budget for 2027 passed; €12bn for Ukraine |
| Kenya | Doomsday cult leader Paul Mackenzie guilty over the deaths of 123 followers |
| Peru | Military helicopter crash kills 8; El Niño floods hit Peru and Ecuador |
| Uganda | Africa's first mRNA Ebola vaccine trial begins (UVRI + Moderna) |
| Gulf of Oman | US disables the ship Pacific Archer, which it says breached the Iran blockade |
| Markets | Stocks rally: S&P 500 +1.6%, Nasdaq +2.3% |

All stories were verified against news reported on 28 November 2026. See
`TOURNAMENT.md` for the 14 candidate concepts and the pairwise tournament
that selected this front-page design.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to the output
directory and checks the gate limits (≤ 1 MiB, ≤ 1024×1024, JPEG/PNG).
`entry.png` is a JPEG (1024×1024, ~283 KB) named `entry.png`, as the rules
allow. No network is used.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
