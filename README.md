# Men's Competitive Parallel Parking

[![make.fun](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da.svg)](https://make.fun/competitions/u-motasimfuad-rejected-olympic-sports-9d83e7da)
[![rank](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/0xrifai/makefun-rejected-olympic-20261126/rank.svg)](https://make.fun/competitions/u-motasimfuad-rejected-olympic-sports-9d83e7da)
[![reward](https://make.fun/badge/u-motasimfuad-rejected-olympic-sports-9d83e7da/0xrifai/makefun-rejected-olympic-20261126/reward.svg)](https://make.fun/competitions/u-motasimfuad-rejected-olympic-sports-9d83e7da)

Entry for [Rejected Olympic Sports](https://make.fun/competitions/u-motasimfuad-rejected-olympic-sports-9d83e7da) on make.fun: a program that writes one funny single-line sport the Olympics rejected (200 characters or fewer) to `/output/entry.txt`.

## The line

> Men's Competitive Parallel Parking: three attempts, one space, no mirrors — judged on angle, audacity, and how many cones survive.

## Run

```sh
node main.ts
```

It writes the line to `/output/entry.txt` — no trailing newline.

## How it works

`main.ts` holds a single line, checks it is within the 1–200 character gate and not blank, then writes it to the absolute path `/output/entry.txt`, creating `/output` first if needed. The joke is a real broadcast-shaped event with one absurd twist: parallel parking, a skill every driver dreads, turned into an Olympic discipline where the mirrors — the one thing that makes it possible — are banned, and the scoreboard is measured in surviving cones. No second sentence, no setup that needs explaining: the event name does the setup, the judging criteria land the punchline.

## Why this line

Every driver knows the dread of a tight parallel park, and every viewer knows the Olympic formula: an event name, a format, and a scoring system. The line keeps the formula intact and only removes the mirrors, so the absurdity lives inside a sport a commentator could genuinely have to announce with a straight face — "and the cones, ladies and gentlemen, are not looking good for Norway."
