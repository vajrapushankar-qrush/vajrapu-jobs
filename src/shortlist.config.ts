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

export const SHORTLIST_DATE = '2026-11-30';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261130-1", role: "Software Engineer - Forward Deployed Engineer (Enterprise AI Solutions)", company: "Resilinc", segment: "P1", direct: true, url: "https://remotive.com/remote/jobs/software-development/software-engineer-forward-deployed-engineer-enterprise-ai-solutions-4627759", note: "Resilinc's FDE brief — Python-first enterprise deployments wiring ERP, Snowflake and API integrations with agentic AI extensions — is my working week: I run production automations for clients end to end (a QuickBooks + n8n collections engine with data sync, reminder escalation, stop-on-payment and reconciliation) and build with LangChain/LangGraph-style orchestration daily. Supply chain risk is familiar ground too: I led demand and commodity forecasting on SAP planning platforms for Tyson Foods and architected Nomad Foods' 14-market FP&A transformation covering working-capital and commodity models. Fifteen years inside enterprise data landscapes (S/4HANA, ECC, BW, SAP Analytics Cloud) mean customer ERP integrations hold no surprises, and I lead discovery and deployment conversations myself. Based in Bangalore, matching the remote-India listing." },
  { id: "rs-20261130-2", role: "Senior Forward Deployed Engineer - Flow", company: "ServiceNow", segment: "P2", direct: true, url: "https://careers.servicenow.com/jobs/744000160945049/senior-forward-deployed-engineer-flow/", note: "Flow's FDE work — standing up SSO and integrations, wiring natural-language automations across systems like Workday, Teams and Jira, grounding AI answers in enterprise document sources, and getting a new customer to production in a day — mirrors what I ship solo today: production n8n automations over QuickBooks, email and REST APIs with guardrails, logging and reconciliation, plus RAG and retrieval workflows in my own GenAI products. The 4+ years of customer-facing technical delivery asked for, I bring many times over: fifteen years as a finance-systems consultant and architect for Roche, Astellas, Tyson Foods and Nomad Foods, running discovery, integration design and first-line triage with enterprise IT and security teams. REST APIs, webhooks, scripting and prompt design are daily tools. I am based in Hyderabad, the listed location, and set up for the flexible/remote persona." },
  { id: "rs-20261130-3", role: "Forward Deployed Engineer", company: "Holistic AI", segment: "P2", direct: true, url: "https://himalayas.app/companies/holistic-ai/jobs/forward-deployed-engineer-bangalore-india-7884264484", note: "Implementing an enterprise platform for pilots and production — translating customer requirements into configurations, integration patterns and runbooks — is the shape of my whole career: twelve years configuring SAP FICO, BPC and Analytics Cloud for Roche, Astellas, Tyson Foods and Nomad Foods, then three years deploying my own LLM products with human-review guardrails, which makes AI governance a lived concern rather than a buzzword. I work hands-on with APIs, integrations and backend troubleshooting in Python and SQL, and I document runbooks as I go. Enterprise workshops and executive communication are routine from architect roles across India, UK, US and 14 EU markets. Bangalore-based, matching the India-only remote listing." },
  { id: "rs-20261130-4", role: "Field Engineer - India", company: "Cursor (Anysphere)", segment: "P2", direct: true, url: "https://cursor.com/careers/field-engineer-india", note: "I run my entire product company on AI coding tools every day — shipping Django, FastAPI and React/Next.js products solo with agentic workflows, evals and prompt iteration — so demos, workshops and context-configuration conversations with engineering teams come from practice, not slides. Technical discovery and proof-of-concept leadership with enterprise audiences is my Wipro and TCS muscle: I ran discovery, demos and value cases for CFO/CIO-level stakeholders across 14 international markets on the Nomad Foods SAC transformation. I pair that with fifteen years of enterprise-software delivery and three years of production GenAI (RAG, multi-agent orchestration, MCP tool-use). Based in Bangalore, matching the Bengaluru/Delhi/Mumbai listing, and glad to travel to customers." },
  { id: "rs-20261130-5", role: "Forward Deployed Engineer (US-remote — long shot)", company: "Alteryx", segment: "P3", direct: true, url: "https://himalayas.app/companies/alteryx/jobs/forward-deployed-engineer", note: "The posting asks for the rare pairing it names outright — finance and enterprise business-process expertise plus AI-enabled applications that survive beyond demos — and that is my exact profile: twelve years architecting FP&A and planning systems (SAP Analytics Cloud, BPC, FICO) for Roche, Tyson Foods and Nomad Foods, then three years building production AI applications with data grounding, evaluation loops, failure handling and access controls, run live for paying customers. I exceed the 7-year bar roughly twice over, work in Python and SQL daily across cloud data platforms, and scope engagements to measurable acceptance criteria out of consulting habit. The listing is Remote-US, so this is a long-shot application from India, offered with full US-hours overlap — my Tyson Foods offshore-lead years ran on US time." },
];
