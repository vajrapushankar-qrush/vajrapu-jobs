// The job sprint, day by day. This file is the single source of truth for tasks;
// check-off state lives in D1 (via /api/ticks) so your phone and laptop stay in sync.
//
// THE PLAN MUST NEVER RUN OUT. The first 14 days ended on 26 Nov and nothing was drafted
// behind them: the Today page read "outside the plan's dates", the hub showed no Jobs cards,
// and the day's five had no plan day to land on — for five days, with 51 shortlisted roles
// unapplied by the time it was noticed (1 Dec). The last day of every block carries the card
// that drafts the next one, and the hub now flags a plan that has ended.
//
// RESTARTED 12 Nov 2026: week 1 slipped to the Remotion detour, so the sprint re-counts from
// Day 1 = Fri 13 Nov, with 12 Nov as Day 0 (applications only). Per the checkout convention the
// slipped days keep their history: the old d01–d14 IDs are retired (their ticks stay in D1,
// orphaned harmlessly) and this plan uses fresh r-prefixed IDs so nothing shows falsely done.
//
// Rules this file follows:
// - Every task either lists its steps in full, or links a note that does.
// - IDs are stable ("r07-c"): renaming a task keeps its tick; deleting one orphans its tick
//   harmlessly. Don't reuse an old ID for a new task.
// - Day numbers count from SITE.startDate in site.config.ts (Day 1 = that date; day 0 = the day before).
// - The whole sprint lives inside the jobs block: 09:00–10:00 from the 15 Nov re-cut, then
//   04:00–08:00 from Day 20 (Wed 2 Dec — the early block, Shankar's call on 1 Dec). Never more.
// - Sprint protocol (master copy: vajrapu-hub CLAUDE.md): money card (apply/send) first; each
//   card's first step is a physical action; ignition/marking lines bookend the block's first
//   and last card; lifetime counters only — no streaks, in UI or prose. (Days 0–14 predate
//   that last rule and keep their wording as history.)

import { SITE } from './site.config';
import { SHORTLIST, SHORTLIST_DATE, type ShortlistRole } from './shortlist.config';
import { BACKLOG } from './backlog.config';

export type Task = {
  id: string;
  title: string;
  mins?: number;       // rough budget, shown as a chip
  steps?: string[];    // concrete steps, no assumed knowledge
  note?: string;       // path of the note with the full detail
  tag?: 'apply' | 'pipeline' | 'learn' | 'build' | 'admin' | 'review';
};

export type DayPlan = {
  day: number;
  theme: string;
  tasks: Task[];
};

// ---------- the daily application loop (weekdays) ----------
// SPRINT RE-CUT (15 Nov): the jobs block is 09:00–10:00 until 2 Dec — the Ops cash
// blitz owns the rest of the morning. The loop is Block A + Block C + Block E (1h);
// Blocks B (LinkedIn sourcing) and D (learning) are suspended, not deleted — the
// learning curriculum each day passed in `learn` is parked and resumes 3 Dec if the
// Ops retro sends Jobs back to the full 3h. Minimum viable day = Block A alone.
function loop(d: number, learn: string, learnSteps: string[], learnNote?: string): Task[] {
  const dd = String(d).padStart(2, '0');
  void learn; void learnSteps; void learnNote; // parked till 3 Dec (see note above)
  return [
    {
      id: `r${dd}-a`, title: 'Block A — Shortlist → apply 5', mins: 40, tag: 'apply',
      steps: [
        'Ignition, out loud, timer on: "Thank you Anjaneya for showing me that every sprint is a seva, and thank you for giving me this opportunity."',
        'Open the ~9:04 scheduled-task message in Claude (and the FDE_shortlist file it sends).',
        'For each of the 5 marked roles: search Applications by company first — already in? Skip to the next on the list.',
        'Apply with the ONE standard CV + the application note from the record’s Send tab. 10 minutes per application, hard cap.',
        'Log each in Applications: status Applied, Segment = its bucket (P1/P2/P3), posting URL, source. The Day-3 follow-up stamps itself.',
        'At most 2 P3 long-shots count toward today’s 10 — never more.',
      ],
      note: '/notes/playbooks/application-playbook/',
    },
    {
      id: `r${dd}-c`, title: 'Block C — Inbox & follow-ups', mins: 15, tag: 'pipeline',
      steps: [
        'Read every reply (email, LinkedIn, Naukri, WhatsApp). Answer the same day, from the scripts.',
        'Anyone warm: offer two concrete slots ("tomorrow 7–9pm IST or the day after, same window"), never "sometime".',
        'Applications → "Follow-ups due": send every Day-3 and Day-7 nudge it lists.',
        'Update each replier’s status (Replied / Interviewing).',
      ],
    },
    {
      id: `r${dd}-e`, title: 'Block E — Log the four numbers & stop', mins: 5, tag: 'review',
      steps: [
        'Say today’s numbers out loud: applied / replies / interviews booked / offers.',
        'Marking, out loud: "Thank you Anjaneya — this seva is done from steadiness, and thank you for the momentum."',
        'Tick the blocks here, one coin in the jar. 10:00 = Ops time. Hard stop — the jobs block never eats the Ops block.',
      ],
    },
  ];
}

