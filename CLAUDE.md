# Vajrapu Jobs — context for Claude sessions

This repo is the hub for Girija Shankar Vajrapu's remote-job sprint: landing a remote
Forward Deployed Engineer / AI Architect role (enterprise finance + SAP + GenAI positioning).
The live site is a Cloudflare Worker behind Cloudflare Access; tasks and notes live in this repo,
application records and task ticks live in D1. Same architecture as the RAMS and Ops hubs,
independent of both.

**The GitHub repo is PUBLIC; the site is not.** Nothing sensitive goes into this repo — no
recruiter or referrer names, no inbound threads, no other people's CVs, no interview outcomes
beyond what a marker needs. Those live in the Applications CRM (D1, behind Access).

## The commitments (source of truth: `TARGETS` in `src/site.config.ts`)

- **10 applications every working day** from Wed 2 Dec (the early block): the day's five from
  the shortlist, fired at about 03:00 IST, plus five from the backlog until it clears (about
  Sat 12 Dec), then five sourced live. P3 long shots capped at 2/day. (15 Nov → 1 Dec it was
  the shortlist's 5.)
- **First interview by 27 Nov 2026** — hit on 25 Nov.
- **Remote offer signed by 16 Jan 2027** — signed, not verbal.

Restarted 12 Nov 2026 (week 1 slipped to a Remotion detour): 12 Nov = Day 0, Day 1 = Fri 13 Nov.
The old d-prefixed task IDs are retired; the live plan uses r-prefixed IDs. The plan runs to
**Day 33 = Tue 15 Dec**; that day's retro (`r33-x1`) drafts the next 14 days.

If these look stale, trust `src/site.config.ts` over this file.

## The plan never runs out (learned 1 Dec)

The first 14 days ended on 26 Nov with nothing drafted behind them. `tasks.config.ts` merges
the day's five only into a plan day that exists, so for five days nothing showed on the Today
page or the hub, and 51 shortlisted roles had piled up unapplied by the time it was noticed.
Three guards now: the last day of every block carries the card that drafts the next one;
`SITE.planDays` must equal the plan's last day (`tests/plan.test.mjs`); and the hub turns the
Jobs card amber when the plan has ended or is within two days of ending. **A session that finds
the plan within three days of its end drafts the next block before doing anything else.**

## The capacity frame (shared across all projects — plan inside it)

BUILD-WEEK FRAME with the EARLY BLOCK from Wed 2 Dec (Shankar's calls, 1 Dec — master copy:
vajrapu-hub `src/sites.js` and its CLAUDE.md):
**Jobs 04:00–08:00 · Sankalpa + KDP build 10:00–13:30 (to Sat 5 Dec) · Ops 13:30–14:30 ·
RAMS 14:30–16:30 · Zerollet testing 17:00–19:00** · evenings only for booked calls — recruiter
or Ops prospect (19:30–22:30 IST kept free for US/EU time zones). Max 9 working hours; **this
frame is 12 — three over, knowingly — to Sat 5 Dec.** From Mon 7 Dec it is 9 again as long as
the freed 10:00–13:30 stays empty; the 2 Dec Ops retro decides.

THIS project's budget: **04:00–08:00 on weekdays (apply 10 · the course, 45m · proof · inbox +
numbers), the light version on Saturdays (to about 06:45), rest on Sundays.** It replaced the
09:00–10:00 hour on 2 Dec.
Plan tasks for this project inside that block only. If the backlog doesn't fit, cut scope or push
days out — never assume extra hours and never absorb another project's block. The full frame and
its rules: `src/content/notes/plan/day-frame.md`. The same header belongs in every other project
repo's CLAUDE.md with its own block filled in.

## Before any replan — HQ first (guardrail)

Plans and goals are owned one level up. Before changing any plan in this repo — including in a
session started directly here — read the hub's CLAUDE.md (`vajrapushankar-qrush/vajrapu-hub`,
hub.vajrapu.com): the capacity frame above, the checkpoints and the **sprint protocol** live
there as master copies. No hub context in the session → fetch that repo or ask for the file;
never replan blind. Cards in `tasks.config.ts` follow that protocol: one task + its first
physical action per card, the apply/send card first, ignition/marking bookends on the block,
lifetime counters only — no streaks, in UI or prose.

## Hard rules of the sprint

