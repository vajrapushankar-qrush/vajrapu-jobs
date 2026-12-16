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

export const SHORTLIST_DATE = '2026-12-17';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261217-1", role: "FDE AI Engineer (Bengaluru)", company: "Capco", segment: "P1", direct: true, url: "https://job-boards.greenhouse.io/capco/jobs/8118888", note: "Capco's banking and payments clients live in the world I come from: fifteen years in enterprise finance systems — SAP FICO, BPC and SAP Analytics Cloud FP&A for Roche, Astellas, Tyson Foods and a 14-market Nomad Foods transformation — before three years building production GenAI end to end. My hands-on stack is this JD almost line for line: advanced Python (Django/FastAPI, Pandas), LangChain, RAG and prompt engineering, agentic frameworks (LangGraph, AutoGen, CrewAI) and MCP tool-use, shipped full-stack with React/Next.js, SQL and cloud CI/CD. I operate what I build — a production receivables automation on QuickBooks + n8n with human-review guardrails — so client-facing delivery, not demos, is my default mode. Bengaluru is one of my two base cities." },
  { id: "rs-20261217-2", role: "Applied AI Architect — Global Customers (Bengaluru)", company: "Anthropic", segment: "P2", direct: true, url: "https://boards.greenhouse.io/anthropic/jobs/5461252008", note: "Fifteen years in exactly this seat — the technical advisor between enterprise stakeholders and the build: SAP FP&A architect on a 14-market Nomad Foods transformation, offshore lead for Tyson Foods' US planning systems, functional consultant to Roche and Astellas. The last three years I have built production LLM systems myself: RAG and retrieval workflows, multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP integrations and evaluation-with-guardrails loops, in Python, on my own SaaS and client automations — Claude's API included, daily. I have run discovery-to-deployment cycles with C-suite and engineering audiences across India, the UK, the US and 14 EU markets, and I am based in Bengaluru/Hyderabad with India/APAC travel an easy yes." },
  { id: "rs-20261217-3", role: "Manager, Applied AI — India (Bengaluru — onsite)", company: "Sycamore", segment: "P2", direct: true, url: "https://fdejobsboard.com/jobs/sycamore-india-manager-applied-ai-bengaluru/", note: "I have done both halves of this role: led offshore delivery teams for Tyson Foods' US FP&A systems and stakeholder programmes across 14 Nomad Foods markets, and — for the last three years — built agentic systems hands-on: LLM apps with RAG, multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP tool integrations and human-review guardrails, shipped and operated in production solo. Fifteen years with Fortune-500-scale enterprises (Tyson, Roche, Astellas, Nomad Foods) means discovery, solution design and executive ownership are muscle memory. Building an Applied AI/FDE function in Bengaluru from playbook to team is the exact intersection of my management track and my current builder's practice." },
  { id: "rs-20261217-4", role: "Forward Deployed Engineer, Frontier Engineering (Bangalore — remote, ~25% customer onsite)", company: "Snowflake", segment: "P2", direct: true, url: "https://jobs.ashbyhq.com/snowflake/a276eb40-644b-4384-9d9a-bae1c263baa6/application", note: "I build and productionise LLM applications end to end today: RAG and agentic workflows (LangGraph, AutoGen, CrewAI), MCP tool-use, human-review guardrails and monitoring, on automations I operate solo — including a production receivables engine on QuickBooks + n8n with stop-on-payment logic and reconciliation. Python and SQL are my daily languages, backed by twelve years of enterprise data and planning systems (SAP BW, BPC, Analytics Cloud; dimensional modelling and ETL for Tyson, Nomad Foods, Roche), so a customer's warehouse, finance data and governance constraints read as home ground. I have been the embedded technical partner to customer data and finance teams my whole career, and I am Bangalore-based for the onsite share." },
  { id: "rs-20261217-5", role: "Deployment Engineer (Bengaluru — onsite)", company: "Sarvam AI", segment: "P2", direct: true, url: "https://www.sarvam.ai/careers/jobs/d2d593e6-be5a-4431-b1fa-86f18d1c7edf", note: "Fifteen years of walking enterprise IT, security and finance teams through installs, cutovers and go-lives — SAP programmes for Tyson Foods, Roche, Astellas and 14 Nomad Foods markets — plus three years running production AI solo: LLM services, RAG pipelines and agent workflows with the deployment plumbing (Docker, CI/CD, PostgreSQL, cloud and Cloudflare Workers) behind my own SaaS. I turn manual steps into runbooks and code by habit, and I have led and coached offshore teams before (Tyson US), which the hire-and-lead side of this role asks for. I am Bengaluru/Hyderabad-based, fluent in English, Hindi and Telugu, and fine with 25-40% customer-site travel." },
];
