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

export const SHORTLIST_DATE = '2026-12-21';
export const SHORTLIST: ShortlistRole[] = [
  { "id": "rs-20261221-1", "role": "Forward Deployed Solution Strategist \u2014 India (Remote; posted 8 Oct, still listed \u2014 verify open on Ashby)", "company": "Lyric", "segment": "P1", "direct": true, "url": "https://jobs.ashbyhq.com/lyric/3a920de5-a2c8-44b3-aff7-ce444a51b495", "note": "Fifteen years building enterprise planning and forecasting systems: demand and commodity forecasting plus predictive-planning PoCs for Tyson Foods, and a 14-market FP&A transformation on SAP Analytics Cloud for Nomad Foods spanning P&L, workforce, cash and commodity planning. On top of that, three years of production AI as a solo builder \u2014 Python end to end, ML foundations, LLM/RAG and multi-agent orchestration shipped to paying customers with evaluation and human-review guardrails. Leading India-based delivery against US/UK executive stakeholders is long practice: offshore lead at Tyson Foods, architect at Wipro, and the customer-workshop motion this practice-building role centres on. Hyderabad/Bangalore-based and fully remote in India, as the role asks." },
  { "id": "rs-20261221-2", "role": "Manager, Applied AI Architect (India) (Bangalore \u2014 Remote)", "company": "OpenAI", "segment": "P2", "direct": true, "url": "https://openai.com/careers/manager-applied-ai-architect-(india)-bangalore-remote/", "note": "Ten-plus years in customer-facing technical roles at enterprise depth: SAP finance-systems architect for Roche, Astellas, Tyson Foods and Nomad Foods, carrying global organisations from technical evaluation through production adoption across India, UK, US and 14 EU markets. People leadership runs through it \u2014 offshore delivery lead at Tyson Foods, senior manager running ERP delivery teams earlier, and architect-level coaching at Wipro and TCS. Three years of hands-on GenAI in production: LLM APIs, RAG, multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP tool-use and evaluation with human-review guardrails, built and operated solo for real customers. Bangalore-based for this remote-India role, with years of CXO-level communication behind the executive conversations it demands." },
  { "id": "rs-20261221-3", "role": "Applied AI Architect (Delhi/Mumbai/Bangalore \u2014 page header says Remote, body says hybrid 3 d/wk)", "company": "OpenAI", "segment": "P2", "direct": true, "url": "https://openai.com/careers/applied-ai-architect-delhi-india/", "note": "Customer-facing technical work is my whole career: fifteen years as functional consultant then architect deploying finance platforms (SAP FICO, BPC, SAP Analytics Cloud) into Roche, Astellas, Tyson Foods and Nomad Foods, from evaluation through production adoption. Three years of applied GenAI on top \u2014 LLM APIs, RAG and retrieval pipelines, agentic workflows with MCP/tool-use, and evaluation with human-review guardrails, all running in production for real customers, including an accounts-receivable automation on QuickBooks + n8n. Strong architecture foundations in APIs, data integration and security, with daily Python; I prototype fast and demo to executives. Bangalore works as my base among the listed hubs." },
  { "id": "rs-20261221-4", "role": "Partner Solutions Architect \u2014 India (Remote-first within India; ~20\u201330% India/APJ travel)", "company": "ClickHouse", "segment": "P2", "direct": true, "url": "https://job-boards.greenhouse.io/clickhouse/jobs/6029800004", "note": "Fifteen years architecting enterprise data and analytics platforms \u2014 SAP BW/4HANA, BPC and SAP Analytics Cloud, with dimensional modelling, ETL and strong daily SQL (PostgreSQL, MySQL) \u2014 delivered through discovery workshops, PoCs and enablement alongside SI and client teams across India, UK, US and EU. Hands-on AWS and Azure, and I run my own production systems today: Cloudflare Workers products and an accounts-receivable engine on QuickBooks + n8n, so TCO stories, playbooks and train-the-trainer sessions are familiar ground. Three years of applied GenAI (RAG, vector databases, agent orchestration) covers the AI-workloads playbook the role names. Based in Hyderabad/Bangalore, remote within India, and the 20\u201330% APJ travel is workable." },
  { "id": "rs-20261221-5", "role": "Forward Deployed Engineer (India \u2014 Mumbai/Bangalore, onsite)", "company": "Wonderful", "segment": "P2", "direct": true, "url": "https://jobs.ashbyhq.com/wonderful/486126ff-8df1-485c-b136-f221968b4559", "note": "Five-plus years of production engineering and system design, comfortably: I architect and operate full-stack products solo \u2014 Python (Django, FastAPI) on PostgreSQL, React/Next.js, cloud deployment \u2014 after twelve years integrating SAP finance systems into enterprise landscapes. Building AI agents that plug into customer tools and data is my daily work: multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP/tool-use, RAG, and LLM evaluation with human-review guardrails, shipped for paying customers including an accounts-receivable agent on QuickBooks Online + n8n. APIs, integrations and data flows across distributed systems are exactly the muscle from fifteen years of enterprise delivery, and client-facing confidence comes from presenting to stakeholders across India, UK, US and EU. Bangalore suits me as the base city." },
];