// ---------- the early block (from Day 20, Wed 2 Dec) ----------
// Shankar's call, 1 Dec: Jobs moves to 04:00–08:00 and replaces the 09:00–10:00 hour.
// Sends first, every day:
//   04:00–05:30  Block A — ten applications: the day's five, then five from the backlog
//   05:30–06:15  the course — one module, 45 minutes (learning-plan Track 1)
//   06:15–07:45  proof — the story bank, the drills, the demo repo: what you can say and show,
//                which is the part of interview readiness a course does not give you
//   07:45–08:00  inbox, follow-ups, the four numbers. 08:00 is a hard stop.
// Saturdays are the light version (Block A, three referral asks, the week aloud, the week's
// numbers); Sundays rest. The role cards themselves are merged in right after Block A by the
// code at the bottom of this file.
const IGNITION = 'Ignition, out loud, timer on: "Thank you Anjaneya for showing me that every sprint is a seva, and thank you for giving me this opportunity."';
const MARKING = 'Marking, out loud: "Thank you Anjaneya — this seva is done from steadiness, and thank you for the momentum."';
const two = (d: number) => String(d).padStart(2, '0');

/** How many non-optional backlog roles sit on a plan day — it decides how Block A reads. */
const backlogOn = (d: number) => BACKLOG.filter((b) => b.day === d && !b.optional).length;

function blockA(d: number): Task {
  const n = backlogOn(d);
  const second = n >= 5 ? 'then five from the backlog'
    : n > 0 ? `then the last ${n === 1 ? 'one' : n} from the backlog and ${5 - n} sourced live`
    : 'then five sourced live (the backlog is cleared)';
  return {
    id: `r${two(d)}-a`, title: `Block A · 04:00 — apply 10: today’s five, ${second}`, mins: 5, tag: 'apply',
    steps: [
      IGNITION,
      'The cards right below this one are the queue, in order: today’s five (the sourcing task writes them at about 03:00), then the backlog. Link first, note second.',
      'For each one: search Applications by company first. Already in? Tick the card and take the next.',
      'Apply with the ONE standard CV and the note on the card. Eight minutes each; ten is the hard cap.',
      'Log each in Applications: status Applied, Segment = its bucket (P1/P2/P3), posting URL, source.',
      'Posting closed or filled? Tick the card — it is dealt with, not owed.',
      ...(n < 5 ? ['Sourced live = the five saved searches, newest first, posted in the last 14 days (/notes/playbooks/linkedin-sourcing/).'] : []),
      'P3 long shots: two a day at most, the optional backlog one included.',
      'Today’s five not there at 04:00? Start on the backlog; the five get their cards when the task lands.',
    ],
    note: '/notes/playbooks/application-playbook/',
  };
}

function course(d: number): Task {
  return {
    id: `r${two(d)}-d1`, title: 'Course · 05:30 — the next module, 45 minutes', mins: 45, tag: 'learn',
    steps: [
      'Open the Udemy course where you stopped. Timer: 45 minutes.',
      'One page of notes into the vault. If the module repeats what you have already shipped, run it at 2× and say so in the notes.',
      'Stop at the timer. The course serves the sprint, not the reverse.',
    ],
    note: '/notes/learning/learning-plan/',
  };
}

/** The 06:15 proof card: one deliverable a day you can say or show. */
function proof(d: number, title: string, steps: string[], opts: { mins?: number; note?: string } = {}): Task {
  return { id: `r${two(d)}-d2`, title: `Proof · 06:15 — ${title}`, mins: opts.mins ?? 90, tag: 'learn', steps, note: opts.note ?? '/notes/learning/fde-stories/' };
}

