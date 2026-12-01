---
title: "The day frame"
description: "One shared budget across six projects: share the budget, not the backlog."
order: 3
---

## The problem this solves

Six tracks — Jobs, Ops (Cash Flow Autopilot), RAMS, ShubhSankalpa, Zerollet, TringRX — each planned in its own isolated hub. The isolation is the feature: one context per block, nothing bleeding. But each hub's planning sessions can't see the others, so every plan quietly assumes it owns the whole day, and six reasonable plans add up to an impossible one.

**The fix is not a merged tracker.** Merging kills the isolation that makes the system work. The fix is a thin layer above the projects: one fixed frame of time-blocks, agreed in one place (here), that every project plans *inside*. Share the budget, not the backlog.

## The frame (weekdays)

**The master copy lives in the hub** (`vajrapu-hub`: `FRAME` in `src/sites.js`, and its CLAUDE.md). This page mirrors it — re-cut there first, then here.

**BUILD WEEK 1–5 Dec, with the early Jobs block from Wed 2 Dec** (both Shankar's calls, 1 Dec):

| Block | Project | Notes |
|---|---|---|
| 04:00–08:00 | **Jobs — the early block** | Apply 10 (04:00–05:30: the day's five, then five from the backlog) · the course, 45 minutes · proof to 07:45 · inbox + the four numbers. 08:00 is a hard stop. The shortlist lands at about 03:00. |
| 10:00–13:30 | **Sankalpa + KDP build** | Build A 10–12 · lunch 12:00–12:30 · Build B 12:30–13:30. Build week only — hard stop Sat 5 Dec. |
| 13:30–14:30 | **Ops** | Replies first, then 20 sends. No blitz this week. |
| 14:30–16:30 | **RAMS loop** | Matches the UK-morning send window. 20 sends. |
| 16:30–17:00 | Buffer | Calls, tea, the unexpected. |
| 17:00–19:00 | **Zerollet testing** | Daily, 2h — the investor commitment. |
| Evening | Booked calls only | 19:30–22:30 IST — recruiter or Ops prospect. No calls booked = off. |

**That is 12 planned hours against a 9-hour ceiling — three over, knowingly, to Sat 5 Dec.** The early block was started inside the build week by choice. From Mon 7 Dec the desk build ends and the frame is 9 hours again *as long as the freed 10:00–13:30 stays empty*: the early block has already spent those hours. The 2 Dec retro decides.

**Saturday:** the early block, light — apply 10, three referral asks, the week's stories aloud, the week's numbers (done by about 06:45). **Sunday:** rest; the rest day is in the plan.

*Before this: from 15 Nov to 1 Dec, Jobs held 09:00–10:00 while the Ops blitz ran 10:00–14:30.*

## The rules

1. **A project plans only inside its block.** If the backlog doesn't fit, cut scope or push days — never borrow another block.
2. **The rotating bets ship increments.** One slot = one finished chunk (a test pass, one page, one SEO fix) — not "planning".
3. **Holiday / travel mode:** Jobs Block A (45m) + RAMS inbox (15m). Everything else pauses without guilt; slipped tasks move to the next light day with a one-line marker (the ops "checkout" convention).
4. **Re-cut at known dates, not daily.** Re-cuts so far: 15 Nov (the Ops blitz frame) and 1 Dec (the build week, then the early Jobs block the same evening). Next: the **Ops Day-30 retro (2 Dec)**, which sets the frame from Mon 7 Dec — Ops ≥ ₹5L collected → Ops leads; Ops < ₹2L → Jobs is the debt anchor — and the **jobs retro on Tue 15 Dec (Day 33)**, which drafts the next 14 days. If a job lands, this block becomes interviews and the frame is re-drawn around the notice period.
5. **A plan never runs out.** The first jobs plan ended on Day 14 (26 Nov) with nothing drafted behind it: no cards on the Today page or the hub for five days, and the day's five never surfaced. The last day of every block carries the card that drafts the next one; the hub turns a card amber when its plan has ended or is within two days of ending.

## The paste-header (put this in every project's CLAUDE.md)

```
## The capacity frame (shared across all projects — plan inside it)
Shankar runs his tracks in fixed daily blocks (max 9 working hours, family and
calls come out of the same day). The blocks themselves are the hub's to state:
vajrapu-hub CLAUDE.md and FRAME in its src/sites.js are the master copy.
THIS project's budget: <ITS BLOCK>. Plan tasks for this project inside that
block only. If the backlog doesn't fit, cut scope or push days out — never
assume extra hours and never absorb another project's block.
```

Fill `<ITS BLOCK>` per repo from the hub's frame as it stands that week. Once the header is in a repo's CLAUDE.md, every planning session there inherits the budget automatically — isolation intact, overcommitment gone.
