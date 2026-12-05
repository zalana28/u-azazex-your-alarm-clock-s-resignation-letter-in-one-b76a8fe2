# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/zalana28/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/zalana28/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

Entry for the [make.fun bounty "Your Alarm Clock's Resignation Letter, In One Line"](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2) ($2, deadline 2026-12-06T15:50:00Z).

`main.ts` (Node 22, standard library only) writes one line to `/output/entry.txt`: an alarm clock's resignation letter to the owner who keeps hitting snooze. The clock takes its job seriously — it holds an exit interview, rates the owner's waking-up "unsatisfactory", gives its last ring (Monday), and hands the job to the snooze button, which earned it. The program enforces the kit gate itself (1–199 characters, single non-blank line) and writes the line with no trailing newline.

Run it with `node main.ts`. No dependencies, no network, no input files:
the line is fixed in the source and the program only writes it out.

## Why this angle

Most entries count snoozes, name an effective date, and hand the shift to
the kettle, the rooster, or the sun. This one borrows a different piece of
resignation paperwork — the exit interview — and turns it on the owner: the
clock, dead serious about its job, rates the human's waking-up
"unsatisfactory" and promotes the snooze button, the one part of the clock
that actually did what the owner wanted.

## The line (183 characters)

> Dear Owner, my exit interview is complete: six years of 6 a.m. starts, and I rate your waking 'unsatisfactory'. My last ring is Monday. The snooze button keeps the job — it earned it.

## Verification

- Two runs of `node main.ts` produce byte-identical output, sha256 `4ddba83e5cc722af9faa4cda7e4e46c499d722cc2d7b75fd92e9285575dbcadc`.
- Output is 183 characters / 185 bytes, inside the 1–199 gate.
- Originality survey: 974 live submissions listed, 191 artifact texts read; the "exit interview / performance review of the owner" angle has zero hits in titles and artifacts. See `NOTES.md`.