function closing(d: number): Task[] {
  return [
    {
      id: `r${two(d)}-c`, title: 'Inbox & follow-ups · 07:45', mins: 10, tag: 'pipeline',
      steps: [
        'Open every reply (email, LinkedIn, Naukri, WhatsApp). Answer the same day, from the scripts.',
        'Anyone warm: offer two concrete slots ("today 19:30–21:30 IST, or tomorrow in the same window"), never "sometime".',
        'Applications → "Follow-ups due": send every Day-3 and Day-7 nudge it lists.',
        'Update each replier’s status (Replied / Interviewing).',
      ],
    },
    {
      id: `r${two(d)}-e`, title: 'The four numbers & stop · 08:00', mins: 5, tag: 'review',
      steps: [
        'Say today’s numbers out loud: applied / replies / interviews booked / offers.',
        MARKING,
        'Tick the cards here, one coin in the jar. 08:00 is a hard stop — the early block never eats the day behind it.',
      ],
    },
  ];
}

/** A weekday in the early block: Block A, the course, the day's proof card, then the close. */
function early(d: number, proofCard: Task, extra: Task[] = []): Task[] {
  return [blockA(d), course(d), proofCard, ...extra, ...closing(d)];
}

/** A Saturday: Block A, then the given cards, then the close. No course. */
function saturday(d: number, cards: Task[]): Task[] {
  return [blockA(d), ...cards, ...closing(d)];
}

function referralAsks(d: number): Task {
  return {
    id: `r${two(d)}-p`, title: 'Three referral asks for roles applied to this week', mins: 20, tag: 'pipeline',
    steps: [
      'Open your LinkedIn connections at the companies you applied to this week (Wipro and TCS alumni count).',
      'Ask three people for a referral to a live posting: name the exact role and paste its link.',
      'Log each ask in Applications as its own record (Segment: Recruiter / referral).',
      'Every conversation this sprint has come through a person, not a form.',
    ],
  };
}

function restDay(d: number): Task {
  return {
    id: `r${two(d)}-1`, title: 'Rest day — tick this and close the laptop', mins: 5, tag: 'review',
    steps: [
      'Close the laptop. Rest is part of the plan, not a failure of it.',
      'The sourcing task still lists five today. They are optional; untouched, they stay in its message and in the ledger.',
    ],
  };
}

