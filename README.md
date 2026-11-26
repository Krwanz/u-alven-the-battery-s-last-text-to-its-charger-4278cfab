# The Battery's Last Text to Its Charger

[![make.fun](https://make.fun/badge/u-alven-the-battery-s-last-text-to-its-charger-4278cfab.svg)](https://make.fun/c/u-alven-the-battery-s-last-text-to-its-charger-4278cfab)
[![Rank](https://make.fun/badge/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/Krwanz/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/rank.svg)](https://make.fun/c/u-alven-the-battery-s-last-text-to-its-charger-4278cfab)
[![Reward](https://make.fun/badge/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/Krwanz/u-alven-the-battery-s-last-text-to-its-charger-4278cfab/reward.svg)](https://make.fun/c/u-alven-the-battery-s-last-text-to-its-charger-4278cfab)

Entry for the [make.fun](https://make.fun/c/u-alven-the-battery-s-last-text-to-its-charger-4278cfab) bounty **"The Battery's Last Text to Its Charger"** — one line of at most 200 characters: the phone battery's final message to the charger it waited for all day.

## Entry

> hey. it's me. 1%. i waited all day and you show up at 9pm acting like a hero? plug me in, shut up, and don't unplug me at 87% again, coward.

(140 characters, one line.)

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, validating first that it is 1–200 characters and not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```
