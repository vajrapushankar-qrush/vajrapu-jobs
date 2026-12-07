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

export const SHORTLIST_DATE = '2026-12-08';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261208-1", role: "Forward Deployed Engineer (Remote, India)", company: "Rackspace Technology", segment: "P1", direct: true, url: "https://rackspace.wd1.myworkdayjobs.com/External/job/IND-Work-from-Home-Remote/Forward-Deployed-Engineer_R-23249", note: "Deploying AI into enterprise ERP and finance landscapes is precisely my lane: 15 years in SAP finance systems (S/4HANA, ECC, FICO, BPC, SAC) for Roche, Astellas, Tyson Foods and Nomad Foods, with the last three building production GenAI — RAG pipelines, multi-agent orchestration with LangChain/LangGraph/AutoGen/CrewAI, MCP/tool-use — in Python. I operate a live customer-environment automation today (QuickBooks + n8n receivables engine with escalation, stop-on-payment and reconciliation), which is this FDE work in miniature. Financial services is my strongest domain: FP&A, planning and month-end across global manufacturing, food and pharma. Based in India (Hyderabad/Bangalore), comfortable with the listed travel." },
  { id: "rs-20261208-2", role: "Senior Forward Deployed Engineer, AI (Remote — Bengaluru, India)", company: "Atlassian", segment: "P2", direct: true, url: "https://join.atlassian.com/jobs/27430", note: "Three years of founder-mode 0-to-1 applied AI on top of fifteen enterprise years maps directly to this role's ask: at QuantumRush I ship LLM-powered products end to end — RAG, multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP/function-calling, human-review guardrails — on Python/Django/FastAPI with React/Next.js. Production deployment with evaluation and monitoring is routine for me: I operate a live AR automation on QuickBooks + n8n with stop-on-payment logic and reconciliation. Enterprise-customer fluency comes from SAP finance programmes at TCS and Wipro for Roche, Astellas and Nomad Foods, including GxP-regulated environments where AI-risk and compliance thinking is second nature. Bengaluru is one of my two home bases, so the India anchoring fits exactly." },
  { id: "rs-20261208-3", role: "Forward Deployed Engineer (Remote, India)", company: "Techtorch", segment: "P2", direct: true, url: "https://jobs.ashbyhq.com/techtorch/db625e79-1dc4-495e-8a16-aa0f4a962a2d/application", note: "Your nice-to-have is my core: fifteen years inside enterprise ERP data — SAP FICO order-to-cash and procure-to-pay, planning and consolidation models, dimensional modelling and ETL for FP&A reporting at Roche, Astellas, Tyson Foods and Nomad Foods — so diagnosing commercial-data inconsistencies from opportunity to invoice is home ground. The build stack matches my daily work: Python/FastAPI and Next.js products, RAG and agentic workflows with LangGraph and MCP servers, PostgreSQL and vector stores, shipped and operated in production at my own venture. Client-facing delivery that translates between business and engineering is how I have worked since my TCS and Wipro years. Remote-India fits my Hyderabad–Bangalore base." },
  { id: "rs-20261208-4", role: "Forward Deployment Engineer (Remote, India)", company: "Fx31 Labs", segment: "P2", direct: true, url: "https://wellfound.com/jobs/4903506-forward-deployment-engineer", note: "I build and deploy exactly this stack in production: LLM applications with RAG, LangChain/LangGraph agent workflows, MCP/tool-use and human-review guardrails, in Python with cloud deployment — three years at my own venture after twelve architecting enterprise systems. Integration with existing enterprise applications is my background in the strictest sense: SAP finance landscapes (S/4HANA, ECC, BPC, SAC) for global pharma and manufacturing clients. The fintech plus is covered by a live receivables automation I operate on QuickBooks + n8n — data sync, reminder escalation, stop-on-payment, reconciliation. Customer-facing requirement gathering and production troubleshooting have been my job since 2010." },
  { id: "rs-20261208-5", role: "Solutions Architect, AI (Remote, India)", company: "Simform", segment: "P2", direct: true, url: "https://remotive.com/remote/jobs/artificial-intelligence/solutions-architect-ai-4636541", note: "Enterprise solution architecture with a presales seat is my fifteen-year profile: discovery workshops, PoCs and C-level walkthroughs for SAP FP&A programmes at Wipro and TCS (Roche, Astellas, and Nomad Foods' 14-market rollout), now applied to GenAI — RAG, multi-agent orchestration with LangGraph/AutoGen/CrewAI, LLM evaluation and guardrails, shipped in production at my own venture. Python is my daily language (Django, FastAPI, Pandas, Scikit-learn) alongside PostgreSQL and cloud deployment. I have led offshore teams and mentored consultants through TCS and Wipro delivery, matching the leadership half of this role. Remote-India suits my Hyderabad–Bangalore base." },
];
