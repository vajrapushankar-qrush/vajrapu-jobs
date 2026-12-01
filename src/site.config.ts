// The only file you should need to edit to personalise the site.

export const SITE = {
  title: 'Vajrapu Jobs',
  description: 'The remote-job sprint, run from one place: the daily loop, learning, applications.',

  // Day 1 of the 14-day sprint. Format YYYY-MM-DD. Everything on the Today and
  // Tasks pages counts from this date; change it and the whole plan shifts.
  // Restarted 12 Nov (the Remotion week): 12 Nov = Day 0 (5 applications only), 13 Nov = Day 1.
  startDate: '2026-11-13',

  // Your GitHub repo URL. When set, every note gets an "Edit this page on GitHub"
  // link (works on the phone too). Leave '' to hide.
  repoUrl: 'https://github.com/vajrapushankar-qrush/vajrapu-jobs',
  branch: 'main',

  // The last day the plan in tasks.config.ts covers (shown as "Day x of N"): Day 33 = Tue 15 Dec.
  // Keep it equal to the plan's last day — tests/plan.test.mjs checks. The first block ran out
  // on Day 14 with nothing behind it and the sprint went dark for five days.
  planDays: 33,
};

// The sprint's commitments, shown as KPIs on the Today page and read by Claude
// sessions before any strategy talk (see CLAUDE.md). Dates YYYY-MM-DD.
export const TARGETS = {
  appsPerDay: 10,          // EARLY BLOCK from 2 Dec (Shankar's call, 1 Dec): the day's five + five from the backlog; once the backlog clears (~12 Dec) the second five are sourced live. Was 5 from the 15 Nov re-cut.
  p3DailyCap: 2,           // location-restricted long shots never crowd out real ones
  firstInterviewBy: '2026-11-27', // two weeks from the restarted Day 1
  offerBy: '2027-01-16',   // a signed remote offer ends the sprint
};

// Week focus, shown on the Today page. Week 1 = the week containing startDate (Fri 13 Nov).
export const ROTATION = [
  { week: 1, focus: 'Volume + reposition', detail: '10 applications/day on the one standard CV; LinkedIn/Naukri repositioned to AI Architect / FDE' },
  { week: 2, focus: 'Proof + interviews', detail: 'Public case story + demo repo (with the Remotion video) live; referral asks; first interviews' },
  { week: 3, focus: 'Restart', detail: 'Prep window to 1 Dec; the early block (04:00–08:00) starts Wed 2 Dec — apply 10, the course, the story bank' },
  { week: 4, focus: 'Volume + the story bank', detail: '10 applications a day (the day’s five + five from the backlog); all five STAR stories and the technical answers written and said aloud' },
  { week: 5, focus: 'Backlog cleared + proof public', detail: 'The backlog done by Sat 12 Dec; the demo repo public; the mock interview; the retro on Tue 15 Dec drafts the next 14 days' },
];

// ---------------------------------------------------------------------------
// The day frame: the one shared truth across ALL projects (master copy: vajrapu-hub
// src/sites.js — re-cut there first, then here). BUILD WEEK 1–5 Dec, with the EARLY BLOCK from
// Wed 2 Dec (Shankar's call, 1 Dec): Jobs is 04:00–08:00 and no longer holds 09:00–10:00.
// That is 12 hours a day to Sat 5 Dec — three over the 9-hour cap, knowingly. From Mon 7 Dec
// the desk build drops out and the frame is 9 hours again as long as the freed 10:00–13:30
// stays empty; the 2 Dec retro decides, and this mirror is re-cut after it.
export const FRAME = [
  { slot: '04:00–08:00', what: 'Jobs — the early block: apply 10 (04:00–05:30) · course 45m · proof to 07:45 · inbox + numbers', tag: 'jobs' },
  { slot: '10:00–13:30', what: 'Sankalpa + KDP build — Build A 10–12 · Build B 12:30–13:30 (build week, hard stop Sat 5 Dec)', tag: 'desk' },
  { slot: '13:30–14:30', what: 'Ops — replies first, then 20 sends (no blitz this week)', tag: 'ops' },
  { slot: '14:30–16:30', what: 'RAMS loop — 20 sends (UK morning window)', tag: 'rams' },
  { slot: '17:00–19:00', what: 'Zerollet testing (daily, 2h)', tag: 'bets' },
  { slot: 'Evening', what: 'Booked calls only — recruiter or Ops prospect (19:30–22:30 IST); else off', tag: 'calls' },
];
