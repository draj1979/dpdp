import {
  Search, FileCheck2, ShieldCheck, Scale, Database, LockKeyhole, Bot, RefreshCcw, Network, Cloud,
  Workflow, Plug, Activity, LayoutDashboard, Landmark, HeartPulse, GraduationCap, ShoppingCart,
  Cpu, RadioTower, ClipboardCheck, Layers, Rocket, Handshake, Puzzle, BrainCircuit, UserCheck,
  type LucideIcon,
} from "lucide-react";

export type Service = { id: string; letter: string; icon: LucideIcon; title: string; summary: string; points: string[] };

export const CHALLENGES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Search, title: "Data Discovery", text: "Understanding where personal data resides across applications, databases, files and vendors." },
  { icon: FileCheck2, title: "Consent Management", text: "Managing valid consent, notices, records and withdrawals across every channel." },
  { icon: Scale, title: "Data Governance", text: "Establishing ownership, purpose limitation and retention policies that systems can enforce." },
  { icon: ShieldCheck, title: "Security & Breach Management", text: "Protecting data with reasonable safeguards and responding to incidents within required timelines." },
  { icon: UserCheck, title: "Individual Rights Management", text: "Handling access, correction, erasure, nomination and grievance requests reliably." },
];

export const SERVICES: Service[] = [
  { id: "readiness-assessment", letter: "A", icon: ClipboardCheck, title: "DPDP Readiness Assessment", summary: "A structured view of where your data practices and technology controls stand today.",
    points: ["Evaluate existing data processing activities", "Identify compliance gaps", "Map current practices against applicable DPDP requirements", "Prepare a prioritised remediation roadmap"] },
  { id: "data-discovery", letter: "B", icon: Database, title: "Data Discovery & Classification", summary: "Know what personal data you hold, where it flows and who owns it.",
    points: ["Identify personal data across enterprise systems", "Map data flows", "Classify personal data", "Identify data owners and processing purposes", "Build enterprise data inventories"] },
  { id: "consent-management", letter: "C", icon: FileCheck2, title: "Consent & Preference Management", summary: "Consent architecture that works across web, apps, CRM and communication channels.",
    points: ["Design consent management architecture", "Implement consent capture and records", "Manage withdrawal and preference changes", "Integrate consent workflows with CRM, websites and communication channels"] },
  { id: "privacy-engineering", letter: "D", icon: Layers, title: "Privacy Engineering & Technology Implementation", summary: "Privacy controls built into the applications that process personal data.",
    points: ["Implement privacy-by-design principles", "Design data access controls", "Integrate privacy controls into enterprise applications", "Implement secure data handling and deletion workflows"] },
  { id: "data-principal-rights", letter: "E", icon: UserCheck, title: "Data Principal Rights Management", summary: "Intake, routing and tracking of individual requests, with timelines you can evidence.",
    points: ["Automate access requests", "Manage correction and erasure requests", "Establish grievance workflows", "Track requests and response timelines"] },
  { id: "security-breach", letter: "F", icon: LockKeyhole, title: "Data Security & Breach Management", summary: "Technical safeguards and incident workflows that support breach intimation duties.",
    points: ["Implement security safeguards", "Design incident response workflows", "Integrate monitoring and alerting systems", "Automate breach notification workflows and compliance evidence collection"] },
  { id: "ai-automation", letter: "G", icon: Bot, title: "AI-Powered Compliance Automation", summary: "Agents and workflows that take repetitive compliance operations off your teams.",
    points: ["AI compliance assistants", "Automated compliance workflow orchestration", "Policy and document analysis", "Compliance evidence collection", "Intelligent monitoring and reporting"] },
  { id: "ongoing-compliance", letter: "H", icon: RefreshCcw, title: "Ongoing Compliance Management", summary: "Keep controls working as systems, vendors and regulations change.",
    points: ["Continuous compliance monitoring", "Periodic assessments", "Compliance dashboards", "Audit readiness", "Policy and control reviews"] },
];

export const STAGES = [
  { n: 1, title: "Discover", text: "Understand enterprise systems, data sources, business processes and personal data processing activities." },
  { n: 2, title: "Assess", text: "Evaluate compliance gaps against applicable DPDP requirements." },
  { n: 3, title: "Architect", text: "Design the target-state privacy, governance, security and compliance architecture." },
  { n: 4, title: "Implement", text: "Build and integrate technology solutions, workflows and operational controls." },
  { n: 5, title: "Automate", text: "Use AI agents and workflow automation to reduce manual compliance effort." },
  { n: 6, title: "Monitor", text: "Establish ongoing compliance monitoring, reporting and audit readiness." },
];

