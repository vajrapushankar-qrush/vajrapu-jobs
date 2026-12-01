// The plan, checked as data: ids, the early block's shape, the backlog queue, and that the
// plan covers every day up to SITE.planDays. Run: node tests/plan.test.mjs
// (Node 22.18+ imports the .ts config files directly; nothing to install. The config files
// import each other without extensions, which Astro resolves; the hook below does it for Node.)
import { registerHooks } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (/^\.\.?\//.test(specifier) && !/\.(ts|js|mjs|cjs|json)$/i.test(specifier)) {
      try { return nextResolve(specifier + '.ts', context); } catch { /* fall through */ }
    }
    return nextResolve(specifier, context);
  },
});

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { PLAN, dayDate } = await import('../src/tasks.config.ts');
const { SITE, TARGETS, FRAME } = await import('../src/site.config.ts');
const { BACKLOG } = await import('../src/backlog.config.ts');
const { SHORTLIST, SHORTLIST_DATE } = await import('../src/shortlist.config.ts');

let passed = 0;
const ok = (name, cond, extra) => { if (!cond) { console.log('FAIL ' + name + (extra !== undefined ? ' -> ' + JSON.stringify(extra) : '')); process.exitCode = 1; } else { passed++; console.log('PASS ' + name); } };

const tasks = PLAN.flatMap((d) => d.tasks.map((t) => ({ ...t, day: d.day })));
const ids = tasks.map((t) => t.id);
const weekday = (d) => new Date(dayDate(SITE.startDate, d) + 'T00:00:00Z').getUTCDay(); // 0 = Sunday
const byDay = (n) => PLAN.find((d) => d.day === n);

