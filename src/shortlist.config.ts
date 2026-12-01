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

export const SHORTLIST_DATE = '2026-12-02';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261202-1", role: "Forward Deployed Architect II (Hyderabad)", company: "HighRadius", segment: "P1", direct: true, url: "https://www.highradius.com/about/careers-list/?gh_jid=7811494003", note: "Order-to-cash and the CFO's office are my home domain: twelve years architecting SAP FICO, BPC and Analytics Cloud planning systems for Roche, Astellas, Tyson Foods and Nomad Foods, with finance-process design (AP/AR, month-end, forecasting) throughout. I also run finance automation live today — an accounts-receivable dunning engine I built on QuickBooks + n8n (reminder escalation, stop-on-payment, reconciliation) operating in a customer environment, which is exactly the problem space HighRadius automates. Fifteen years of professional-services delivery — discovery workshops, solution design as the client's main point of contact, multinational rollouts across US, UK and 14 EU markets — clear the solutioning bar several times over. Based in Hyderabad, matching the listing." },
  { id: "rs-20261202-2", role: "Mgr, Forward Deployed Engineer (Hyderabad — JJT India Capability Center)", company: "Johnson & Johnson", segment: "P2", direct: true, url: "https://www.careers.jnj.com/en/jobs/r-090593/mgr-forward-deployed-engineer/", note: "Pharma enterprise systems are where I grew up professionally: four years at TCS delivering finance systems for F. Hoffmann-La Roche and Astellas Pharma, inside exactly the validated, global-stakeholder environment this role names — and the posting calls pharma experience highly preferred. The GenAI stack asked for is my daily toolkit: three years building production LLM systems with RAG, vector search and multi-agent orchestration (LangGraph, LangChain, AutoGen, CrewAI), MCP tool-use and human-review guardrails, shipped as working products on cloud infrastructure. I have led distributed teams before (offshore lead for Tyson Foods' FP&A systems, 2019–22) and spent fifteen years translating business, product and domain stakeholders into architecture — the forward-deployed, embedded model is how I have always worked. Hyderabad-based already, matching the JJT India Capability Center location." },
  { id: "rs-20261202-3", role: "Staff Forward Deployed AI Engineer (Bengaluru — hybrid, customer-site weeks)", company: "MongoDB", segment: "P2", direct: true, url: "https://www.mongodb.com/careers/job/?gh_jid=8304154", note: "Fifteen years as a professional-services consultant and architect embedded with enterprise clients — Roche, Astellas, Tyson Foods, Nomad Foods — is precisely the field profile asked for, including POC-led delivery and rollouts across 14 international markets. Legacy estates are familiar ground: SAP ECC-to-S/4HANA and BW-to-Analytics-Cloud migrations are application modernization at enterprise scale, built over deep SQL and enterprise data layers (PostgreSQL, MySQL, SAP BW). For the GenAI leg, I have spent three years building LLM-powered products and tooling — RAG, multi-agent orchestration, MCP/function-calling — in production Python (Django, FastAPI). Based between Hyderabad and Bangalore, comfortable with the hybrid model and the monthly customer-site cadence." },
  { id: "rs-20261202-4", role: "Senior Technical Consultant — AI Platform Engineer (Remote, India)", company: "AHEAD", segment: "P2", direct: true, url: "https://remotive.com/remote/jobs/artificial-intelligence/senior-technical-consultant-ai-platform-engineer-5964215", note: "Fifteen years of enterprise IT consulting (TCS, Wipro — clients Roche, Astellas, Tyson Foods, Nomad Foods) covers the customer-workshop, pre-sales and proposal muscle this role leads with, and comfortably clears the 8-year bar. On the platform side I design, ship and operate cloud systems end to end today: Python (Django, FastAPI) services, PostgreSQL, REST integrations and CI/CD on cloud infrastructure, including production automations — a QuickBooks + n8n collections engine, Cloudflare Workers apps — running in customer environments. LLMs, RAG, vector search and agent frameworks (LangGraph, LangChain, AutoGen, CrewAI) plus MCP are my core three-year applied-AI practice, with daily working use of AI coding assistants and agentic tools. The remote-India listing matches my Hyderabad/Bangalore base." },
  { id: "rs-20261202-5", role: "Senior Technical Consultant — AI Security (Remote, India)", company: "AHEAD", segment: "P2", direct: true, url: "https://jobs.lever.co/thinkahead/9d35809a-47ff-4cc3-934c-3367a66a558f", note: "My route into this role is the AI-engineering and solutions-consulting track the listing explicitly accepts: three years building and operating production LLM applications — RAG pipelines, vector search, multi-agent orchestration, MCP tool-use — with the controls that make them deployable: human-review checkpoints, prompt evaluation, and hard stop conditions in a live financial automation. Fifteen years of enterprise consulting for pharma and food multinationals (Roche, Astellas, Tyson Foods, Nomad Foods) built the customer-facing discipline, working inside strict change-control and compliance regimes. Python, REST APIs and cloud deployment are daily tools, and I integrate OpenAI and Anthropic models in production. The remote-India listing matches my Hyderabad/Bangalore base." },
];
