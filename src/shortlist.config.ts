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

export const SHORTLIST_DATE = '2026-12-26';
export const SHORTLIST: ShortlistRole[] = [
  {"id":"rs-20261226-1","role":"SAP Joule AI \u2014 Solution Architecture (Hybrid \u2014 Kolkata/Pune/Bengaluru, day shift, no travel; posted 1 Dec; live per 8 Dec aggregator copy \u2014 Cognizant careers page blocks bots, confirm on open)","company":"Cognizant","segment":"P1","direct":true,"url":"https://careers.cognizant.com/global-en/jobs/00070129621/sap-joule-ai/","note":"Twelve years architecting SAP finance landscapes \u2014 FICO, BPC, BW/4HANA and SAP Analytics Cloud on S/4HANA and ECC for Roche, Astellas, Tyson Foods and Nomad Foods \u2014 now paired with three years of production GenAI: LLM integration, RAG, multi-agent orchestration (LangGraph, AutoGen, CrewAI) and MCP tool-use. Designing end-to-end Joule architectures and reusable Joule Studio patterns sits exactly at that intersection: SAP functional architecture depth plus hands-on agentic-AI delivery. Integrating Joule with SAP and non-SAP systems is home ground \u2014 my own products wire LLM workflows into ERPs and CRMs through REST/OData APIs, with observability and human-review guardrails built in. SAC Planning certified (2023), with stakeholder-facing architecture across India, UK, US and 14 EU markets."},
  {"id":"rs-20261226-2","role":"AI Engineer (Remote \u2014 India; stablecoin-native banking/spend platform; listing live as of 24 Dec)","company":"Jeeves","segment":"P1","direct":true,"url":"https://jobs.lever.co/tryjeeves/ded9e04e-f18e-4d4c-ae43-4b7882c6200b","note":"The posting's core features are literally my current production work: I built and operate an accounts-receivable automation on QuickBooks Online + n8n \u2014 reminder escalation, stop-on-payment, reconciliation \u2014 plus LLM-powered SaaS with RAG, vector retrieval, tool calling and human-in-the-loop review for high-value financial actions, solo and end to end. Five-plus years of production engineering on Python (Django/FastAPI), PostgreSQL and cloud, with three years of applied LLM work on OpenAI and Anthropic APIs. Twelve prior years in enterprise finance systems (SAP FICO, BPC, SAC for Tyson Foods, Nomad Foods, Roche) mean spend categorization, document extraction, reconciliation and financial Q&A come with domain depth, not just model skills. Based in India, matching the remote-India listing."},
  {"id":"rs-20261226-3","role":"Solutions Architect (Bengaluru \u2014 arrangement unstated; listing marked New; 4\u20138 yrs asked \u2014 pitch the seniority as depth)","company":"Enterpret","segment":"P2","direct":true,"url":"https://job-boards.greenhouse.io/enterpret/jobs/7572392003","note":"Owning technical success from evaluation through first API call to stable data ingestion is my default mode: fifteen years of customer-embedded enterprise delivery (SAP finance systems for Roche, Astellas, Tyson Foods and Nomad Foods) plus three years building and operating production LLM systems solo. Customer-specific integrations and POCs are home ground \u2014 my own products run on REST APIs, webhooks and event-driven pipelines into CRMs and ERPs. Full-stack and close to the data: Python (Django/FastAPI), PostgreSQL, SQL-heavy modelling, React/Next.js. Based in Bangalore, matching the Bengaluru listing."},
  {"id":"rs-20261226-4","role":"Applied AI Engineer (Remote \u2014 must be based in India; employer-posted on Peerlist, no date shown; SE-Asian insurance/fintech)","company":"BJAK","segment":"P2","direct":true,"url":"https://peerlist.io/company/bjak_my/careers/applied-ai-engineer/jobh6a76m6nodara9fr8pl8jgq8glk","note":"Three years building exactly this: AI agents and LLM apps with RAG, tool calling, evaluations and guardrails, shipped into production finance workflows \u2014 my accounts-receivable engine on QuickBooks Online + n8n enforces stop-on-payment and reconciliation with human-review gates. Python and JavaScript/TypeScript daily (Django/FastAPI, React/Next.js), with multi-agent orchestration across LangGraph, AutoGen, CrewAI and MCP. Twelve prior years in enterprise finance systems add the risk, operations and compliance context that KYC and onboarding automation needs. Based in India, matching the remote-India requirement."},
  {"id":"rs-20261226-5","role":"Forward Deployed Engineer (FDE) \u2014 Technology (Remote \u2014 Worldwide per listing; via Remotive; nearshore staffing firm, teams LatAm-heavy \u2014 India eligibility worth confirming on apply)","company":"Truelogic","segment":"P2","direct":false,"url":"https://remotive.com/remote/jobs/software-development/forward-deployed-engineer-fde-technology-4286189","note":"I ship production web applications end to end \u2014 React/Next.js frontends over Python (Django/FastAPI) and PostgreSQL, deployed to cloud with CI/CD \u2014 and I debug across the whole chain, from build tooling to API integration. LLMs and AI-assisted development are daily practice: three years of prompt engineering, RAG and agent orchestration (LangGraph, AutoGen, CrewAI, MCP) in systems I build and run solo. Fifteen years of client-facing delivery for US, UK and EU enterprises (Roche, Astellas, Tyson Foods, Nomad Foods) covers the customer-embedded working style an FDE needs, with full flexibility on time-zone overlap."},
];
