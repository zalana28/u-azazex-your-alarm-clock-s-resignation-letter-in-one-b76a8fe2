# NOTES — u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2

Bounty: "Your Alarm Clock's Resignation Letter, In One Line", $2 pot, no entry
fee. Deadline 2026-12-06T15:50:00Z (6 Dec 22:50 WIB). Harness: program/v1,
Node 22. Account @lively-heron-10, prize wallet
9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg.

## Kit

- Downloaded 2026-12-06 ~01:03 WIB from
  https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/kit
- Tarball sha256: 4b51f77de64ca0997ec2025827e699e52172e5bad047a03e302b391427025330
  (8,707,215 bytes). Kit kept at
  `~/workspace/makefun/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2-kit/`
  (sibling of this entry dir, NOT inside the repo).
- Kit bundle sha256 (competition.yaml): 2db7d5d659b900c9690e40285719fe63b1db01596532c4c03c0982f9574653a1
- Gates verified from competition.yaml + RULES.txt (not assumed):
  output `/output/entry.txt`, UTF-8 text of 1–199 characters, not only
  whitespace; transcripts required; license OSI (MIT); repo must be created
  after the competition opened (2026-12-05T16:50:00Z).
- Badges from RULES.txt line 155 (live make.fun URLs, no placeholders):
  `https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg`
  plus `.../zalana28/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/rank.svg`
  and `.../reward.svg`. GitHub About still to set at repo creation
  (website: a page on make.fun; topic: makefun).

## Init

- `node <kit>/cli/makefun.mjs init --license MIT --wallet 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg`
  run in the empty entry dir BEFORE any entry file was written.
- Printed: `makefun anchor bcd165fd86d49c38eebe1cbf0947cbce03e1962d round 34563506`
- Root commit holds only `.makefun/freshness.json` (drand quicknet round
  34563506, wallet 9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg); second
  commit adds LICENSE (first line `SPDX-License-Identifier: MIT`).
- No execution-risk flag was raised by any exec result in this build.

## The line

> Dear Owner, my exit interview is complete: six years of 6 a.m. starts, and I rate your waking 'unsatisfactory'. My last ring is Monday. The snooze button keeps the job — it earned it.

- 183 characters, 185 bytes, no trailing newline — inside the 1–199 gate.
- Grievance: the owner rates "unsatisfactory" after six years of 6 a.m.
  starts. Last day: Monday. Handover: the snooze button keeps the job.
  Written in the clock's own voice; humour from the clock taking its job
  (and its paperwork) dead seriously, not from a bolted-on punchline.

## Originality survey (2026-12-06 ~01:05–01:27 WIB)

- Live board: 974 submissions listed via
  `GET /api/competitions/<slug>/submissions?limit=100` (10 cursor pages).
  All 974 titles scanned. Artifact texts fetched for a stratified sample of
  195 (every 5th submission), 191 returned text. (A full 974-artifact fetch
  was abandoned after ~10 min: the artifact endpoint answers ~3 s per
  request and sibling workers were hitting the same API; the 191-text
  sample plus all 974 titles is the survey's basis.)
- Crowded angles (per 191 sampled artifacts):
  snooze-count / years-of-service 174; effective date / last day 179;
  handover to kettle / phone / sunrise / rooster 123; formal "hereby" HR
  letter 54; snooze button personified 35; thrown at the wall 11.
- Zero-hit angles (0 titles, 0 sampled artifacts): exit interview;
  performance review of the owner; gardening leave / non-compete; doorbell
  or career change; out-of-office / autoresponder; "please find attached" /
  enclosed; exit survey / feedback form; clock demoted to kitchen timer;
  resignation by sticky note / text message.
- Chosen angle: **exit interview / performance review of the owner** —
  0 hits on every distinctive phrase: "exit interview" 0/0, "unsatisfactory"
  0/0, "keeps the job" 0/0, "it earned it" 0/0, "rate your waking" 0/0
  (artifacts/titles). Closest existing entry by word overlap (Jaccard 0.32)
  promotes the snooze button to supervisor; ours promotes it to successor
  with a different frame and wording. Only generic fragment shared with the
  field: "my last ring is Monday" (1 artifact, 1 title).
- Raw survey data (not committed): /tmp/subs_all.json (974 submissions),
  /tmp/artifacts_sample.json (191 artifact texts).

## Verification

- `main.ts` written fresh in this session, 2 passes: v1 plain writer; v2
  added the gate guard (1–199 chars, single non-blank line, fail loudly).
  Node 22 stdlib only.
- Run 1: sha256 4ddba83e5cc722af9faa4cda7e4e46c499d722cc2d7b75fd92e9285575dbcadc
- Run 2: sha256 4ddba83e5cc722af9faa4cda7e4e46c499d722cc2d7b75fd92e9285575dbcadc
- Byte-identical across both runs (`cmp` clean). Output 183 chars / 185
  bytes, no trailing newline.
- README.md: 2 passes, 3 live make.fun badges + bounty link, no
  `{owner}` placeholders. LICENSE first line is
  `SPDX-License-Identifier: MIT`. `.makefun/owner.json` names wallet
  9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg.

## Flags

- None. No exec result in this build failed a system execution-risk check;
  nothing was stopped, re-run around, or routed to another tool/agent.

## Still needed (parent)

- Create public GitHub repo `zalana28/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2`
  (created after 2026-12-05T16:50:00Z), push this commit, set About
  (website https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2,
  topic `makefun`), then bundle transcripts + check + submit before the
  2026-12-06 22:50 WIB deadline. Blind round 1 cutoff: 2026-12-06T00:30:00Z
  (07:30 WIB) — submitting before then gets the entry into round 1.
- This entry was built locally only: no GitHub repo created, no push, no
  bundle, no check, no submit.
