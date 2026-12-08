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

export const SHORTLIST_DATE = '2026-12-09';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261209-1", role: "SAP Joule / AI Solution Engineer (Remote, India)", company: "VDart Digital", segment: "P1", direct: false, url: "https://freehire.me/jobs/sap-joule-ai-solution-engineer-vdart-digital-zk7n74mb", note: "Twelve years architecting SAP finance systems (S/4HANA, ECC, FICO, BPC, SAC \u2014 SAC Planning certified) plus three years building production GenAI put me exactly at this role's intersection: I design multi-agent workflows with LangGraph/AutoGen/CrewAI, build MCP/tool-use integrations, and ship RAG pipelines in Python today. Defining an AI roadmap over SAP BTP landscapes is familiar ground \u2014 I architected the SAC FP&A transformation across 14 international markets at Wipro and led SAP planning platforms for Tyson Foods and global pharma at TCS. I also operate a live finance automation end to end (QuickBooks + n8n receivables engine with escalation and reconciliation), so Joule-style agent delivery into business processes is my daily work. Remote India fits my Hyderabad\u2013Bangalore base." },
  { id: "rs-20261209-2", role: "Solutions Architect - Applied AI (India \u2014 Bangalore hybrid/remote)", company: "Lyzr AI", segment: "P2", direct: true, url: "https://careers.lyzr.ai/jobs/solutions-architect-applied-ai-india-3e846469", note: "Consultative AI solution architecture is my exact profile: 15 years of enterprise discovery workshops, PoCs and C-level walkthroughs (Wipro, TCS \u2014 Roche, Astellas, Nomad Foods' 14-market SAC rollout), with the last three building what this role designs \u2014 agent workflows and multi-agent orchestration with LangGraph, AutoGen and CrewAI, RAG pipelines with vector DBs, LLM evaluation and guardrails, shipped in production at my own venture. Python (Django, FastAPI, Pandas, Scikit-learn) and cloud deployment are my daily stack. Translating between engineers and non-technical stakeholders has been my job across global manufacturing, food and pharma. Bangalore hybrid or remote both work \u2014 it's one of my two home bases." },
  { id: "rs-20261209-3", role: "Manager/Sr. Manager, AI Forward Deployed Engineering (Bengaluru/Mumbai)", company: "Databricks", segment: "P2", direct: true, url: "https://www.databricks.com/company/careers/professional-services-operations/manager-sr-manager-ai-forward-deployed-engineering-8630019002", note: "I have run exactly this shape of team: offshore lead for Tyson Foods' FP&A systems group, architect on Wipro's 14-market SAC transformation, and since 2023 founder-director shipping production GenAI (RAG, multi-agent orchestration with LangGraph/AutoGen/CrewAI, MCP) end to end. That combination \u2014 managing delivery teams, owning executive stakeholders, and staying hands-on enough to review what ships \u2014 is what building an AI FDE practice in India needs. My enterprise base is finance and ERP (SAP S/4HANA, BPC, SAC across food, pharma and manufacturing), the segment where enterprise GenAI engagements land. Bangalore-based; monthly customer travel is fine." },
  { id: "rs-20261209-4", role: "Forward Deployment Engineer (Bengaluru/Pune)", company: "66degrees", segment: "P2", direct: true, url: "https://job-boards.greenhouse.io/66degrees/jobs/6015084004", note: "Customer-facing AI deployment from discovery to production rollout is my current job: at my own venture I run engagements end to end \u2014 scoping with the client, building agentic workflows (LangGraph, AutoGen, CrewAI, MCP), deploying LLM-backed systems to cloud, and operating them in production (a live QuickBooks + n8n receivables automation among them). Before that, twelve years of enterprise delivery at Wipro and TCS taught me the Sales\u2013Engineering\u2013Delivery bridge this role sits on: discovery workshops, solution design, PoCs and executive walkthroughs for Roche, Astellas and Nomad Foods. Three years of hands-on production GenAI (RAG, evals, guardrails) covers the frontier-model deployment ask. Bengaluru is one of my two bases, and I'm ready to sit the GCP Professional certification inside the 90-day window." },
  { id: "rs-20261209-5", role: "Forward Deployed Engineer (Bangalore)", company: "AiPrise", segment: "P2", direct: true, url: "https://www.ycombinator.com/companies/aiprise/jobs/j9RU6Pr-forward-deployed-engineer-bangalore", note: "Embedded customer-facing engineering on finance-domain workflows is my background from both sides: 15 years inside enterprise finance systems (SAP FICO order-to-cash, compliance-heavy pharma landscapes for Roche and Astellas) and three years building production integrations in Python \u2014 REST APIs, PostgreSQL, AWS deployment, and data pipelines with reconciliation logic, including a live QuickBooks + n8n receivables engine I operate for clients. Turning one-off customer fixes into reusable patterns is how I've built my own SaaS products end to end. KYB/AML orchestration sits close to the regulated-finance processes I've automated for a decade. Bangalore-based and available full-time." },
];
