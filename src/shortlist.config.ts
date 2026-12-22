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

export const SHORTLIST_DATE = '2026-12-23';
export const SHORTLIST: ShortlistRole[] = [
  {"id": "rs-20261223-1", "role": "Lead Solutions Architect (Bangalore \u2014 Services; Oracle-first ERP extraction brief; aggregator cache ~2w old \u2014 confirm open)", "company": "Celonis", "segment": "P1", "direct": true, "url": "https://job-boards.greenhouse.io/celonis/jobs/8037525003", "note": "Fifteen years of customer-facing enterprise delivery \u2014 functional consultant to architect across SAP FICO, BPC, BW and SAP Analytics Cloud for Roche, Astellas, Tyson Foods and Nomad Foods \u2014 is exactly the implementation leadership this role asks for, and ERP source-system data is home ground after twelve years of extracting, modelling and reconciling finance data out of SAP landscapes with SQL. Daily Python, REST/OData integration and dimensional modelling come from the production systems I build and operate solo today, with three years of applied GenAI (RAG, multi-agent orchestration, MCP) on top. My ERP depth is SAP-side \u2014 the role's Oracle-specific stack I would close fast, and process mining's extraction and reconciliation problems are ones I have lived from inside the ERP. Bangalore-based, matching the listed location."},
  {"id": "rs-20261223-2", "role": "Lead Forward Deployed Engineer (Bangalore/Pune \u2014 remote-eligible per one board, hybrid per another; added ~17 Dec)", "company": "Snowflake", "segment": "P2", "direct": true, "url": "https://jobs.ashbyhq.com/snowflake/ed2af114-3dd7-4f9d-8c26-24dd4b26a754", "note": "Fifteen years turning enterprise data and finance systems into delivered outcomes for named customers \u2014 SAP BW, BPC and SAP Analytics Cloud architect for Roche, Tyson Foods and Nomad Foods \u2014 with SQL and dimensional modelling in daily use since 2010. Three years of production GenAI built end to end and solo: RAG pipelines, multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP tool-use and human-review guardrails on Python/FastAPI with cloud deployment. Customer-embedded delivery is my default mode \u2014 discovery, build, integration and production support across India, UK, US and 14 EU markets. Based in Bangalore, matching the Bangalore/Pune listing."},
  {"id": "rs-20261223-3", "role": "Forward Deployed Engineer \u2014 Product & Platform Engineering (Bengaluru \u2014 client-embedded; posted ~3 Dec; Dec-4 snapshot \u2014 confirm open)", "company": "Genpact", "segment": "P2", "direct": true, "url": "https://freehire.me/jobs/forward-deployed-engineer-product-platform-engineering-genpact-5rvxbz5w", "note": "Client-facing, deployment-heavy engineering is my current day job: production conversational and agentic AI workflows \u2014 LLM API integration, webhook/REST plumbing, escalation logic and human-review guardrails \u2014 built and operated solo for paying customers, including an accounts-receivable automation on QuickBooks Online + n8n. Python and JavaScript/TypeScript daily. Twelve years deploying SAP finance systems into regulated global enterprises (Roche and Astellas in pharma, Tyson and Nomad in food) is precisely the audit-intensive environment this role names, with governance and stakeholder management built in. Bengaluru-based and used to embedding with client teams through go-live; my depth is agent frameworks and APIs rather than a named CCaaS suite, which I would close quickly."},
  {"id": "rs-20261223-4", "role": "Senior Forward Deployed Engineer \u2013 AI Architect (Remote \u2014 US only \u2014 long shot; listed 19 Dec; $257\u2013333K)", "company": "Dell Technologies", "segment": "P3", "direct": true, "url": "https://himalayas.app/companies/dell/jobs/senior-forward-deployed-engineer-ai-architect", "note": "Fifteen years of enterprise architecture in the data and finance stack \u2014 SAP BW/4HANA, BPC and SAP Analytics Cloud architectures for global manufacturers \u2014 with three years of hands-on GenAI on top: RAG, vector retrieval, multi-agent orchestration and MCP tool-use running in production. Proof-of-value engagements with defined gates have been my consulting life since 2015, from predictive-planning PoCs at Tyson Foods to an SAC transformation delivered across 14 international markets for Nomad Foods. A career in regulated, hybrid and on-prem enterprise landscapes covers the environments this role architects for. The listing is US-remote, so this is a long shot on location \u2014 applying on strength of fit, with reliable US-hours overlap from IST evenings."},
  {"id": "rs-20261223-5", "role": "AI Forward Deployed Engineer (Remote \u2014 USA only \u2014 long shot; ~5 days old; $147.7\u2013215K)", "company": "RingCentral", "segment": "P3", "direct": true, "url": "https://remotive.com/remote/jobs/artificial-intelligence/ai-forward-deployed-engineer-4961489", "note": "The 8+ years of customer-facing technical work is covered twice over: fifteen years from functional consultant to architect, presenting to CFO-level stakeholders across India, UK, US and 14 EU markets. The technical bar is my current stack \u2014 LLM APIs, RAG, vector databases and agent orchestration (LangGraph, AutoGen, CrewAI) in production systems I built and operate solo, with human-review guardrails and evaluation discipline. Twelve years in SAP finance landscapes adds the enterprise-workflow context where AI deployments succeed or stall. US-only listing, so a long shot on location \u2014 IST evenings give dependable US-morning overlap."},
];
