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

export const SHORTLIST_DATE = '2026-11-29';
export const SHORTLIST: ShortlistRole[] = [
  { id: "rs-20261129-1", role: "Senior Professional Services Architect", company: "Auditoria.AI", segment: "P1", direct: true, url: "https://www.auditoria.ai/?p=7036", note: "Auditoria automates the CFO's office with AI agents, and that is precisely what I build and run today: my accounts-receivable collections automation on QuickBooks Online + n8n syncs invoice data, escalates reminders, stops on payment and reconciles — a working SmartBot in miniature, in production for a paying client. Behind it sit 15 years in CFO-office systems — SAP FICO, BPC and SAP Analytics Cloud (certified) across order-to-cash, procure-to-pay and record-to-report for Roche, Astellas, Tyson Foods and Nomad Foods — well past the 8+ years of Fortune-1000 SaaS/ERP implementation asked. I am based in Hyderabad, matching your stated location preference, and my Tyson Foods offshore-lead years ran on US hours, so the Pacific-time overlap is familiar ground. Three years of hands-on GenAI — RAG, multi-agent orchestration, LLM integrations in Python — round out the AI side of the architecture." },
  { id: "rs-20261129-2", role: "SAP Presales Solution Architect - FICO", company: "Westernacher Consulting", segment: "P1", direct: true, url: "https://jobs.eu.lever.co/westernacher/2ce38d63-e7af-4eb8-a032-6553ecbd95a7", note: "Twelve years of SAP finance are the spine of my CV: FICO, BPC and BW-IP delivery for Roche, Astellas and Tyson Foods, then architecting a SAP Analytics Cloud FP&A transformation across 14 international markets for Nomad Foods at Wipro — discovery workshops, PoCs, value-driver trees and demos for audiences from process owners to CFOs, which is the presales motion in all but name. I hold the SAC Planning certification (2023) and an ISB business-analytics programme on top of an MBA, and I speak finance first: P&L, balance sheet, cash, working capital, consolidation and month-end. The last three years add production GenAI — RAG, agents, LLM integrations — a differentiator as S/4HANA pursuits turn into AI conversations. Bangalore-based, matching your listed India locations, and set up for remote client work." },
  { id: "rs-20261129-3", role: "Solutions Architect - SAP", company: "Synthesized", segment: "P1", direct: true, url: "https://synthesized.teamtailor.com/jobs/8096870-solutions-architect-sap", note: "I bring the SAP platform depth this role centres on: 15 years across S/4HANA, ECC, FICO, BPC, BW and SAP Analytics Cloud, delivered customer-facing — discovery, PoCs and demos — for Roche, Astellas, Tyson Foods and Nomad Foods. The end-to-end processes your value cases run through are ones I have implemented and month-end-closed myself: order-to-cash, procure-to-pay and record-to-report in global pharma and food manufacturing. Three years of production GenAI work — RAG pipelines, agent orchestration, daily Python and SQL — make the AI side of Synthesized's data platform familiar ground rather than a talking point. India-based and long practised at remote delivery across India, UK, US and 14 EU markets, matching the fully-remote listing." },
  { id: "rs-20261129-4", role: "Forward Deployed Engineer", company: "Relyance AI", segment: "P2", direct: true, url: "https://job-boards.greenhouse.io/relyance/jobs/5782630004", note: "Owning customer deployments end to end is my current job description: as a solo founder I scope with the client, build on their stack and run it in production — most recently a QuickBooks + n8n collections automation handling a client's live revenue operations with guardrails and reconciliation. I bring the integration craft the role asks for — REST APIs, webhooks, cloud deployment, Python and SQL over PostgreSQL — plus 15 years of enterprise data systems (SAP, BW, analytics) inside exactly the Fortune-500 environments where data lineage, privacy and governance questions live. Customer-facing discovery and executive communication are routine from architect roles serving Roche, Tyson Foods and Nomad Foods across India, UK, US and EU. Bangalore-based, matching the Bangalore, India (Remote) listing." },
  { id: "rs-20261129-5", role: "Founding Forward Deployed Engineer (US-remote — long shot)", company: "Glean", segment: "P3", direct: true, url: "https://job-boards.greenhouse.io/gleanwork/jobs/4651991005", note: "Glean's FDE brief — production AI in front of C-suite customers — is the shape of my last three years: LLM integrations, RAG and retrieval workflows, multi-agent orchestration and MCP tool-use shipped as working products, built 0-to-1 as a solo founder on a Python and JavaScript/TypeScript full stack. Enterprise systems knowledge is my first career: twelve years embedding SAP, planning and analytics platforms into finance and operations workflows at Roche, Astellas, Tyson Foods and Nomad Foods, with CIO- and CFO-level communication across US, UK and EU stakeholders. The listing is Remote-US, so this is a long-shot application from India, offered with full US-time-zone overlap — my Tyson Foods offshore-lead years ran on US hours — and willingness to travel the 25-50% described." },
];