export const CAPABILITIES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: BrainCircuit, title: "AI Agents and Agentic AI", text: "Agents that triage requests, read policies and contracts, and prepare evidence for human review." },
  { icon: Plug, title: "Enterprise Application Integration", text: "Connect consent and rights workflows to the CRM, ERP and HRMS systems where data actually lives." },
  { icon: Database, title: "Data Governance and Privacy Engineering", text: "Inventories, purpose tags, retention rules and access controls that applications enforce." },
  { icon: Cloud, title: "Cloud Architecture and Infrastructure", text: "Secure, well-architected environments for privacy tooling and the data it governs." },
  { icon: Workflow, title: "Workflow Automation", text: "Routing, approvals, reminders and escalations for requests, incidents and reviews." },
  { icon: Network, title: "API and System Integration", text: "Clean interfaces between consent stores, data platforms, vendors and internal tools." },
  { icon: Activity, title: "Security Controls and Monitoring", text: "Access logging, alerting and incident hooks that feed breach-response workflows." },
  { icon: LayoutDashboard, title: "Enterprise Dashboards and Analytics", text: "Live views of consent, request SLAs, open risks and audit evidence for leadership." },
];

export type Industry = { slug: string; icon: LucideIcon; title: string; text: string; considerations: string[] };
export const INDUSTRIES: Industry[] = [
  { slug: "financial-services", icon: Landmark, title: "Financial Services", text: "Customer data protection, consent management, access governance and secure data processing.",
    considerations: ["KYC and onboarding data spread across core banking, LOS and CRM", "Reconciling DPDP duties with sector regulations that require retention", "Role-based access and activity logging for customer records", "Processor and outsourcing oversight"] },
  { slug: "healthcare", icon: HeartPulse, title: "Healthcare", text: "Patient data governance, access restrictions, consent workflows and secure information sharing.",
    considerations: ["Patient records across HIS, LIS, PACS and mobile apps", "Medical-emergency and other legitimate-use handling", "Restricting access to clinical data by role and purpose", "Secure sharing with labs, insurers and referral partners"] },
  { slug: "education", icon: GraduationCap, title: "Education", text: "Student data protection, parental consent and children's data safeguards.",
    considerations: ["Verifiable parental consent for under-18 learners", "Limits on tracking, behavioural monitoring and targeted advertising directed at children", "Student information systems, LMS and third-party learning tools", "Class-based exemptions the Rules provide for educational institutions"] },
  { slug: "ecommerce-retail", icon: ShoppingCart, title: "E-commerce & Retail", text: "Customer data governance, consent preferences, marketing communication controls and deletion workflows.",
    considerations: ["Marketing consent across email, SMS, WhatsApp and push", "Account deletion and retention timelines", "Loyalty, payments and logistics partner data flows", "Additional retention rules for larger e-commerce entities under the Rules"] },
  { slug: "technology-saas", icon: Cpu, title: "Technology & SaaS", text: "Privacy engineering, processor management, data lifecycle controls and enterprise integrations.",
    considerations: ["Whether you act as Data Fiduciary, Data Processor or both, product by product", "Customer contracts, instructions and sub-processor management", "Tenant-level deletion and export", "Privacy controls embedded in the product lifecycle"] },
  { slug: "telecommunications", icon: RadioTower, title: "Telecommunications", text: "Subscriber data governance, consent management and secure processing workflows.",
    considerations: ["Subscriber data across billing, CRM and network systems", "Preference management for promotional communication", "Large partner and dealer ecosystems", "Reconciling licence-mandated retention with erasure obligations"] },
];

export const DIFFERENTIATORS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Layers, title: "Enterprise Technology Experience", text: "Deep experience in architecting and implementing complex technology platforms and enterprise systems." },
  { icon: Bot, title: "AI-First Approach", text: "Use intelligent agents and automation to reduce repetitive compliance operations." },
  { icon: Rocket, title: "Implementation-Focused", text: "Go beyond recommendations and help organisations implement working technology solutions." },
  { icon: Puzzle, title: "Integration Expertise", text: "Connect privacy and compliance workflows with existing CRM, ERP, HRMS, cloud and enterprise applications." },
  { icon: Network, title: "Scalable Architecture", text: "Build solutions that can evolve with changing regulatory requirements and enterprise needs." },
  { icon: Handshake, title: "Long-Term Technology Partnership", text: "Support organisations through implementation, optimisation and ongoing compliance operations." },
];

export const INDUSTRY_OPTIONS = ["Financial services / BFSI", "Healthcare & pharma", "Education / EdTech", "E-commerce & retail", "IT / SaaS / Technology", "Telecommunications", "Other"];
export const SIZE_OPTIONS = ["1–50", "51–200", "201–1,000", "1,001–5,000", "5,000+"];
export const STATUS_OPTIONS = ["Not started", "Awareness / early planning", "Gap assessment in progress", "Implementation in progress", "Largely implemented, need validation"];
export const HELP_OPTIONS = ["Readiness assessment", "Data discovery & classification", "Consent management", "Privacy engineering", "Data principal rights", "Security & breach management", "AI-powered automation", "Ongoing compliance"];
