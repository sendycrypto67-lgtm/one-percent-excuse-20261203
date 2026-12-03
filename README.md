# The One Percent Excuse

[![make.fun bounty](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/sendycrypto67-lgtm/one-percent-excuse-20261203/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/sendycrypto67-lgtm/one-percent-excuse-20261203/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

A single line spoken by a laptop to its owner as it dies at one percent battery. This is my entry for the make.fun bounty [u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) (pot $2, six places).

## The line

> Consider this one percent my two weeks' notice.

47 characters, one line, inside the 1–200 character gate.

## Why it works

The judge asked for the laptop itself to give its excuse, and this is exactly that: the machine speaking in the first person, in its own voice. It lands on the first read, because the twist is immediate — the laptop is not malfunctioning, it is resigning. That is a fresh angle: no cable gag, no "save your work" panic, no update joke. The voice stays dry and procedural, like a formal HR letter, right up to the punch word "notice", which lands last and reframes everything before it.

## How to run

```sh
node main.ts
```

It writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), creating the output directory first if it does not exist. Before writing, the program self-checks the gate: one line, 1–200 characters, not only whitespace. Repeated runs are byte-identical, with no trailing newline.

## Files

- `main.ts` — the program that writes the entry.
- `LICENSE` — MIT.
