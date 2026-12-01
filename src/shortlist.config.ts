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

export const SHORTLIST_DATE = '2026-12-01';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261201-1", role: "AI Deployment Engineer, India (Bangalore/Delhi/Mumbai — hybrid 3d/wk)", company: "OpenAI", segment: "P2", direct: true, url: "https://openai.com/careers/ai-deployment-engineer-delhi-india/", note: "Fifteen years of enterprise technical consulting for Roche, Astellas, Tyson Foods and Nomad Foods — running discovery, architecture and delivery with CIO/CFO-level stakeholders across India, UK, US and 14 EU markets — is exactly the customer-leadership muscle this role asks for, now paired with three years of hands-on GenAI: LLM APIs, RAG, multi-agent orchestration (LangGraph, AutoGen, CrewAI) and MCP tool-use in production. I build working prototypes myself in Python (Django/FastAPI) and ship them: my current practice runs production automations — a QuickBooks + n8n collections engine, Cloudflare Workers apps — inside customer environments. Enterprise constraints are home ground after twelve years in SAP landscapes: finance data, security reviews, multinational rollouts. Based between Hyderabad and Bangalore, matching the Bangalore listing and its hybrid cadence." },
  { id: "rs-20261201-2", role: "Forward Deployed Engineer (LLM/GenAI)", company: "Evnek Technologies", segment: "P2", direct: true, url: "https://himalayas.app/companies/evnek-technologies/jobs/forward-deployed-engineer", note: "Client discovery, solution architecture and SOW-shaped delivery are my native mode: fifteen years as a finance-systems consultant and architect (TCS, Wipro; clients Roche, Astellas, Tyson Foods, Nomad Foods) running workshops, scoping engagements and translating process requirements into system designs. The LLM layer is current and hands-on — three years building production GenAI with RAG, retrieval pipelines, vector DBs and multi-agent orchestration (LangGraph, LangChain, AutoGen, CrewAI), plus cloud data platform experience from the SAP BW/Analytics Cloud world. I prototype fast in Python and present to executives without a translator in between. Based in India (Hyderabad/Bangalore), matching the India-only remote listing and comfortably inside the 5–10 year band." },
  { id: "rs-20261201-3", role: "Forward Deployed Engineer", company: "Datacolor.ai", segment: "P2", direct: true, url: "https://datacolor.zohorecruit.com/jobs/Careers/842310000001379001/Forward-Deployed-Engineer?source=RSS", note: "Customer-facing data solutions have been my job for fifteen years: ETL, dimensional modelling and SQL across SAP BW/4HANA, BPC and Analytics Cloud for global manufacturing and pharma clients, plus Python (Pandas) pipelines in my own products. Today I run production data workflows solo — sync, reconciliation and escalation logic over QuickBooks, PostgreSQL and REST APIs via n8n — with the support discipline that comes from owning them live. BigQuery specifics map directly from a decade of warehouse and planning-model design, and I pick up platform syntax fast. Based in India (Hyderabad/Bangalore), matching the India-only remote listing." },
  { id: "rs-20261201-4", role: "Forward Deployed Financial Engineer (US-remote — long shot)", company: "Datarails", segment: "P3", direct: true, url: "https://remotive.com/remote/jobs/artificial-intelligence/forward-deployed-financial-engineer-5961790", note: "An FP&A software company deploying AI into finance teams is the precise intersection of my two careers: twelve years architecting FP&A and planning systems (SAP Analytics Cloud, BPC, FICO) for Roche, Tyson Foods and Nomad Foods, and three years shipping production LLM systems — agent frameworks, MCP tool-use, evals and human-review guardrails — including an accounts-receivable collections engine I run live on QuickBooks + n8n. I write production Python and SQL daily and lead customer engagements from discovery to delivery out of consulting habit. The listing is Remote-US, so this is a long-shot application from India, offered with full US-hours overlap — my Tyson Foods offshore-lead years ran on US time." },
  { id: "rs-20261201-5", role: "Forward Deployed Engineer (US-remote — long shot)", company: "Striim", segment: "P3", direct: true, url: "https://job-boards.greenhouse.io/striiminc/jobs/5105702007", note: "Striim's FDE brief — the primary technical partner to enterprise customers across pre-sales and delivery, moving operational data into analytics platforms — matches a fifteen-year career spent exactly there: SAP ECC/S/4HANA and BW/4HANA landscapes, extraction and ETL pipelines into planning and warehouse models, and architecture ownership for Roche, Tyson Foods and Nomad Foods across US, UK and EU. I exceed the 10-year customer-facing bar, work daily in Python and SQL, and add three years of production AI systems with real-time automation over REST APIs and PostgreSQL. CDC from enterprise databases is adjacent ground I map quickly from years of SAP data work. Remote-US listing, so a long shot from India — offered with full US-hours overlap, as in my Tyson offshore-lead years." },
];
