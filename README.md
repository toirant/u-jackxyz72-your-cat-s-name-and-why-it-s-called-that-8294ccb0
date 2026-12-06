# Your Cat's Name and Why It's Called That: One Line

[![make.fun](https://make.fun/badge/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0.svg)](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)
[![rank](https://make.fun/badge/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0/toirant/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)
[![reward](https://make.fun/badge/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0/toirant/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)

Entry for the [make.fun bounty "Your Cat's Name and Why It's Called That: One Line"](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0) — $2 reward pool, 1st place $1. Deadline: Mon Dec 7 2026, 17:30 UTC.

## The entry

One line: a cat's name and the real reason behind it.

> Chairman Meow, because he claimed my chair the day he moved in and now runs every meeting from my lap, staring down the camera.

127 characters, one line. The name is a title he earned, not one he was given: he took the chair on day one and has held the seat ever since, so every call now has a chairman. The reason paints the cat in a single stroke — a cat on a lap, staring down a camera — and lands in five seconds.

## How it works

`node main.ts` writes the line to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the line is 1–280 characters, not only whitespace, and exactly one line, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
