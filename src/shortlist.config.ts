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

export const SHORTLIST_DATE = '2026-12-15';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261215-1", role: "Forward Deployment Engineer (on-site — Bangalore/Hyderabad/Gurgaon or SF)", company: "Zamp", segment: "P1", direct: true, url: "https://jobs.lever.co/varni-labs/defb89d8-42cc-4278-a0a9-9a83c17c594d", note: "Fifteen years in enterprise finance systems — SAP FICO, BPC and SAP Analytics Cloud for global clients like Roche, Astellas and Tyson Foods — means I speak the language of the treasury and finance teams Zamp serves. The last three years I have built production GenAI hands-on: RAG pipelines, vector search and multi-agent orchestration (LangGraph, CrewAI, AutoGen) with MCP tool-use, shipped end to end on Python (Django/FastAPI) and React. I currently operate a production receivables automation on QuickBooks + n8n — data sync, reminder escalation, stop-on-payment, reconciliation — exactly the kind of money-movement workflow this role deploys into customer environments. I am based across Hyderabad and Bangalore, so on-site at either hub works without relocation." },
  { id: "rs-20261215-2", role: "Lead Forward Deployed Engineer (Remote — global, India-hours overlap)", company: "The Agency Fund", segment: "P2", direct: true, url: "https://wellfound.com/jobs/5269009-lead-forward-deployed-engineer", note: "Fifteen years of enterprise delivery, with the last three building LLM systems real users touch: a production receivables agent on QuickBooks + n8n with escalation and human-review guardrails, RAG and multi-agent workflows (LangGraph, CrewAI, AutoGen), and WhatsApp-based client messaging — built and operated solo in Python and SQL. I have led distributed technical teams: offshore lead for Tyson Foods' FP&A systems across India and the US, then architect-level programme ownership at Wipro across 14 international markets. Deploying software into environments not designed for it is my career's through-line, from SAP rollouts in global manufacturing and pharma to automations dropped into small-business back offices. India-based (Hyderabad/Bangalore), so the India-hours overlap works natively." },
  { id: "rs-20261215-3", role: "Senior Forward Deployed Engineer (Remote — global)", company: "The Agency Fund", segment: "P2", direct: true, url: "https://wellfound.com/jobs/5269010-senior-forward-deployed-engineer", note: "Fifteen years across software and enterprise systems, with recent hands-on building exactly as this role asks: I architect and operate production LLM systems solo — RAG retrieval, multi-agent orchestration on LangGraph, CrewAI and AutoGen, prompt evaluation and human-review guardrails — in Python, SQL and JavaScript. My automations run inside heavy operational organizations today: a QuickBooks receivables engine with escalation and reconciliation, CRM and daily-ops PWAs on Cloudflare Workers, and WhatsApp-first client messaging. I have owned architecture end to end, from a 14-market SAP FP&A transformation to my own shipped SaaS. Based in India, comfortable with Africa/South Asia time-zone overlap and periodic travel." },
  { id: "rs-20261215-4", role: "Forward Deployed Engineer (Bangalore — on-site)", company: "Nanonets", segment: "P2", direct: true, url: "https://job-boards.greenhouse.io/nanonets/jobs/5152992008", note: "Nanonets sits where I have spent my whole career: AI automation for document-heavy finance back-office workflows. I operate a production accounts-receivable automation today — QuickBooks Online + n8n with reminder escalation, stop-on-payment and reconciliation — on top of ~12 years of SAP FICO and FP&A systems for enterprises like Roche and Tyson Foods, so I know these workflows from both sides. My last three years are hands-on GenAI: RAG pipelines, embeddings and vector search, agent orchestration (LangGraph, CrewAI, AutoGen) with real trade-off management across latency, cost and hallucination control, full-stack on Python/FastAPI and React/Next.js. Bangalore is one of my two base cities, so on-site works without relocation." },
  { id: "rs-20261215-5", role: "Senior Forward Deployed AI Engineer (Bellevue, USA — long shot)", company: "Talkdesk", segment: "P3", direct: true, url: "https://job-boards.greenhouse.io/talkdesk2/jobs/8401153", note: "The JD's rare combination — large-scale ERP implementation consulting plus architecting agentic AI — is literally my CV: ~12 years leading SAP FICO, BPC and SAP Analytics Cloud programmes for Roche, Astellas, Tyson Foods and a 14-market Nomad Foods transformation, then three years architecting and shipping multi-agent systems (LangGraph, CrewAI, AutoGen) with planning, memory and tool-use via MCP. I write production Python and TypeScript, integrate through APIs, webhooks and message queues, and run prompt evaluation with human-review guardrails on systems I operate for clients today. Building credibility with customer executives was half my consulting life across India, the UK, the US and 14 EU markets." },
];
