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

export const SHORTLIST_DATE = '2026-12-13';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261213-1", role: "Forward Deployed Data Scientist (Bangalore — remote per listing)", company: "SAP", segment: "P1", direct: true, url: "https://jobs.smartrecruiters.com/SAPITBusinessSysteme/744000164960640-forward-deployed-data-scientist", note: "Twelve years inside SAP data landscapes — S/4HANA, FICO, BW, BPC and SAP Analytics Cloud (SAC Planning certified 2023) — is exactly the advantage this role names, built architecting FP&A systems for Roche, Tyson Foods and a 14-market Nomad Foods transformation. The last three years I build applied GenAI hands-on and in production: RAG with embeddings and vector search, LangChain/LangGraph and multi-agent orchestration, prompt evaluation and human-review guardrails. Classical ML is covered too: Python, SQL, Pandas and scikit-learn, with forecasting and predictive-planning PoCs delivered for enterprise FP&A (demand and commodity forecasting at Tyson Foods). Customer-embedded delivery has been my default mode for 15 years, inside enterprise teams across India, the UK, the US and 14 European markets." },
  { id: "rs-20261213-2", role: "SAP Generative AI Solutions Architect — Manager/Sr Manager (Pan India, hybrid; posted 19 Nov — confirm still open)", company: "ARA Resources (for a global professional-services client)", segment: "P1", direct: false, url: "https://freehire.me/jobs/sap-generative-ai-solutions-architect-ara-resources-pvt-ltd-zd4ts4fd", note: "Fifteen years in SAP enterprise landscapes (FICO, BPC, BW, SAP Analytics Cloud — SAC Planning certified 2023) with the last three building GenAI in production: RAG pipelines with embeddings, chunking and vector search, agentic systems on LangGraph and CrewAI, and LLM API integration with prompt evaluation and guardrails — the exact stack this JD lists. I architected a 14-market FP&A transformation on SAC at Wipro (Nomad Foods), so enterprise-scale SAP delivery, stakeholder workshops and clean-core thinking are home ground. Python APIs and ETL pipelines are my daily stack (Django/FastAPI, PostgreSQL, Pandas). At 15 years I sit inside the 12–20 year window the Manager/Senior Manager grade asks for." },
  { id: "rs-20261213-3", role: "Forward Deployed Engineer (Remote — India)", company: "CrewAI", segment: "P2", direct: true, url: "https://apply.workable.com/crewai/j/4ECF2B97E3", note: "I build and ship multi-agent systems on CrewAI itself — it is one of the orchestration frameworks (with LangGraph and AutoGen) I run in production at my own venture, designing agent teams, custom Python tools and the API and data-pipeline integrations around them. Customer-facing technical work is my trade: 15 years of discovery workshops, solution design and delivery ownership with enterprise clients (Roche, Tyson Foods, a 14-market Nomad Foods FP&A programme) — the Solutions/Technical-Consultant background the role asks for. Strong Python with REST APIs and system integrations is my daily stack, including a production QuickBooks + n8n automation I operate for clients end to end. Remote India fits my Hyderabad/Bangalore base, and my evenings are already structured around US/EU customer time zones." },
  { id: "rs-20261213-4", role: "Forward Deployed Engineer (Remote — Worldwide)", company: "Numentica LLC", segment: "P2", direct: true, url: "https://remotive.com/remote/jobs/artificial-intelligence/forward-deployed-engineer-6721864", note: "Turning enterprise workflows into production AI agents is my daily work: at my own venture I map customers' processes and build agentic systems (LangGraph, CrewAI, AutoGen, MCP tool-use) integrated with their APIs and data — including a QuickBooks Online + n8n receivables automation I own from prototype through production, with monitoring and measurable business outcomes. Fifteen years of enterprise delivery (SAP FICO/SAC architecture for Roche, Tyson Foods and the 14-market Nomad Foods programme) built the system-design depth and customer communication the role requires. RAG, agent orchestration, LLM evaluation and observability are my working stack on Python/FastAPI, well past the 5-year bar. Remote-worldwide suits my Hyderabad/Bangalore base with evenings kept free for US/EU time zones." },
  { id: "rs-20261213-5", role: "Cloud Solution Architecture — Data & AI (Bengaluru — up to 100% work from home)", company: "Microsoft", segment: "P2", direct: true, url: "https://apply.careers.microsoft.com/careers/job/1970393557114229", note: "Getting enterprise data ready for AI has been my career: twelve years architecting SAP data landscapes — BW, BPC, S/4HANA and SAP Analytics Cloud, with dimensional modelling and ETL — then three years building GenAI solutions in production (RAG, vector search, multi-agent orchestration, evaluation and guardrails). Owning the technical relationship with strategic customers is familiar ground: discovery workshops, architecture reviews and C-level steering at Nomad Foods (14 markets), Roche and Tyson Foods. Analytics platforms are home territory (SAC certified, Power BI, Tableau) and my applied-AI stack runs on Python, SQL and LLM APIs. Based in Bengaluru/Hyderabad, so joining the India Data & AI CSA team needs no relocation." },
];
