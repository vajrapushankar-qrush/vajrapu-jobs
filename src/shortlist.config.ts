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

export const SHORTLIST_DATE = '2026-12-14';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261214-1", role: "Associate Director — Forward Deployed Engineer / AI Engineer (Bengaluru)", company: "KPMG India", segment: "P2", direct: true, url: "https://ejgk.fa.em2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_3/job/30046196", note: "Fifteen years architecting enterprise systems for global clients — SAP FICO, BPC, BW and SAP Analytics Cloud across Roche, Astellas, Tyson Foods and a 14-market Nomad Foods FP&A transformation — matches the 12+ years of enterprise solution architecture this role anchors on. The last three years I build production GenAI hands-on: RAG with vector search, multi-agent systems on LangGraph, CrewAI and AutoGen, MCP tool-use and prompt evaluation with human-review guardrails, on the Python (Django/FastAPI) and React stack the JD lists, with predictive-analytics PoCs at Tyson Foods and Wipro covering the classical-ML side. Regulated-industry delivery is familiar ground from four years in global pharma (Roche, Astellas), where validation and compliance constraints shaped every release. Consulting is my native mode: TCS and Wipro trained me on discovery workshops, architecture reviews and C-level steering across India, the UK, the US and 14 European markets." },
  { id: "rs-20261214-2", role: "Manager — Forward Deployed Engineer / AI Engineer (Bengaluru)", company: "KPMG India", segment: "P2", direct: true, url: "https://ejgk.fa.em2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_3/job/30046193", note: "The JD asks for production AI/ML including founding or forward-deployed 0-to-1 work — that is my last three years exactly: founder at QuantumRush, where I shipped LLM-powered SaaS end to end and now operate production automations for clients, including a QuickBooks + n8n receivables engine and CRM/ops apps on Cloudflare Workers. I work daily in the agent frameworks the role names — LangChain and LangGraph, plus CrewAI and AutoGen — with RAG, vector search, MCP tool-use and prompt evaluation. Team leadership is covered by 15 years of enterprise delivery: offshore lead for Tyson Foods FP&A systems and architect-level ownership at Wipro. Python (Django/FastAPI), REST APIs and enterprise integration are my daily stack." },
  { id: "rs-20261214-3", role: "Senior Software Engineer (Senior FDE) — Customer Engineering (Bangalore — hybrid, office 3 days/wk)", company: "Harness", segment: "P2", direct: true, url: "https://boards.greenhouse.io/harnessinc/jobs/5284038007", note: "Customer-facing technical ownership is my trade: 15 years embedded with enterprise clients (Roche, Tyson Foods, a 14-market Nomad Foods programme) running discovery, workshops and deep-dive troubleshooting on business-critical systems. For the last three years I have also operated my own production delivery infrastructure — Cloudflare Workers apps, n8n automation pipelines and QuickBooks API integrations — owning build, deploy, monitoring and incident response end to end. Strong Python, SQL, Git and REST APIs, with daily use of AI tooling across the stack. Bangalore is one of my two base cities, so the 3-days-a-week office pattern works without relocation." },
  { id: "rs-20261214-4", role: "Senior Staff Forward Deployed Engineer (Remote — California/USA only — long shot)", company: "Fivetran", segment: "P3", direct: true, url: "https://www.fivetran.com/careers/job?gh_jid=8222366003", note: "Solid SQL and the modern data stack is where I have lived for a decade: dimensional modelling, ETL and planning-data pipelines across SAP BW, BPC and SAP Analytics Cloud, surfaced in Power BI and Tableau. Turning technical discovery with enterprise customers into specs and architecture decisions describes my Wipro role architecting a 14-market FP&A transformation. The last three years add the AI layer this JD wants: I build with LLM APIs and AI coding agents daily, including production data workflows (a QuickBooks receivables automation) and RAG/agent systems taken from pilot to paid at my own venture. Clear technical writing comes with 15 years of consulting deliverables, playbooks and architecture documents." },
  { id: "rs-20261214-5", role: "Forward Deployment Engineer (Remote — USA only — long shot)", company: "SambaNova Systems", segment: "P3", direct: true, url: "https://sambanova.ai/sambanova-available-positions/?gh_jid=6115604004", note: "Architecting LLM-powered workflows — RAG pipelines and multi-agent systems on LangChain, LangGraph, CrewAI and AutoGen — is my daily production work, backed by 15 years shipping enterprise systems. Embedding with strategic enterprise customers is my default operating mode from SAP/FP&A transformation delivery at Roche, Tyson Foods and Nomad Foods across 14 markets. At my own venture I design, build and deploy production GenAI applications end to end — LLM API integration, evaluation, guardrails and observability — including a QuickBooks + n8n automation I run solo inside customer environments. Pre-sales partnership comes naturally: workshops, demos and technical strategy were half my consulting life." },
];
