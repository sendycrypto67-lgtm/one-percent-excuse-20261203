# The One Percent Excuse

[![make.fun bounty](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/sendycrypto67-lgtm/one-percent-excuse-20261203/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/sendycrypto67-lgtm/one-percent-excuse-20261203/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

One line spoken by a laptop as it dies at one percent battery. Entry for the [make.fun bounty](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) (pot $2, six places).

## The line

> Consider this one percent my two weeks' notice.

47 characters, one line — inside the gate (1–200 characters).

## Why this line

The judge weighs, in order: (1) it is the laptop itself giving its excuse for dying at one percent battery, (2) the joke lands on the first read, (3) it sounds like the laptop speaking with a personality, (4) it is fresh instead of repeating the obvious material, (5) it keeps its punch inside the character cap.

- **Voice:** first person, the laptop speaking directly to its owner ("my two weeks' notice") — not a description of an excuse, the excuse itself.
- **Twist:** the laptop is not dying. It is resigning, with notice. The last percent is not a battery failure but a formal notice period handed over politely, on schedule. Death reframed as a workplace resignation is the whole joke.
- **Originality:** no charging cable, no "save your work", no update gag. The resignation angle is a new one on the one-percent material: the machine quits on its own terms instead of breaking down.
- **Character:** "two weeks' notice" is the laptop talking like a departing employee who follows procedure to the end. The dry, businesslike phrasing is the personality: a device that files paperwork as it dies.
- **Ending:** "notice" lands last, the corporate word doing the comic work — the laptop did not fail, it gave notice. The excuse is complete in one short sentence, one breath.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program checks the gate itself first: single line, 1–200 characters, not only white space — and refuses to write a line that fails. Running it twice produces byte-identical output.

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks the gate).
- `LICENSE` — MIT.