1. **One standard CV** (`GirijaShankar_Vajrapu_CV.pdf`, generated from
   `src/content/notes/plan/standard-cv.md`). Never tailor the document per role; tailoring lives
   in the 4-sentence application note. Do not offer to create per-role resumes.
2. **Numbers before strategy.** Never critique or revise the approach without the funnel. Get it
   from the Applications **Export CSV** (`/crm/` toolbar) — the site is behind Access, you cannot
   fetch it. Compute: applied → replies → interviews → offers, by segment (P1/P2/P3), plus
   follow-ups due.
3. **Diagnosis grid (Day-14 retro, one variable only):** replies <3% → positioning/CV wrong.
   Replies but no interviews → bucket mix wrong. Interviews but no offers → prep wrong, double the
   drills. Never change two things at once.

## Where things live

- The plan: `src/tasks.config.ts` (Days 0–33, tasks + steps; the early block from Day 20; ticks
  sync via `/api/ticks` → D1)
- The backlog: `src/backlog.config.ts` — the 51 roles shortlisted 21 Nov–1 Dec and never
  applied to, rebuilt on 1 Dec from the ledger and the git history of `shortlist.config.ts`.
  Each is pinned to a plan day: P1 first, five a day from Day 20, cleared by Sat 12 Dec; the
  P3s ride one a day as an optional card. Hand-kept — the sourcing task never writes it. Move
  a role by changing its `day`; never renumber an id. A tick there means *dealt with*
  (applied, or the posting had closed); the applied count lives in Applications.
- Playbooks & positioning: `src/content/notes/` (plan/ playbooks/ learning/ setup/)
- Message wording: `public/messages.js` · segments: `TRADES` in `src/api/_lib.js`
- KPI strip: `public/kpis.js` + `TARGETS` in `src/site.config.ts` · day frame: `FRAME` there too
- The scheduled shortlist: the "Daily remote FDE job sourcing (5+/day)" scheduled task in
  Claude; its prompt carries the candidate profile and bucket rules. It writes the day's five
  roles into `src/shortlist.config.ts` (ids `rs-YYYYMMDD-N`, posting URL + the 4-sentence note
  per role) and pushes; `tasks.config.ts` merges them into the matching plan day right after
  Block A, so they show as apply-cards on Today, the full plan and the hub. It fires at about
  03:00 IST (moved from ~09:00 on 1 Dec) so the five are there when the early block opens at
  04:00. That file is bot-owned — hand edits
  are lost on the next morning's push; curated tasks stay in `tasks.config.ts`. The note is
  the ONE place tailoring lives (hard rule #1: the CV is never tailored per role).
  `src/shortlist-history.json` is the bot's append-only memory: every shortlisted role lands
  there, applied ones get status "applied", and the bot never re-lists a url or company+role
  that appears in it — that file is why the same job doesn't come back three days running.
  The task must run from an environment that has this repo with push access; a run that
  reports "push refused / not authorized" means the task needs recreating from such a session.
- Deploy: push to `main` → Cloudflare builds (`npm run build`) and deploys (`wrangler.jsonc`)

## Field meanings (the API keeps the old column names — labels changed, columns didn't)

`town` = role title · `region` = source (LinkedIn/shortlist/…) · `trade` = segment/bucket ·
`contact_form_url` = job posting URL · `first_name/last_name/title` = recruiter or hiring manager ·
`sent_at` = applied on · `value_gbp` = offer CTC in ₹ lakh · `ltd` = 1 direct employer / 0 agency ·
statuses: `sent`=Applied, `intake`=Interviewing, `client`=Offer.

## Replan convention (the "checkout")

When a day slips (festival, travel, an Ops fire): move unfinished tasks to the next light day by
editing `src/tasks.config.ts` — tasks move between days, IDs never change. Two hard rules:
**application blocks never absorb learning debt** (learning debt goes to Saturday, never in place
of applying), and the slipped day gets a one-line marker task so the history stays honest.

## House rules for changes

- Task IDs in `tasks.config.ts` are stable; never reuse an old ID for a new task.
- Keep API field names (`trade`, `value_gbp`, `town`, …) — labels may change, columns don't.
- Run `npm test` after touching `src/api/*`, `src/worker.js`, or any of the plan files
  (`tasks.config.ts`, `backlog.config.ts`, `site.config.ts` — `tests/plan.test.mjs` is part of
  it); `npm run test:page` after touching `src/crm.html` or `public/messages.js`.
