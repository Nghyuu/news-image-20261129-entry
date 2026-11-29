[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Nghyuu/news-image-20261129-entry/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard)
[![reward](https://make.fun/badge/news-image-20261129/Nghyuu/news-image-20261129-entry/reward.svg)](https://make.fun/bounty/news-image-20261129)

# THE WORLD TODAY — Sunday, 29 November 2026

A 1024×1024 PNG newspaper front page summing up the world news of
Sunday, 29 November 2026, drawn from live reporting of the day. Seven
stories, each with its own drawn pictogram, headline and one-line summary:

1. **Spain votes in a snap general election** — 38.6 million voters choose
   all 350 seats; the centre-right PP leads the polls, no majority expected.
2. **Netanyahu offers rival Eisenkot first turn as PM** — unity-government
   talks; their teams meet today.
3. **Missile aimed at Riyadh intercepted** — Saudi defences stop a Houthi
   cruise missile; the Houthis claim airport and energy strikes.
4. **Quake rattles Los Angeles** — magnitude 5.0 off Manhattan Beach, the
   biggest there since 2014; no major damage.
5. **School blast kills 10 in Kunar** — a blast beside a school in Asadabad,
   Afghanistan, kills 10 and wounds 110, most of them children.
6. **Spain reach the Davis Cup final** — 2-0 over Great Britain in Bologna.
7. **100th Macy's Parade steps off** — after its first-ever storm
   postponement, the 100th parade marched on Saturday.

Plus an "Also today" strip: OPEC+ ministers meet as Hormuz stays shut;
world chess: Gukesh and Sindarov level at 2-2; US disables a ship in the
Gulf of Oman blockade row.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` beside it to
`$MAKEFUN_OUTPUT_DIR/entry.png` (or `/output` when unset). The image was
drawn by a small Node script in the build session using only `node:zlib`
and a hand-defined 5×7 bitmap font — no external fonts, images or libraries.
