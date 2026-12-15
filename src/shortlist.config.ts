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

export const SHORTLIST_DATE = '2026-12-16';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261216-1", role: "Principal AI Architect (Bangalore — hybrid)", company: "Genpact", segment: "P1", direct: true, url: "https://genpact.wd108.myworkdayjobs.com/External_Careers/job/1401-GIPL-Prestige-Technology-Park-IV-Bangalore/Principal-AI-Architect-2_JR10039735-1", note: "Fifteen years in enterprise finance systems — SAP FICO, BPC and SAP Analytics Cloud across Roche, Astellas, Tyson Foods and a 14-market Nomad Foods FP&A transformation — is exactly the domain Genpact's F&A clients live in. The last three years I have built and shipped production GenAI end to end: RAG pipelines, multi-agent orchestration (LangGraph, CrewAI, AutoGen), MCP tool-use and human-review guardrails, plus a production receivables automation on QuickBooks + n8n that I operate for clients today. I have owned architecture, governance and delivery with executive stakeholders across India, the UK, the US and 14 EU markets — translating finance process into technology is my career's through-line. ISB (AMPBA) and an MBA cover the strategy-and-roadmap side of the role, and I am based in Bangalore/Hyderabad, so hybrid at Prestige Tech Park works without relocation." },
  { id: "rs-20261216-2", role: "AI Engineer, AI FDE (Bengaluru)", company: "Databricks", segment: "P2", direct: true, url: "https://databricks.com/company/careers/open-positions/job?gh_jid=8878948002", note: "A customer-embedded AI FDE role is what I already do solo: I operate a production accounts-receivable automation (QuickBooks Online + n8n — data sync, reminder escalation, stop-on-payment, reconciliation) and client-facing GenAI workflows built on RAG, vector search and multi-agent orchestration (LangGraph, CrewAI, AutoGen) with MCP tool-use and human-review guardrails. Behind that sit ~12 years of SAP FICO/BW and SAP Analytics Cloud FP&A architecture for Roche, Astellas, Tyson Foods and Nomad Foods, so I speak enterprise data, finance and governance natively. Hands-on Python (Django/FastAPI, Pandas), SQL, ETL and dimensional modelling, full-stack to React/Next.js. Bengaluru is one of my two base cities, so being on-site with customers there needs no relocation." },
  { id: "rs-20261216-3", role: "Forward Deployed Engineer — India (Bengaluru/New Delhi/Mumbai)", company: "Cursor (Anysphere)", segment: "P2", direct: true, url: "https://cursor.com/careers/forward-deployed-engineer-india", note: "Forward-deploying AI into real workflows is my current day job: I build and operate production automations solo — an accounts-receivable dunning engine on QuickBooks + n8n, CRM and daily-ops PWAs on Cloudflare Workers, client demo-to-delivery GenAI workflows — owning production reliability end to end. Fifteen years of enterprise delivery (SAP FICO and SAP Analytics Cloud FP&A programmes for Roche, Astellas, Tyson Foods and Nomad Foods) taught me to turn fuzzy stakeholder problems into scoped, shipped systems across India, UK, US and EU teams. My applied-AI stack is Python and JavaScript (React/Next.js), LLM APIs, RAG, multi-agent orchestration (LangGraph, CrewAI, AutoGen) and MCP tool-use with human-review guardrails. I am based in Bengaluru, one of the role's three cities." },
  { id: "rs-20261216-4", role: "AI Forward Deployed Engineer (San Francisco / Remote)", company: "Taskade", segment: "P2", direct: true, url: "https://www.taskade.com/jobs/ai-forward-deployed-engineer", note: "This role is my current operating mode: I scope a workflow with a client, then build and launch custom AI agents and automations in days — a production accounts-receivable agent on QuickBooks Online + n8n (webhooks, OAuth, REST APIs, stop-on-payment logic), automated appointment-reminder workflows, and LLM-powered SaaS (an LMS, subscription billing) shipped end to end at my own venture. I work hands-on with MCP and tool-use, RAG and multi-agent orchestration (LangGraph, CrewAI, AutoGen) in Python and JavaScript, with human-review guardrails in production. Fifteen years of customer-facing enterprise delivery — SAP FP&A programmes for Roche, Astellas and Tyson Foods — means discovery calls, executive stakeholders and launch days are home ground. I am in India (GMT+5:30) and routinely keep my evenings free for US/EU overlap." },
  { id: "rs-20261216-5", role: "Forward Deployed Engineer (Remote — Worldwide)", company: "Lucia Protocol", segment: "P2", direct: true, url: "https://sg.indeed.com/job/forward-deployed-engineer-c238783a346915d0", note: "I deploy AI into finance operations for a living: a production accounts-receivable automation on QuickBooks Online + n8n (data sync, reminder escalation, stop-on-payment, reconciliation) that I built and operate solo, plus client-facing GenAI workflows — RAG, vector search, multi-agent orchestration (LangGraph, CrewAI, AutoGen), MCP tool-use — shipped full-stack on Python (Django/FastAPI) and React/Next.js. Fifteen years in enterprise systems (SAP FICO, BPC and SAP Analytics Cloud FP&A across Roche, Astellas, Tyson Foods and 14 EU markets) means I am comfortable embedding with a customer's data, workflows and stakeholders and owning the outcome. Remote-worldwide suits me: I am in India (GMT+5:30) with a long track record of India-UK-US delivery." },
];
