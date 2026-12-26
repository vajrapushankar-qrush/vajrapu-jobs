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

export const SHORTLIST_DATE = '2026-12-27';
export const SHORTLIST: ShortlistRole[] = [
  {"id":"rs-20261227-1","role":"AI Native Forward Deployed Engineer \u2014 Frontier Lab (India \u2014 Gurgaon listed, EPAM multi-city; embedded with client teams + travel to client sites, arrangement unstated; posted ~2 days before 27 Dec per Jooble India; EPAM's own URL not exposed \u2014 apply from the listing)","company":"EPAM Systems","segment":"P1","direct":true,"url":"https://in.jooble.org/jdp/-1685943575612747420","note":"Fifteen years of enterprise software \u2014 the 11-plus the posting asks for \u2014 with twelve in SAP FICO, BPC and SAP Analytics Cloud FP&A for Roche, Astellas, Tyson Foods and Nomad Foods, and three building production GenAI. The agentic stack named is my daily stack: LLM apps in production with context engineering, RAG and function calling, orchestrated across LangGraph, CrewAI, AutoGen and MCP, taken from prototype to production with evals and human-review guardrails. Co-locating with client teams, demoing to executives and coaching engineers through handover is how I have delivered my whole career, from ERP workshops to my own SaaS clients. Regulated-industry depth (pharma, food manufacturing) and legacy-system data are home ground."},
  {"id":"rs-20261227-2","role":"Forward Deployed Engineer, Transformation (Hybrid \u2014 Bangalore/Chennai, listing says Remote: No \u2014 included as a P1-fit exception like the 26 Dec Cognizant card; agentic-AI POD on the Maestro supply-chain platform; req 2026-34911, posting date unshown \u2014 confirm live on open)","company":"Kinaxis","segment":"P1","direct":true,"url":"https://careers-kinaxis.icims.com/jobs/34911/forward-deployed-engineer%2c-transformation/job","note":"Twelve years building planning systems for global enterprises \u2014 SAP FICO, BPC, BW-IP and SAP Analytics Cloud FP&A across 14 markets, including demand and commodity forecasting at Tyson Foods \u2014 plus three years of production GenAI. RAG pipelines, multi-agent orchestration and tool-use patterns (LangGraph, AutoGen, CrewAI, MCP) are my daily work, over strong SQL, Python and dimensional modelling. Wiring customer ERP and supply-chain data into an agent-ready layer is the translation I have done my whole career, with SAP IBP-adjacent planning context included. Customer-facing from workshops to executive rooms across India, UK and US."},
  {"id":"rs-20261227-3","role":"Senior Forward Deployed Engineer \u2014 APAC, Kimchi (Bengaluru/Delhi/Mumbai + Seoul/Singapore; listing tagged Onsite but carries #LI-Remote \u2014 confirm arrangement on apply; posted 23 Dec; no visa sponsorship, fine from India)","company":"Cast AI","segment":"P2","direct":true,"url":"https://cast.ai/careers/apply/?gh_jid=4566861009","note":"Three years of production LLM systems on top of fifteen of enterprise delivery: agent workflows with tool calling and MCP servers (LangGraph, CrewAI, AutoGen), LLM API integration, and quality and cost evals with human-review guardrails. Python and JavaScript/TypeScript daily across my own shipped SaaS \u2014 billing, LMS, CRM \u2014 with Docker, CI and cloud deployment. High-stakes POCs and embedded customer deployments are my default mode: I run discovery, build and go-live solo for my own clients today. Based in Bangalore, matching the Bengaluru listing."},
  {"id":"rs-20261227-4","role":"Forward Deployment Engineer (Remote \u2014 Sprinto is a 100% remote Bengaluru-HQ India SaaS; AI-native GRC platform; live apply form on Lever as of 25 Dec copy)","company":"Sprinto","segment":"P2","direct":true,"url":"https://jobs.lever.co/Sprinto/83ef80b1-c6ef-40fa-960c-0939fbab72de","note":"Customer-facing automation on LLM and agent systems is my current production work: API integrations, prompt and tool design, and execution flows with human-review gates, shipped solo \u2014 an accounts-receivable engine on QuickBooks Online + n8n, CRM and ops apps on Cloudflare Workers. Fifteen years turning ambiguous business requirements into working systems \u2014 SAP finance transformations across 14 markets \u2014 so structuring messy customer problems into actionable statements is home ground. Deep REST/API integration across Python (Django/FastAPI), PostgreSQL and JavaScript. Compliance-adjacent domain sense from years in audited enterprise finance environments."},
  {"id":"rs-20261227-5","role":"Forward Deployed Engineer, AI Adoption Acceleration \u2014 APJ (location-restricted \u2014 long shot: Singapore, hybrid, travel across APJ; posted 20 Nov, live apply on Ashby as of 27 Dec)","company":"Kong","segment":"P3","direct":true,"url":"https://jobs.ashbyhq.com/kong/79823f9d-9833-4eea-9cf4-67656eb72cda/application","note":"LLM and agentic patterns are my daily practice: model APIs, tool calling, MCP and evaluation, orchestrated across LangGraph, AutoGen and CrewAI in production systems I build and run. Hands-on engineering in Python and TypeScript over fifteen years of customer-facing enterprise delivery \u2014 SAP FP&A transformations for UK, US and EU clients \u2014 so translating platform capability into customer adoption is familiar ground. API-first by habit: my own products integrate ERPs and CRMs through REST and OData with auth and observability. Based in India (GMT+5:30), used to APJ/EU/US overlap and travel to customer sites; applying as a long shot given the Singapore base."},
];
