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

export const SHORTLIST_DATE = '2026-12-07';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261207-1", role: "SAP AI Architect (Hybrid — Hyderabad/Bengaluru/Delhi NCR)", company: "Wipro", segment: "P1", direct: true, url: "https://www.naukri.com/job-listings-sap-ai-architect-wipro-hyderabad-bengaluru-delhi-ncr-10-to-15-years-211026026274", note: "Twelve years architecting SAP finance systems — FICO, BPC, BW-IP and Analytics Cloud (SAC Planning certified, 2023) — sit inside this role's 10+ year band, and the last three add exactly the AI layer it lists: production GenAI with RAG, vector databases, prompt engineering, tool calling and LLM orchestration (LangGraph, LangChain, AutoGen, CrewAI). Python is my daily language (Django, FastAPI, Pandas) with REST APIs and cloud deployment, mapping onto the SAP BTP AI stack this architect owns — AI Core, AI Launchpad, Generative AI Hub, Joule and Joule Studio. I also know Wipro from the inside: as an FP&A transformation architect there (2022–23) I delivered a 14-market SAP Analytics Cloud programme for Nomad Foods, so I'd ramp on day one. Based between Hyderabad and Bangalore, so the hybrid pattern works in either listed city." },
  { id: "rs-20261207-2", role: "Forward Deployed Engineer (India — client-embedded)", company: "Antino", segment: "P1", direct: true, url: "https://jobfound.org/job/antino-is-hiring-for-forward-deployed-engineer-india-5-december-2026", note: "Multi-system enterprise integration in production is my fifteen-year core: SAP ERP landscapes (S/4HANA, ECC, FICO) integrated with planning, BI and third-party systems for Roche, Astellas, Tyson Foods and Nomad Foods — with order-to-cash and procure-to-pay finance flows as home ground. The LLM requirement is current and hands-on: RAG pipelines, AI agents and multi-agent orchestration (LangGraph, LangChain, AutoGen, CrewAI) shipped in production on Python, plus a live QuickBooks + n8n receivables automation I operate solo today. Customer-embedded delivery through go-live and hypercare is how I have always worked, across TCS and Wipro client programmes spanning India, UK, US and 14 EU markets. Based Hyderabad–Bangalore and glad to travel to client sites as needed." },
  { id: "rs-20261207-3", role: "SAP Joule AI Architect (Hyderabad)", company: "opslogic", segment: "P1", direct: true, url: "https://freehire.me/jobs/sap-joule-ai-architect-opslogic-veyw27ie", note: "Roughly twelve years of SAP architecture — FICO, BPC, BW-IP and SAP Analytics Cloud (SAC Planning certified) across S/4HANA and ECC landscapes — put me in this role's 12–15-year band, and three years of production GenAI cover the Joule side: agentic architectures, RAG, MCP/function-calling and multi-agent orchestration (LangGraph, AutoGen, CrewAI) with human-review guardrails, designing against SAP BTP services like AI Core and Generative AI Hub. The compliance context is familiar ground — I delivered SAP planning and consolidation for Astellas Pharma and F. Hoffmann-La Roche, GxP-regulated global pharma, plus Tyson Foods manufacturing. Integrating S/4HANA and non-SAP systems via APIs is daily work in my own AI products. Hyderabad is my home base, so the location is a straight fit." },
  { id: "rs-20261207-4", role: "Deployment Strategist (Remote, India)", company: "Blue Machines AI", segment: "P2", direct: true, url: "https://himalayas.app/companies/blue-machines-ai/jobs/deployment-strategist", note: "Owning enterprise accounts from pilot to production is what I have done for fifteen years — SAP FP&A programmes for Roche, Astellas, Tyson Foods and a 14-market Nomad Foods rollout — always as the technical counterpart who turns a business problem into a scoped delivery with success metrics. The hands-on half matches my current week: I write and debug prompts, read API docs and build agent workflows daily (LangGraph, AutoGen, CrewAI, MCP), and I operate a production automation (QuickBooks + n8n) where diagnosing underperformance from logs and run histories is routine. Stakeholder management with large Indian and multinational enterprises comes from years of India–UK–US programme delivery at TCS and Wipro. Remote-India matches my Hyderabad–Bangalore base exactly." },
  { id: "rs-20261207-5", role: "Forward Deployed Engineer (Bengaluru — hybrid)", company: "HackerRank", segment: "P2", direct: true, url: "https://job-boards.greenhouse.io/hackerrank/jobs/7461142", note: "Customer-facing technical lead is my default setting: fifteen years running discovery, solution design and delivery with enterprise stakeholders (Roche, Astellas, Tyson Foods, Nomad Foods), the last three as a founder shipping full-stack products in Python — Django, FastAPI, REST APIs, PostgreSQL — where integration-heavy, API-first work is the core of the job. I use AI daily to move projects from scoping to live quickly — LLM APIs, RAG, agent orchestration — which is exactly how this role frames the work. Pilots and demos are familiar territory from pre-sales and PoC cycles across my SAP and GenAI years. Bengaluru is one of my two home cities, so the hybrid-plus-customer-travel pattern works as listed." },
];
