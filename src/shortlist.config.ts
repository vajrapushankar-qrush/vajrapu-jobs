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

export const SHORTLIST_DATE = '2026-12-10';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261210-1", role: "Forward Deployed Engineer (FDE) \u2014 SAP S/4HANA, BTP & GenAI (Mumbai/Bangalore/Pune/Hyderabad)", company: "Capgemini", segment: "P1", direct: true, url: "https://careers.capgemini.com/job/mumbai-%28ex-bombay%29-forward-deployed-engineer-%28fde%29/1434349533/", note: "Fifteen years in SAP enterprise finance (S/4HANA, ECC, FICO, BPC, BW-IP and SAP Analytics Cloud \u2014 SAC Planning certified 2023), including architecting a 14-market SAC FP&A transformation at Wipro, is exactly the S/4HANA-plus-BTP solution depth this FDE role asks for, and I sit in the 15\u201318 year band it names. The last three years I have built production GenAI end to end at my own venture: RAG pipelines, multi-agent orchestration (LangGraph, AutoGen, CrewAI), MCP tool-use and LLM evaluation on Python/FastAPI and cloud. Building MVPs and PoCs for clients and hardening them into reusable assets is my current daily work, including a live QuickBooks + n8n receivables automation I operate end to end. Bangalore and Hyderabad are my two home bases, so the listed locations work without relocation." },
  { id: "rs-20261210-2", role: "Senior Forward Deployed Engineer, Sales Engineering (India)", company: "interface.ai", segment: "P1", direct: true, url: "https://job-boards.greenhouse.io/interfaceai/jobs/4685321006", note: "Collections automation is what I run in production today: an accounts-receivable dunning engine on QuickBooks Online + n8n (reminder escalation, stop-on-payment, reconciliation) that I built and operate for clients \u2014 the same financial-institution workflow this role demos and deploys. Three years of production GenAI covers the technical ask: RAG, function/tool calling, structured outputs and evals, with LangGraph/AutoGen/CrewAI on Python and React/Next.js. Twelve years architecting enterprise finance systems before that (SAP FICO and SAC for Roche, Astellas and Nomad Foods) taught me discovery, demos and executive walkthroughs in regulated industries \u2014 the pre-sales motion this Sales Engineering seat needs. I am based in Hyderabad/Bangalore, India." },
  { id: "rs-20261210-3", role: "AI Forward Deployed Engineer \u2014 Client Success & Operations (Remote, India)", company: "Dialoft AI", segment: "P2", direct: true, url: "https://freehire.me/jobs/ai-forward-deployed-engineer-dialoft-ai-y7yognmn", note: "I already do this job for my own clients: I build and operate AI agents and automations in production \u2014 a QuickBooks + n8n receivables engine with reminder escalation and reconciliation, plus LLM-powered SaaS with RAG, multi-agent orchestration and MCP tool-use \u2014 and I own the client relationship end to end, from weekly calls to reports that lead with the number that moved. Fifteen years of enterprise delivery with UK, US and EU stakeholders (Wipro, TCS) means US and Gulf evening calls are familiar ground, and my evenings are already structured around them. Python, APIs and workflow tools are my daily stack. Remote India fits my Hyderabad\u2013Bangalore base." },
  { id: "rs-20261210-4", role: "Forward-Deployed Engineer (FDE) \u2014 Bangalore/Delhi", company: "Cyble", segment: "P2", direct: true, url: "https://www.ycombinator.com/companies/cyble/jobs/XloGjT2-forward-deployed-engineer-fde-bangalore-delhi", note: "Fifteen years of owning enterprise customer relationships \u2014 discovery workshops, executive reviews and delivery across Roche, Astellas, Tyson Foods and a 14-market Nomad Foods rollout \u2014 is the account-ownership core of this FDE seat. I use and build AI agents daily at my own venture: multi-agent orchestration (LangGraph, AutoGen, CrewAI), prompt engineering and MCP tool-use in production, which matches the role's AI-augmented workflow emphasis. Compliance-heavy, regulated domains (global pharma, enterprise finance) are where I have spent my career \u2014 a direct parallel to delivering threat intelligence to Tier-1 and Tier-2 customers. Bangalore, one of the two listed hubs, is my base." },
  { id: "rs-20261210-5", role: "Forward Deployed Solution Engineer \u2014 Applied AI, FDE (Amsterdam/EMEA \u2014 location-restricted, long shot)", company: "ServiceNow", segment: "P3", direct: true, url: "https://careers.servicenow.com/jobs/jbr0001715/forward-deployed-solution-engineer-applied-ai-fde/", note: "Fifteen years of enterprise software delivery, with the last three spent building exactly what this role ships: production LLM applications end to end \u2014 backend logic, data orchestration and front-end UI \u2014 with RAG pipelines, agentic workflows (LangGraph, AutoGen, CrewAI), evaluation and guardrails, deployed on cloud at my own venture. Customer-embedded delivery is my core: architect on a 14-market FP&A transformation at Wipro, offshore lead for Tyson Foods, SAP consultant for Roche and Astellas \u2014 agile sprints inside the customer's environment, every time. Python, Node.js/React and cloud deployment are my daily stack, and up to 30% onsite travel is fine. I am India-based (GMT+5:30) and set up to work remotely across EU time zones." },
];