// ---- ids and days ----
ok('task ids are unique across the whole plan', new Set(ids).size === ids.length, ids.filter((x, i) => ids.indexOf(x) !== i));
ok('task ids fit the ticks table (80 chars) and are well-formed', ids.every((id) => id.length <= 80 && /^(r\d{2}-[a-z0-9]+|rs-\d{8}-\d)$/.test(id)), ids.filter((id) => !/^(r\d{2}-[a-z0-9]+|rs-\d{8}-\d)$/.test(id)));
const days = PLAN.map((d) => d.day);
ok('the plan has every day from 0 to its last, in order — no gap for the day\'s five to fall into', days.every((d, i) => d === i), days);
ok('SITE.planDays is the plan\'s last day', SITE.planDays === days[days.length - 1], [SITE.planDays, days[days.length - 1]]);
ok('Day 20 is Wed 2 Dec and the plan ends Tue 15 Dec', dayDate(SITE.startDate, 20) === '2026-12-02' && dayDate(SITE.startDate, SITE.planDays) === '2026-12-15');
const last = byDay(SITE.planDays);
ok('the plan\'s last day carries the card that drafts the next block', last.tasks.some((t) => /next 14 days/.test(t.title) && t.steps.some((s) => /PLAN ENDS TODAY/.test(s))), last.tasks.map((t) => t.title));
const badNotes = tasks.filter((t) => t.note && !existsSync(join(root, 'src/content/notes', t.note.replace(/^\/notes\//, '').replace(/\/$/, '') + '.md'))).map((t) => t.id + ' -> ' + t.note);
ok('every card\'s note link points at a note that exists', badNotes.length === 0, badNotes);

// ---- the early block (Day 20 on) ----
const earlyDays = PLAN.filter((d) => d.day >= 20);
const working = earlyDays.filter((d) => weekday(d.day) !== 0);
const sundays = earlyDays.filter((d) => weekday(d.day) === 0);
ok('Sundays in the early block are rest days: one card, nothing to apply to from the backlog', sundays.length === 2 && sundays.every((d) => d.tasks.filter((t) => !/^rs-/.test(t.id)).length === 1 && /Rest day/.test(d.tasks[0].title)), sundays.map((d) => d.tasks.map((t) => t.id)));
ok('every working day opens with Block A (the send card) and its ignition line', working.every((d) => /^r\d{2}-a$/.test(d.tasks[0].id) && d.tasks[0].tag === 'apply' && /^Ignition, out loud/.test(d.tasks[0].steps[0])), working.filter((d) => !/^r\d{2}-a$/.test(d.tasks[0].id)).map((d) => d.day));
ok('every working day closes on the four numbers and the marking line', working.every((d) => { const t = d.tasks[d.tasks.length - 1]; return /^r\d{2}-e$/.test(t.id) && t.steps.some((s) => /^Marking, out loud/.test(s)); }), working.map((d) => d.tasks[d.tasks.length - 1].id));
ok('the role cards sit straight after Block A, before anything else', working.every((d) => { const roles = d.tasks.map((t, i) => (/^rs-/.test(t.id) ? i : -1)).filter((i) => i >= 0); return roles.every((i, k) => i === k + 1); }), working.map((d) => d.tasks.map((t) => t.id)));
const weekdays = working.filter((d) => weekday(d.day) !== 6);
ok('weekdays carry the course (45 minutes) and one proof or retro card after the sends', weekdays.every((d) => d.tasks.some((t) => /-d1$/.test(t.id) && t.mins === 45) && d.tasks.some((t) => /^(Proof|Retro) · 06:15/.test(t.title))), weekdays.map((d) => d.day));
// Budget: curated cards + ten applications at 8 minutes (the day's five arrive separately,
// so count them as 5 x 8 whether or not they are in the file today).
const budget = (d) => d.tasks.filter((t) => !/^rs-/.test(t.id)).reduce((a, t) => a + (t.mins || 0), 0) + 10 * 8;
ok('a weekday fits 04:00–08:00 (240 minutes), ten applications included', weekdays.every((d) => budget(d) <= 240), weekdays.map((d) => [d.day, budget(d)]));
ok('a Saturday is the light version (under three hours)', working.filter((d) => weekday(d.day) === 6).every((d) => budget(d) <= 180), working.filter((d) => weekday(d.day) === 6).map((d) => [d.day, budget(d)]));
const firstSteps = tasks.filter((t) => t.day >= 20 && !/^rs-/.test(t.id) && t.steps?.length);
ok('every curated card in the early block starts with something to do, not something to think', firstSteps.every((t) => /^(Ignition|Open|Phone|Create|Say|Close)\b/.test(t.steps[0])), firstSteps.filter((t) => !/^(Ignition|Open|Phone|Create|Say|Close)\b/.test(t.steps[0])).map((t) => t.id + ': ' + t.steps[0].slice(0, 40)));
const newText = JSON.stringify(tasks.filter((t) => t.day >= 15 && !/^rs-/.test(t.id)));
ok('no streak language in anything written since the sprint protocol', !/streak/i.test(newText));

// ---- the backlog ----
const fresh = new Set(SHORTLIST.map((r) => r.id));
const bids = BACKLOG.map((b) => b.id);
ok('the backlog holds the 51 unapplied roles, each once', BACKLOG.length === 51 && new Set(bids).size === 51, BACKLOG.length);
ok('backlog ids are the sourcing task\'s own (rs-YYYYMMDD-N), dated 21 Nov – 1 Dec', BACKLOG.every((b) => /^rs-202611(2\d|30)-\d$|^rs-20261201-\d$/.test(b.id) && b.id.slice(3, 11) === b.listed.replace(/-/g, '')), BACKLOG.filter((b) => b.id.slice(3, 11) !== b.listed.replace(/-/g, '')).map((b) => b.id));
ok('every backlog role sits on a working day that exists in the plan', BACKLOG.every((b) => byDay(b.day) && b.day >= 20 && weekday(b.day) !== 0), BACKLOG.filter((b) => !byDay(b.day) || weekday(b.day) === 0).map((b) => [b.id, b.day]));
const perDay = {};
for (const b of BACKLOG) { const k = perDay[b.day] || (perDay[b.day] = { real: 0, optional: 0 }); b.optional ? k.optional++ : k.real++; }
ok('never more than five backlog roles and one optional long shot on a day', Object.values(perDay).every((v) => v.real <= 5 && v.optional <= 1), perDay);
ok('only P3s are optional, and every P3 is', BACKLOG.every((b) => (b.segment === 'P3') === !!b.optional), BACKLOG.filter((b) => (b.segment === 'P3') !== !!b.optional).map((b) => b.id));
const realQueue = BACKLOG.filter((b) => !b.optional);
ok('the queue runs P1 first, then P2', realQueue.every((b, i) => i === 0 || !(realQueue[i - 1].segment === 'P2' && b.segment === 'P1')), realQueue.map((b) => b.segment).join(''));
ok('the backlog is cleared by Sat 12 Dec (Day 30)', Math.max(...BACKLOG.map((b) => b.day)) <= 30, Math.max(...BACKLOG.map((b) => b.day)));
const shown = (id) => tasks.filter((t) => t.id === id).length;
ok('each backlog role shows exactly once — as a backlog card, or as one of today\'s five while it still is one', BACKLOG.every((b) => shown(b.id) === 1 || (fresh.has(b.id) && shown(b.id) <= 1)), BACKLOG.filter((b) => shown(b.id) !== 1).map((b) => [b.id, shown(b.id)]));
const noNote = BACKLOG.filter((b) => !b.note).map((b) => b.id);
ok('only the one role that never had a card (rs-20261121-6) lacks a note, and its card says where to get one', noNote.length === 1 && noNote[0] === 'rs-20261121-6' && tasks.find((t) => t.id === 'rs-20261121-6').steps[1].startsWith('No drafted note'), noNote);
ok('backlog cards open with the posting link and say what a tick means', tasks.filter((t) => /^(Backlog|Optional long shot):/.test(t.title)).every((t) => /^https?:\/\//.test(t.steps[0]) && t.steps.some((s) => /dealt with, not owed/.test(s))));
ok('an optional long shot carries the cap rule on its card', tasks.filter((t) => /^Optional long shot:/.test(t.title)).every((t) => t.steps.some((s) => /fewer than two P3s/.test(s))));

// ---- today's five still land (the sourcing task's contract is untouched) ----
const todays = PLAN.find((d) => dayDate(SITE.startDate, d.day) === SHORTLIST_DATE);
ok('the day in shortlist.config.ts exists in the plan, and its five are on it as "Apply:" cards', !!todays && SHORTLIST.every((r) => todays.tasks.some((t) => t.id === r.id && t.title.startsWith('Apply: '))), SHORTLIST_DATE);

// ---- config mirrors ----
ok('the daily target is ten', TARGETS.appsPerDay === 10 && TARGETS.p3DailyCap === 2, TARGETS);
ok('the frame gives Jobs 04:00–08:00 and nothing at 09:00', FRAME.some((f) => f.tag === 'jobs' && f.slot === '04:00–08:00') && !FRAME.some((f) => /^09:00/.test(f.slot)), FRAME.map((f) => f.slot));
const cfg = readFileSync(join(root, 'src/shortlist.config.ts'), 'utf8');
ok('shortlist.config.ts is still in the shape the sourcing task writes', /export const SHORTLIST_DATE = '\d{4}-\d{2}-\d{2}';/.test(cfg) && /export const SHORTLIST: ShortlistRole\[\] = \[/.test(cfg));

console.log(passed + ' plan checks passed' + (process.exitCode ? ' (with failures)' : ''));
