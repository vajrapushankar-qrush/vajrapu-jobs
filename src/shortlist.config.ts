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

export const SHORTLIST_DATE = '2026-12-20';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261220-1", role: "Lead Architect/Manager, EPM (Bengaluru — remote-first/hybrid flexibility)", company: "Voiant", segment: "P1", direct: true, url: "https://ats.rippling.com/voiantcareers/jobs/6510a35f-4f23-4b36-9993-4b4d95d4996e", note: "Twelve years implementing and architecting EPM platforms — SAP BPC, BW-IP and SAP Analytics Cloud (SAC Planning certified, 2023) — including a 14-market FP&A transformation for Nomad Foods covering P&L, OpEx, CapEx, workforce, cash and commodity planning. End-to-end delivery is my trade: requirements workshops, value-driver trees, data integration and migration, model build and go-live for Roche, Astellas and Tyson Foods, in Agile teams spanning India, UK, US and EU stakeholders. Python and SQL daily plus three years of production GenAI, so the AI-infused side of the platform gets a builder as well as a modeller. Bengaluru-based, which fits the India delivery team and the remote-first pattern." },
  { id: "rs-20261220-2", role: "AI Solution Architect — Agentic AI & Engineering Transformation (Bangalore — offshore India)", company: "Ness Digital Engineering", segment: "P1", direct: true, url: "https://jobs.jobvite.com/ness/job/oZJUAfwW", note: "Fifteen years of enterprise architecture — twelve in SAP finance systems (FICO, BPC, SAC) for global enterprises — plus three years of hands-on agentic AI: multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP tool-use, RAG over vector databases, and evaluation with human-in-the-loop guardrails, running in production. The financial-services preference fits directly: my career is finance process-to-technology translation, and my current production system is a collections automation (accounts-receivable dunning on QuickBooks + n8n with escalation and reconciliation). Cloud delivery on Azure and AWS with microservices, CI/CD and DevOps pipelines across brownfield SAP estates and greenfield builds. Bangalore-based and past the 12-year bar." },
  { id: "rs-20261220-3", role: "Forward Deployed Engineer (Managed Agents) (Remote — India)", company: "HighLevel", segment: "P2", direct: true, url: "https://startup.jobs/forward-deployed-engineermanaged-agents-highlevel-11075758", note: "Three years building exactly this: production LLM applications with prompting, tool calling, RAG, agent orchestration (LangGraph, AutoGen, CrewAI) and evaluation, integrated through REST APIs, webhooks and OAuth in Python and Node/TypeScript. I own customer-embedded deployments end to end today — an accounts-receivable agent on QuickBooks Online + n8n with reminder escalation, stop-on-payment and reconciliation, plus several Cloudflare Workers products — and spent twelve prior years deploying enterprise systems into customer environments at SAP FICO/BPC depth. Debugging live customer workflows and shipping fixes fast is my daily pattern as a solo operator. Fully remote in India, with years of US/EU time-zone overlap." },
  { id: "rs-20261220-4", role: "Applied AI Engineer — Finance Super App (Remote — India; employer unnamed on listing)", company: "Confidential (via Jobgether)", segment: "P2", direct: false, url: "https://jobs.lever.co/jobgether/6cc0197c-bc8d-4bad-8924-e8f8bc285d4f", note: "Enterprise finance is my domain: fifteen years in financial systems (SAP FICO, BPC, SAP Analytics Cloud — budgeting, close, forecasting) and three years shipping production AI in Python — LLM APIs, RAG, agentic workflows with tool-use, and evaluation across accuracy, latency, cost and privacy with human-review guardrails. I build revenue-touching finance automation today: an accounts-receivable engine on QuickBooks Online + n8n and a subscription-billing SaaS I founded, backend in Python/Django on PostgreSQL. Deploying AI inside a finance product, safely, is precisely what I do solo now. Fully remote from India, which the listing names as the eligible base." },
  { id: "rs-20261220-5", role: "Senior Forward Deployed Engineer (Remote — France/UK/Germany/US only — long shot)", company: "Owkin", segment: "P3", direct: true, url: "https://startup.jobs/senior-forward-deployed-engineer-owkin-com-11095985", note: "Four years building finance and planning systems inside global pharma — F. Hoffmann-La Roche and Astellas (SAP BPC, BW-IP, FICO across budgeting, planning and month-end) — so the enterprise-pharma deployment context Owkin works in is familiar ground. Since then, three years of production LLM and agentic systems in Python: RAG and retrieval pipelines, multi-agent orchestration, MCP tool-use and human-review guardrails, shipped and operated solo for real customers. Technical leadership from architect roles at Wipro and TCS, with long practice presenting to senior stakeholders across EU and US time zones. Backend-first Python engineer, fluent with modern coding co-pilot tools." },
];
