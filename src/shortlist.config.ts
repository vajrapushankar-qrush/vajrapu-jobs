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

export const SHORTLIST_DATE = '2026-12-19';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261219-1", role: "Senior Solutions Consultant (Pre-sales) — FP&A (Delhi-listed, 25–40% India travel)", company: "Anaplan", segment: "P1", direct: true, url: "https://job-boards.greenhouse.io/anaplan/jobs/8204217002", note: "Fifteen years in FP&A systems from presales through delivery: SAP Analytics Cloud (SAC Planning certified, 2023), SAP BPC and BW-IP, including a 14-market FP&A transformation for Nomad Foods covering P&L, OpEx, CapEx, workforce, cash and commodity forecasting. The AI-powered EPM story this role demos is work I have done hands-on: predictive-analytics PoCs in SAC plus three years of production GenAI (LLM APIs, RAG, multi-agent orchestration). Discovery workshops, value-driver trees and C-level demo storytelling for Tyson Foods, Roche and Astellas are my daily trade, exactly the EPM-tool depth (SAC/BPC, Oracle EPM-class platforms) the posting asks for. Based in India with long multinational-stakeholder practice and full flexibility for the role's 25–40% travel." },
  { id: "rs-20261219-2", role: "Senior Forward Deployment Engineer — AI/ML, Python (Bangalore — hybrid)", company: "Neuron7.ai", segment: "P2", direct: true, url: "https://jobs.lever.co/neuron7/3c8a38fe-00bf-43cd-9622-1b9e4824775f", note: "Fifteen years deploying enterprise systems into customer environments — SAP FICO, BPC and SAP Analytics Cloud for Roche, Astellas, Tyson Foods and Nomad Foods — plus three years building production GenAI in Python: LLM APIs, RAG, multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP tool-use and human-review guardrails. I run customer-embedded AI automations end to end today (a QuickBooks receivables engine on n8n, several Cloudflare Workers apps), which is exactly the customer-implementations work this role owns. Enterprise service stacks are familiar ground — I have integrated with SAP and Salesforce-class systems for over a decade. Bangalore-based, so the hybrid pattern works." },
  { id: "rs-20261219-3", role: "Solution Architect, Professional Services — Supply Chain Planning (Bengaluru — hybrid, 2 d/wk)", company: "Anaplan", segment: "P2", direct: true, url: "https://job-boards.greenhouse.io/anaplan/jobs/8940815002", note: "Twelve years implementing Enterprise Performance Management solutions — SAP BPC, BW-IP and SAP Analytics Cloud — including demand and commodity forecasting for Tyson Foods and commodity, cash and working-capital planning across Nomad Foods' 14 markets. Translating planner spreadsheets into governed multi-dimensional models, writing solution-design documents and running data integration and migration is the core of what I did for Roche, Astellas and Tyson. Python and SQL daily, plus three years of production GenAI, so the AI-infused side of the platform gets a builder as well as a modeller. Bengaluru-based — the two-days-a-week MG Road hybrid suits." },
  { id: "rs-20261219-4", role: "Forward Deployed Engineer (Remote — India among 52 eligible countries; $180–250K; employer unnamed on listing)", company: "Confidential (via OpenTrain)", segment: "P2", direct: false, url: "https://www.opentrain.ai/jobs/forward-deployed-ai-systems-engineer--cmwnsebz0003z02oykhtet74s/", note: "Fifteen years of enterprise delivery (SAP FICO, BPC and SAP Analytics Cloud for Roche, Astellas, Tyson Foods and Nomad Foods) and three years shipping production AI systems in Python: RAG and retrieval pipelines, multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP tool-use, evaluation rubrics and human-review guardrails. I build and operate LLM systems for real customers today — an accounts-receivable automation on QuickBooks + n8n and several Cloudflare Workers products — end to end, solo. Comfortable working directly with technical partners and enterprise stakeholders, with long practice across India, UK, US and EU time zones; fully remote from India, which is on the posting's eligible-country list." },
  { id: "rs-20261219-5", role: "Forward Deployed Engineer (Remote, India — 6:30pm–2:30am IST shift; listing asks 2–5 yrs)", company: "Bluecore", segment: "P2", direct: true, url: "https://boards.greenhouse.io/bluecoreinc/jobs/5503031004", note: "I have spent fifteen years as the technical point of contact inside enterprise customer environments — SAP FICO, BPC and SAP Analytics Cloud delivery for Roche, Astellas, Tyson Foods and Nomad Foods — and now run customer-facing integrations solo: REST APIs, data pipelines and automation on n8n, Cloudflare Workers and Google Cloud, writing JavaScript and Python daily. Owning client data intake, monitoring and troubleshooting end to end is exactly what my production systems do today (sync, escalation, stop-on-payment, reconciliation). The 6:30 PM–2:30 AM IST shift is workable — US-overlap hours have been my pattern for years — and I am fully remote in India." },
];