export const PLAN: DayPlan[] = [
  {
    day: 0, theme: 'Day 0 · Restart — applications only',
    tasks: [
      {
        id: 'r00-a', title: 'Apply to 5 LinkedIn jobs — nothing else today', mins: 75, tag: 'apply',
        steps: [
          'LinkedIn jobs, newest first: "forward deployed engineer" remote, then "AI architect SAP remote India".',
          'Standard CV (GirijaShankar_Vajrapu_CV.pdf) + the 4-sentence note from each record’s Send tab.',
          'Log all 5 in Applications (status Applied). That restarts the streak honestly.',
          'The Remotion week is logged, not judged — the video becomes Day-11 portfolio material. Close the tab; Day 1 starts tomorrow 09:00.',
        ],
        note: '/notes/playbooks/application-playbook/',
      },
    ],
  },
  {
    day: 1, theme: 'Loop + reposition everything public',
    tasks: [
      ...loop(1, 'read your own positioning', [
        'Read /notes/plan/positioning/ and /notes/plan/standard-cv/ end to end once.',
        'Reply to Claude in the chat with corrections to the CV (numbers, naming the products or not).',
        'The v2 PDF regenerates the same day; the LinkedIn URL is already in.',
      ], '/notes/plan/standard-cv/'),
      {
        id: 'r01-x1', title: 'LinkedIn repositioned: headline, About, featured', mins: 40, tag: 'build',
        steps: [
          'Headline → the one in the positioning note (AI Architect / FDE — enterprise finance & SAP).',
          'About → paste the 5-line version from the note; add the dunning-engine line.',
          'Set "Open to work": Forward Deployed Engineer, AI Architect, Solutions Architect — Remote only.',
          'Featured: pin the vajrapu.com/cashflow page (your live proof until the demo repo exists).',
        ],
        note: '/notes/plan/positioning/',
      },
      {
        id: 'r01-x2', title: 'Create the 5 saved searches + alerts', mins: 20, tag: 'build',
        steps: [
          'LinkedIn: create the five searches from the sourcing note, daily alerts ON.',
          'Bookmark fastaijobs.com remote-FDE page, Remotive AI, aijobs.net India-remote on the phone.',
        ],
        note: '/notes/playbooks/linkedin-sourcing/',
      },
    ],
  },
  {
    day: 2, theme: 'Saturday half · Indian boards & recruiters',
    tasks: [
      {
        id: 'r02-a', title: 'Half loop — shortlist → apply 5, follow-ups', mins: 60, tag: 'apply',
        steps: [
          'Block A as normal (5 applications from the shortlist).',
          'Clear every follow-up due; answer every reply.',
        ],
      },
      { id: 'r02-m', title: 'Marker: Saturday slipped (jobs-db wiring + CRM build took the day). x1 → Day 4, x2 → Day 5.', tag: 'review' },
    ],
  },
  {
    day: 3, theme: 'Sunday · rest (the streak survives on the marker)',
    tasks: [
      { id: 'r03-1', title: 'Rest day — tick this and close the laptop', mins: 5, tag: 'review',
        steps: ['Rest is part of the plan, not a failure of it.'] },
    ],
  },
  {
    day: 4, theme: 'Surgery (unplanned)',
    tasks: [
      { id: 'r04-m', title: 'Marker: urgent surgery — down the whole day. A medical day, not a slip.', tag: 'review' },
    ],
  },
  {
    day: 5, theme: 'Recovery day 1',
    tasks: [
      { id: 'r05-m', title: 'Marker: recovery. Naukri/Instahyre reposition → Day 7, SAP recruiters → Day 9.', tag: 'review' },
    ],
  },
  {
    day: 6, theme: 'Recovery day 2',
    tasks: [
      { id: 'r06-m', title: 'Marker: recovery. Restart Day 7; the streak survives on these markers.', tag: 'review' },
    ],
  },
  {
    day: 7, theme: 'Loop · Restart (post-op)',
    tasks: [
      ...loop(7, 'Udemy course — module 2', ['45 minutes of the course. Notes to the vault.']),
      {
        id: 'r02-x1', title: 'Naukri + Instahyre repositioned, alerts on (moved from Day 2)', mins: 20, tag: 'build',
        steps: [
          'One-off 20m overflow: run 09:00–10:20 today; Ops Blitz A starts 10:20, nothing else moves.',
          'Headline on both → match LinkedIn (AI Architect / FDE — enterprise finance & SAP).',
          'Two alerts each: "forward deployed engineer" and "AI architect remote".',
        ],
      },
    ],
  },
  {
    day: 8, theme: 'Loop + referral hunt (1h + 30m one-off)',
    tasks: [
      ...loop(8, 'FDE technical talking points', [
        'Write crisp 4-sentence answers (you have built all of this): grounding an LLM in customer data (RAG)? keeping an agent safe in production (guardrails, human review)? knowing it works (evals)?',
        'Anchor every answer in a thing you shipped: the dunning engine, the LMS, the reminder workflows.',
        'Into /notes/learning/fde-stories/ under "Technical".',
      ], '/notes/learning/fde-stories/'),
      {
        id: 'r07-x1', title: 'List 10 warm contacts at target companies, ask 3 (moved from Day 7 — BNI took that morning)', mins: 30, tag: 'pipeline',
        steps: [
          'One-off overflow after the loop — the jobs block stretches to 10:30 today; Ops Blitz A starts 10:30, nothing else moves.',
          'Scan LinkedIn connections at: SAP, Databricks, consultancies (Wipro/TCS alumni count), AI startups.',
          'Ask 3 for a referral to a live posting you applied to this week — name the exact role.',
          'A referral turns a cold application warm; the highest-ROI 30 minutes of the week.',
        ],
      },
    ],
  },
  {
    day: 9, theme: 'Saturday · numbers + stories (cap ~2h — the pipeline build shares the day)',
    tasks: [
      {
        id: 'r09-a', title: 'Half loop — shortlist → apply 5, follow-ups', mins: 45, tag: 'apply',
        steps: ['Block A as normal; clear follow-ups; answer replies.'],
      },
      {
        id: 'r06-x1', title: 'Draft + post the dunning-engine case story on LinkedIn (moved from Day 6)', mins: 45, tag: 'build',
        steps: [
          'One page, sanitized: business problem → the system (sync, 4-level escalation, stop-on-payment, digest) → what it proves (production AI in a customer environment = FDE work).',
          'Post it; save the text into /notes/learning/fde-stories/ as Story #2.',
          'Attach the ep1 video — a video post outperforms text.',
        ],
      },
      {
        id: 'r09-r', title: 'Week-1 review: the funnel so far', mins: 30, tag: 'review',
        steps: [
          'Export Applications CSV; count: applied / replies / interviews, by bucket (P1/P2/P3).',
          'Under 50 applied since Day 0? The loop is leaking — find which block got skipped.',
          'Replies under 3%? Flag it for the Day-14 retro; do NOT change the CV mid-sprint.',
        ],
      },
      {
        id: 'r02-x2', title: 'Message 3 SAP-staffing recruiters (moved from Day 2)', mins: 25, tag: 'pipeline',
        steps: [
          'Find 3 recruiters who place SAP/AI architects remote-India (LinkedIn: "SAP recruiter" + remote).',
          'Send the recruiter opener from the sourcing note; attach nothing yet.',
          'Log each in Applications as its own record (Segment: Recruiter / referral).',
        ],
        note: '/notes/playbooks/linkedin-sourcing/',
      },
      {
        id: 'r09-x1', title: 'Draft STAR stories #1–2', mins: 45, tag: 'learn',
        steps: [
          'Story #1: the 14-market SAC FP&A transformation — situation, task, action, result with numbers.',
          'Story #2: the dunning engine (from Day 6, STAR-ified).',
          'Both into /notes/learning/fde-stories/.',
        ],
        note: '/notes/learning/fde-stories/',
      },
    ],
  },
  {
    day: 10, theme: 'Sunday · rest',
    tasks: [
      { id: 'r10-1', title: 'Weekend-ON Sunday — Block A if the morning allows, then close the laptop', mins: 5, tag: 'review',
        steps: ['Weekends are ON until 2 Dec: a 45-minute Block A counts double on a Sunday, but the marker alone still keeps the record honest.', 'Optional 15 minutes: clear any On-hold records whose retry date passed.'] },
    ],
  },
  {
    day: 11, theme: 'Loop + the demo repo (your Remotion week pays off)',
    tasks: [
      ...loop(11, 'Udemy course — module 3', ['45 minutes of the course. Notes to the vault.']),
      { id: 'r11-m', title: 'Marker: the demo repo (r11-x1) stayed parked through the interview window — moved to Day 29 (Fri 11 Dec), the early block’s proof slot.', tag: 'review' },
    ],
  },
  {
    day: 12, theme: 'Loop + mock interview',
    tasks: [
      ...loop(12, 'FDE case drill: scope a pilot', [
        'Prompt yourself: "A CFO wants AI in collections but trusts nothing. Scope a 2-week pilot." Answer out loud 15 minutes: discovery questions → smallest useful slice → success metric → rollback plan.',
        'You did exactly this for real clients — say it in that order. Record on the phone; listen once.',
      ], '/notes/learning/fde-stories/'),
    ],
  },
  {
    day: 13, theme: 'Loop + recruiter round 2 + Day-7 sweep',
    tasks: [
      ...loop(13, 'read the stories aloud', [
        'Read STAR #1–2 and the Technical answers out loud once. Note where you stumble; fix the wording, not yourself.',
      ], '/notes/learning/fde-stories/'),
      {
        id: 'r13-x1', title: 'Recruiter round 2 + Day-7 sweep of week 1', mins: 25, tag: 'pipeline',
        steps: [
          '3 more SAP/AI recruiters messaged (fresh names).',
          'Every week-1 application with no reply gets its fu2 (the last nudge) today — then it rests.',
        ],
      },
    ],
  },
  {
    day: 14, theme: 'Loop + STAR stories done + the Day-14 retro',
    tasks: [
      ...loop(14, 'STAR stories #3–5', [
        '#3: TCS — pharma budgeting/consolidation war story. #4: the RAMS 2-week sprint. #5: shipping the LMS/SaaS solo.',
        'Read all five out loud once. That is interview prep most candidates never do.',
      ], '/notes/learning/fde-stories/'),
      { id: 'r14-iv', title: 'Marker: FIRST INTERVIEW LANDED — SAP CO, 25 Nov (target was 27 Nov). 26–30 Nov = round-2 prep window; Block A optional, the shortlist cards keep landing daily for delegation; the retro below runs on 1 Dec with the prep verdict already made (grid: interviews → prep).', tag: 'review' },
      { id: 'r14-m', title: 'Marker: the Day-14 retro (r14-x1) did not run in the prep window. Its numbers moved to Day 20 (Wed 2 Dec); its last step — draft the next days — is the plan below.', tag: 'review' },
    ],
  },

  // ---------- 27 Nov – 1 Dec: the prep window, then the gap ----------
  // These five days did not exist in this file until 1 Dec. With no plan day to land on, the
  // sourcing task's roles for each of them never appeared on the site or the hub.
  {
    day: 15, theme: 'Prep window · no loop',
    tasks: [
      { id: 'r15-m', title: 'Marker: interview-prep window — Block A optional, no loop run. The plan had ended the day before, so this page showed no cards from today on.', tag: 'review' },
    ],
  },
  {
    day: 16, theme: 'Prep window · no loop',
    tasks: [
      { id: 'r16-m', title: 'Marker: prep window, Saturday — no loop run.', tag: 'review' },
    ],
  },
  {
    day: 17, theme: 'Sunday · rest',
    tasks: [
      { id: 'r17-m', title: 'Marker: Sunday — rest.', tag: 'review' },
    ],
  },
  {
    day: 18, theme: 'Prep window · no loop',
    tasks: [
      { id: 'r18-m', title: 'Marker: prep window — no loop run.', tag: 'review' },
    ],
  },
  {
    day: 19, theme: 'The gap found · restart tomorrow at 04:00',
    tasks: [
      { id: 'r19-m', title: 'Marker: the prep window closed and the gap was found — no cards since 27 Nov, 51 shortlisted roles unapplied. The plan now runs to Tue 15 Dec in the early block; the 51 come back five a day from tomorrow.', tag: 'review' },
    ],
  },

  // ---------- Days 20–33 · 2–15 Dec: the early block ----------
  {
    day: 20, theme: 'Early block · apply 10, the course, story #1',
    tasks: early(20,
      proof(20, 'STAR story #1: the 14-market SAC transformation', [
        'Open the story bank at Story #1 ("Edit this page on GitHub" works from the phone). Timer: 75 minutes.',
        'Fill A: what you designed (models, data actions, value-driver trees), whom you had to align across the 14 markets, the migration sequence, the predictive PoCs.',
        'Fill R with numbers: markets live, days taken out of the cycle or the consolidation, what the CFO org could do afterwards that it could not before.',
        'Read it aloud twice, under 90 seconds. Any SAP-finance interviewer asks for this one first.',
      ], { mins: 75 }),
      [{
        id: 'r14-x1', title: 'Retro numbers (moved from Day 14): export the Applications CSV and send it to Claude', mins: 15, tag: 'review',
        steps: [
          'Open Applications → Export CSV. Send the file to Claude before the 13:30 frame retro.',
          'Read the funnel by bucket: applied → replies → interviews → offers. Reply % per bucket.',
          'Diagnosis grid: replies <3% → positioning/CV wrong. Replies but no interviews → bucket mix wrong. Interviews but no offers → prep wrong, double the drills.',
          'One variable at most, and only if the numbers demand it — decide it with Claude at the retro, not alone at 07:30.',
        ],
      }]),
  },
  {
    day: 21, theme: 'Early block · story #2 and the guardrails answer',
    tasks: early(21, proof(21, 'STAR story #2 and the guardrails answer', [
      'Open the story bank at Story #2 (the AR-collections agent). Timer: 90 minutes.',
      'Fill R: live since when, dry-run to production in how many days, built and run solo.',
      'Under "Technical", write four sentences on keeping an agent safe in production: human review, stop-on-payment, every send and every skip logged with its reason.',
      'Read both aloud once. Note where you stumble; fix the wording, not yourself.',
    ])),
  },
  {
    day: 22, theme: 'Early block · story #3 and the RAG answer',
    tasks: early(22, proof(22, 'STAR story #3 (pharma finance at TCS) and the RAG answer', [
      'Open the story bank at Story #3. Timer: 90 minutes.',
      'Write it in STAR: SAP BPC / BW-IP / FICO for global pharma — the month-end that nearly failed, what you changed, the number that moved.',
      'Under "Technical", four sentences on grounding an LLM in customer data: how your retrieval chunks, embeds and reranks, and what broke.',
      'Read both aloud once.',
    ])),
  },
  {
    day: 23, theme: 'Saturday · apply 10, three referral asks, the week aloud',
    tasks: saturday(23, [
      referralAsks(23),
      {
        id: 'r23-d2', title: 'Proof — stories #1–3 aloud, recorded once', mins: 25, tag: 'learn',
        steps: [
          'Phone recorder on. Read stories #1–3 and the two technical answers aloud, once each.',
          'Listen back at 1.5×. In each, mark the sentence where you lose the thread; rewrite only that sentence.',
          'A course module or proof card that slipped this week: do one of them now. The rest stays slipped.',
        ],
        note: '/notes/learning/fde-stories/',
      },
      {
        id: 'r23-r', title: 'The week in numbers', mins: 15, tag: 'review',
        steps: [
          'Open Applications → Export CSV. Count this week: applied / replies / interviews, by bucket.',
          'Count the backlog: cards dealt with since Wed 2 Dec, against the 51.',
          'Under 40 applied since Wednesday? Find which morning leaked, and why — one line in the vault.',
        ],
      },
    ]),
  },
  { day: 24, theme: 'Sunday · rest', tasks: [restDay(24)] },
  {
    day: 25, theme: 'Early block · story #4 and the evals answer',
    tasks: early(25, proof(25, 'STAR story #4 (the RAMS sprint) and the evals answer', [
      'Open the story bank at Story #4. Timer: 90 minutes.',
      'Write it in STAR: a standing start to a running outreach system in two weeks, solo — what you built, what you cut, the numbers so far.',
      'Under "Technical", four sentences on knowing it works: how you checked output quality before a customer saw it, and what "working" measurably meant.',
      'Read both aloud once.',
    ])),
  },
  {
    day: 26, theme: 'Early block · story #5 and the two questions',
    tasks: early(26, proof(26, 'STAR story #5 (a SaaS shipped solo) and the two questions', [
      'Open the story bank at Story #5. Timer: 90 minutes.',
      'Write it in STAR: product decisions → stack → build → launch as the only engineer; what shipped, what got cut, the usage or launch result.',
      'Bottom of the page, "The two questions every FDE interview asks": say your answer to each aloud, then tighten the pointer under it.',
      'Read all five stories aloud once. That is interview prep most candidates never do.',
    ])),
  },
  {
    day: 27, theme: 'Early block · the pilot drill, recorded',
    tasks: early(27, proof(27, 'the pilot drill, recorded', [
      'Phone recorder on. The prompt: "A CFO wants AI in collections but trusts nothing. Scope a 2-week pilot."',
      'Answer aloud for 15 minutes, in this order: discovery questions → smallest useful slice → success metric → rollback plan.',
      'Listen once. Write the four-sentence version under "Technical → Scoping a pilot".',
      'Second take, five minutes. You did exactly this for real clients — say it in that order.',
    ])),
  },
  {
    day: 28, theme: 'Early block · the SAP AI stack in six sentences',
    tasks: early(28, proof(28, 'the SAP AI stack in six sentences', [
      'Open learning.sap.com and search each name: Joule, Joule Studio, Generative AI Hub, BTP AI Core, SAP Knowledge Graph, Autonomous Finance.',
      'One sentence each into the vault: what it is, and where it sits in a CFO’s landscape.',
      'Finish with the sentence for a P1 interview: where Joule Studio fits, said by someone who architected FICO and SAC for twelve years.',
      'Say all seven aloud once.',
    ], { note: '/notes/learning/learning-plan/' })),
  },
  {
    day: 29, theme: 'Early block · the demo repo goes public',
    tasks: early(29, {
      id: 'r11-x1', title: 'Proof · 06:15 — public demo repo: the AR-collections agent (moved from Day 11)', mins: 90, tag: 'build',
      steps: [
        'Create the public GitHub repo and open README.md. Timer: 90 minutes.',
        'README: the architecture (QBO → n8n → escalation engine → stop-on-payment), a paragraph a stage; the sanitized workflow JSON; the 4 email templates. No client names, no keys.',
        'Embed the Remotion-produced demo video in the README — this is where the detour week becomes an asset.',
        'Add the repo to LinkedIn Featured and tell Claude to add the "Selected work" line to the CV.',
      ],
    }),
  },
  {
    day: 30, theme: 'Saturday · apply 10, three referral asks, the next block ordered',
    tasks: saturday(30, [
      referralAsks(30),
      {
        id: 'r30-d2', title: 'Proof — all five stories and the pilot answer aloud', mins: 25, tag: 'learn',
        steps: [
          'Phone recorder on. All five stories, then the pilot answer, aloud, once each.',
          'Listen back at 1.5×. Rewrite only the sentences where you lose the thread.',
          'A course module or proof card that slipped this week: do one of them now.',
        ],
        note: '/notes/learning/fde-stories/',
      },
      {
        id: 'r30-r', title: 'The week in numbers — and order the next 14 days', mins: 20, tag: 'review',
        steps: [
          'Open Applications → Export CSV. Count the week: applied / replies / interviews, by bucket.',
          'Is the backlog cleared? Count what is left of the 51 and say the number out loud.',
          'The plan ends on Tue 15 Dec (Day 33). Message Claude today: "draft Days 34–47 for the jobs plan." A plan that runs out stops the applications — that is what 27 Nov was.',
        ],
      },
    ]),
  },
  { day: 31, theme: 'Sunday · rest', tasks: [restDay(31)] },
  {
    day: 32, theme: 'Early block · the mock interview',
    tasks: early(32, proof(32, 'a 30-minute mock interview, then the two fixes', [
      'Open a new Claude chat, paste the story bank, and send: "Run a 30-minute FDE mock interview from this: one technical deep-dive on the collections agent, one pilot-scoping case, two behavioural questions. Grade me at the end."',
      'Answer aloud first, then type the short version. No notes on screen.',
      'Take the two weakest answers from the grading and rewrite them in the story bank.',
      'Say the two rewritten answers aloud once.',
    ])),
  },
  {
    day: 33, theme: 'Early block · the retro — the plan ends today',
    tasks: early(33, {
      id: 'r33-x1', title: 'Retro · 06:15 — numbers, one change, the next 14 days', mins: 90, tag: 'review',
      steps: [
        'Open Applications → Export CSV and send it to Claude.',
        'The funnel since 2 Dec, by bucket: applied → replies → interviews → offers. Reply % per bucket.',
        'Diagnosis grid: replies <3% → positioning/CV wrong (fix ONE thing). Replies but no interviews → bucket mix wrong. Interviews but no offers → prep wrong, double the drills.',
        'Judge the early block: of apply / course / proof, which actually happened most mornings? Keep what did.',
        'THE PLAN ENDS TODAY. Days 34–47 go into src/tasks.config.ts with Claude before tomorrow 04:00 (new ids, never reuse old ones). Until they exist, the hub shows the Jobs card in amber.',
      ],
    }),
  },
];

