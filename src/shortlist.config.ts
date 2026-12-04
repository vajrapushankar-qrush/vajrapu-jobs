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

export const SHORTLIST_DATE = '2026-12-05';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261205-1", role: "Forward Deployed Engineer (Remote, India)", company: "Certa", segment: "P2", direct: true, url: "https://wellfound.com/jobs/4640030-forward-deployed-engineer", note: "Certa's FDE loop — discovery with Fortune 500 compliance, procurement and finance teams, then configuring, integrating and shipping the workflows yourself through SIT, UAT, cutover and hypercare — is how I have delivered for fifteen years across SAP FICO, BPC and Analytics Cloud programmes for Roche, Astellas, Tyson Foods and Nomad Foods. The required production-LLM depth is my last three years: prompt pipelines, RAG and multi-agent workflows (LangGraph, LangChain, AutoGen, CrewAI) with human-review guardrails and systematic evaluation, shipped in my own SaaS products and client automations. REST APIs, JSON, webhooks, data mapping and Python/JavaScript scripting are daily tools — a live accounts-receivable engine I operate on QuickBooks + n8n runs on exactly that stack. India-based (Hyderabad/Bangalore), matching the India listing at a remote-first company." },
  { id: "rs-20261205-2", role: "Forward Deployed Engineer — India (Remote)", company: "LiteLLM", segment: "P2", direct: true, url: "https://www.ycombinator.com/companies/litellm/jobs/8ya5TlZ-forward-deployed-engineer-india", note: "LiteLLM is the layer I work in daily: three years of production GenAI across multi-provider LLM APIs — OpenAI-format integrations, routing, fallbacks, cost and rate-limit handling — inside Python (FastAPI/Django) stacks, which is precisely the gateway problem LiteLLM solves for its enterprise users. Forward-deployed is my current operating mode as a founder-operator: I ship and run LLM, RAG and multi-agent systems (LangGraph, LangChain, AutoGen, CrewAI, MCP) end to end, including debugging inside customer environments with human-review guardrails. Fifteen years of enterprise delivery for Roche, Astellas, Tyson Foods and Nomad Foods means I hold the customer conversation as comfortably as the proxy config. India-based, matching the India-targeted remote role." },
  { id: "rs-20261205-3", role: "Deployment Strategist (India, Remote)", company: "Atlan", segment: "P2", direct: true, url: "https://jobs.lever.co/atlan/fcbd7503-0dec-4207-a19c-7bf0be6cfe8f", note: "I am the data-practitioner-turned-consultant this role asks for: fifteen years architecting finance data and analytics platforms — SAP BPC, BW and a 14-market SAP Analytics Cloud transformation at Wipro — delivered customer-facing throughout, from CDO/CIO/CFO sponsors to the analysts living in the models daily. Owning onboarding, adoption, QBRs and expansion for an enterprise data platform is what an FP&A-systems transformation lead does, under different column headings. Three years of hands-on GenAI (LLM, RAG and multi-agent workflows over PostgreSQL and REST stacks) means I also speak Atlan's metadata-plus-AI roadmap from the build side. India-based, matching the India, Remote listing." },
  { id: "rs-20261205-4", role: "Forward Deployed Engineer & Agentic Workflow Engineer (US-remote — long shot)", company: "CrossCountry Consulting", segment: "P3", direct: true, url: "https://jobs.lever.co/crosscountry-consulting/6a386d56-fd29-4c6d-9bd9-3491464ca68e", note: "This role pairs the two halves of my CV: fifteen years of enterprise finance — month-end close, variance analysis, AR/AP and FP&A across SAP FICO, BPC and Analytics Cloud for Roche, Astellas, Tyson Foods and Nomad Foods — and three years building production multi-agent systems in LangGraph, AutoGen and CrewAI with human-in-the-loop checkpoints and MCP/REST connectors on Python/FastAPI. I already run agentic finance automation against a live ERP: an accounts-receivable engine on QuickBooks + n8n with escalation, stop-on-payment and reconciliation logic. A decade inside ERP and EPM data schemas plus SOX-aware, controls-first delivery is exactly the connector-and-auditability work the Jumpstart deployments describe. India-based with standing US-hours overlap from my India/US Tyson Foods years — applying despite the US listing because this is the exact intersection I work at." },
  { id: "rs-20261205-5", role: "Forward Deployed Engineer, Finance Solutions (USA-only — long shot)", company: "Preql AI", segment: "P3", direct: true, url: "https://remotive.com/remote/jobs/finance/forward-deployed-engineer-finance-solutions-5499130", note: "Preql's bar — someone who has actually modeled a chart of accounts, an allocation and a close process — is my entire career: fifteen years in SAP FICO, BPC and Analytics Cloud building GL and cost-center hierarchies, allocations, consolidations and driver-based planning for Roche, Astellas, Tyson Foods and Nomad Foods. Deep SQL and production Python are daily tools (PostgreSQL, Pandas, FastAPI), on top of a decade of dimensional modelling and ETL from BW and planning-system work, with ERP familiarity spanning SAP S/4HANA, ECC and Business One plus a live QuickBooks integration I operate today. Three years of shipped GenAI — RAG, agents, evaluation frameworks — is where finance-data tooling like Preql's is heading. India-based (UTC+5:30) with long US-hours collaboration from my India/US Tyson Foods years, applying despite the USA-only listing because the finance-data overlap is one-to-one." },
];
