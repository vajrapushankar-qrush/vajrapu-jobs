// The day's sourced roles — WRITTEN BY THE SCHEDULED SOURCING TASK, not by hand.
//
// Every morning the Claude scheduled task "Daily remote FDE job sourcing" overwrites this
// whole file with the day's five roles and pushes; Cloudflare rebuilds (~a minute) and the
// roles appear as ordinary apply-tasks on the Today page, the full plan page and the hub —
// tickable like any other task (tasks.config.ts splices them into the matching plan day).
// Hand edits are safe to lose on the next morning's push. Curated plan tasks live in
// tasks.config.ts, never here.
//
// The contract the writer follows (mirrored in the scheduled task's own prompt):
// - ids are rs-YYYYMMDD-1 … rs-YYYYMMDD-5 — date-stamped, never reused, so ticks stay honest
// - SHORTLIST_DATE is the IST date the roles are for; they merge only into that plan day
// - at most 2 of the five are P3 long shots; every entry names its segment and direct/agency
// - note = the 4-sentence application note drafted from the JD. That note is the ONE place
//   tailoring lives — the CV is the standard file and is never tailored per role (CLAUDE.md
//   hard rule #1).

export type ShortlistRole = {
  id: string;        // rs-YYYYMMDD-N
  role: string;      // "Forward Deployed Engineer"
  company: string;
  segment: 'P1' | 'P2' | 'P3';
  direct: boolean;   // true = direct employer, false = agency/consultancy
  url: string;       // the posting
  note: string;      // the 4-sentence application note, drafted from the JD
};

export const SHORTLIST_DATE = '2026-12-18';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261218-1", role: "Staff Forward Deployed Engineer (Remote — India/Australia/Singapore)", company: "GitLab", segment: "P2", direct: true, url: "https://job-boards.greenhouse.io/gitlab/jobs/8504801002", note: "Fifteen years architecting enterprise platforms in exactly the environments this role names — regulated, self-managed, migration-heavy: SAP FICO, BPC and SAP Analytics Cloud programmes for Roche, Astellas, Tyson Foods and a 14-market Nomad Foods transformation. The last three years I have built and operated production GenAI solo: RAG and retrieval systems, multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP tool-use and human-review guardrails, shipped on Python, PostgreSQL and cloud CI/CD. Technical discovery with customer executives, reference architectures and runbooks are my daily trade — I run customer-embedded automations (a QuickBooks receivables engine on n8n, several Cloudflare Workers apps) end to end today. Remote from India with long practice across US, UK and EU time zones." },
  { id: "rs-20261218-2", role: "Senior AI Solution Architect (Remote — India)", company: "Sphera", segment: "P2", direct: true, url: "https://sphera.wd1.myworkdayjobs.com/careers/job/in-remote/senior-ai-solution-architect_r106111", note: "Fifteen years as an enterprise solution architect in finance and risk-adjacent systems — SAP FICO, BPC and SAP Analytics Cloud FP&A transformations across 14 international markets for Nomad Foods, Tyson Foods, Roche and Astellas — now paired with three years of hands-on production GenAI: LLM APIs, RAG and vector retrieval, multi-agent orchestration (LangGraph, AutoGen, CrewAI) and evaluation guardrails. As founder of a self-funded SaaS venture I design and ship AI products end to end on Python/FastAPI, PostgreSQL and cloud. C-level discovery workshops, PoCs, predictive-analytics pilots and multi-market rollouts are muscle memory, and I work fully remote from India (GMT+5:30) with US/EU overlap." },
  { id: "rs-20261218-3", role: "Databricks Solution Architect (Remote — India)", company: "Weekday (for a client)", segment: "P2", direct: false, url: "https://apply.workable.com/weekday-1/j/99CFA7DB9E", note: "Fifteen years of enterprise data-and-planning architecture — SAP BW, BPC and SAP Analytics Cloud platforms, dimensional modelling and ETL for Tyson Foods, Roche and a 14-market Nomad Foods programme — including exactly this role's presales motion: discovery workshops, solution proposals, effort estimation and C-level walkthroughs. I write Python and SQL daily and have spent three years shipping production GenAI (RAG, multi-agent workflows, LLM APIs) — beyond the role's good-to-have AI bar. Legacy-to-cloud analytics migration is my home turf; I have led the architecture conversations enterprises now have about the Lakehouse. Remote from India suits me — I have run India/UK/US programmes for a decade." },
  { id: "rs-20261218-4", role: "Forward Deployed Engineer — META (Remote — UAE-listed, APJ accounts — long shot)", company: "GitLab", segment: "P3", direct: true, url: "https://job-boards.greenhouse.io/gitlab/jobs/8524783002", note: "Fifteen years deploying enterprise platforms into regulated, self-managed environments — SAP FICO, BPC and SAP Analytics Cloud for global pharma (Roche, Astellas) and manufacturing (Tyson Foods, Nomad Foods) — plus three years of hands-on LLM and agentic work: RAG, LangGraph/AutoGen/CrewAI orchestration, MCP tool-use, AI observability and human-review guardrails. I run production AI automations in customer environments end to end today, and stakeholder management across India, the UK, the US and 14 EU markets is my native mode. Based in India (GMT+5:30) — natural overlap for the APJ strategic accounts this role serves — and up to 50% travel is workable." },
  { id: "rs-20261218-5", role: "Forward Deployed Engineer, Product Infra — Reliability (Remote — Canada — long shot)", company: "Cohere", segment: "P3", direct: true, url: "https://startup.jobs/forward-deployed-engineer-product-infra-reliability-cohere-2-11058912", note: "I operate production automation for customers solo: an accounts-receivable engine on QuickBooks + n8n — data sync, escalation, stop-on-payment, reconciliation — and several Cloudflare Workers apps, owning uptime, monitoring and incident recovery myself. Before that, twelve years keeping enterprise FP&A platforms (SAP BPC, SAP Analytics Cloud) reliable through month-end for Tyson Foods, Nomad Foods and Roche, where a missed close was not an option. Python-first and cloud-deployed, with three years of applied GenAI in production and a builder's respect for observability and guardrails. I know how field-deployed systems fail because I run them." },
];