/** Date (YYYY-MM-DD) for a plan day, from the configured start date. */
export function dayDate(startDate: string, day: number): string {
  const d = new Date(startDate + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + (day - 1));
  return d.toISOString().slice(0, 10);
}

/** Pretty "Mon 9 Nov" for headers. */
export function dayLabel(startDate: string, day: number): string {
  const d = new Date(dayDate(startDate, day) + 'T00:00:00Z');
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
}

// ---------- the role cards: the day's five, then the backlog ----------
// shortlist.config.ts is overwritten every morning by the sourcing task (the day's five);
// backlog.config.ts is hand-kept (the roles nobody applied to, each pinned to a plan day).
// Both become ordinary tasks, so the Today page, the full plan, today.json/the hub and the
// ticks all carry them with no extra plumbing. Each role is one card: posting link first (a
// step that IS a url renders as a link), then the 4-sentence note — the one place tailoring
// lives; the CV stays the standard file.
//
// They go in right after the day's Block A card (at the end of a day that has none). A role
// still in today's SHORTLIST is shown as one of the five, not a second time from the backlog.
// If no plan day matches SHORTLIST_DATE the five have nowhere to land and stay unseen — which
// is what happened from 27 Nov to 1 Dec. See the note at the top: the plan must never run out.
function roleCard(r: ShortlistRole, kind: 'new' | 'backlog' | 'optional', listed?: string): Task {
  const where = `${r.segment} · ${r.direct ? 'direct' : 'agency'}`;
  const on = listed
    ? ' · listed ' + new Date(listed + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })
    : '';
  const title = kind === 'new' ? `Apply: ${r.role} @ ${r.company} (${where})`
    : kind === 'backlog' ? `Backlog: ${r.role} @ ${r.company} (${where}${on})`
    : `Optional long shot: ${r.role} @ ${r.company} (${where}${on})`;
  const steps = [
    r.url,
    r.note
      ? `Paste this note, sanity-check the company name, send: ${r.note}`
      : 'No drafted note for this one. Add it to Applications first, then Send tab → Application note → Copy.',
    'Attach the standard CV (the PDF tile on the Today page) — one file, never edited per role.',
    'Log it in Applications: status Applied, segment, posting URL, applied-on today.',
  ];
  if (kind !== 'new') steps.push('Posting closed or filled? Tick the card — dealt with, not owed.');
  if (kind === 'optional') steps.push('Only if today has had fewer than two P3s. Otherwise tick it as skipped: the cap is there so long shots never crowd out real roles.');
  return { id: r.id, title, mins: 8, tag: 'apply', steps };
}

const inTodaysFive = new Set(SHORTLIST.map((r) => r.id));
for (const d of PLAN) {
  const cards: Task[] = [];
  if (SHORTLIST_DATE && dayDate(SITE.startDate, d.day) === SHORTLIST_DATE) {
    for (const r of SHORTLIST) cards.push(roleCard(r, 'new'));
  }
  for (const b of BACKLOG) {
    if (b.day === d.day && !inTodaysFive.has(b.id)) cards.push(roleCard(b, b.optional ? 'optional' : 'backlog', b.listed));
  }
  if (!cards.length) continue;
  const blockAAt = d.tasks.findIndex((t) => /^r\d+-a$/.test(t.id));
  d.tasks.splice(blockAAt < 0 ? d.tasks.length : blockAAt + 1, 0, ...cards);
}
