export const person = {
  name: "Jasher Joshua A. Chan",
  firstName: "Jasher",
  title: "Director of AI",
  subtitle: "AI Agents · Automation · Operations",
  tagline: "AI that does the work, and shows its work.",
  bio: "I build AI systems that do real work inside businesses, and I keep them honest once they're live. At Cyndra AI I moved from AI Automation Engineer to Director of Artificial Intelligence in six months, working across client support, lead generation, content and reporting. Before AI I kept books in Xero and QuickBooks and ran hotel front offices in Singapore. That's why my systems ask before they act, check their own results and leave a record people can follow. Open to senior remote roles in AI and automation, and to consulting work.",
  contact: {
    email: "jasherchan@truehubsolutions.com",
    linkedin: "https://linkedin.com/in/jasherchan",
    github: "https://github.com/jasherjoshuachan",
  },
  resume: {
    pdf: "/jasher-cv.pdf",
    word: "/jasher-chan-resume-ats.docx",
  },
  calUrl: "https://cal.com/truehubsolutions/career-chat",
  availability: "OPEN TO WORK & CONSULTING",
};

export type Service = {
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly iconName: string;
};

export const services: Service[] = [
  {
    title: "AI Agents & Automation",
    description:
      "Agents that work inside the tools your team already uses: email, calendar, files and chat. I set them up, train the people who use them, and stay on to fix what breaks. Anything that matters waits for a person's yes.",
    highlights: ["AI Agents", "n8n Workflows", "Human Approval", "Client Training"],
    iconName: "Zap",
  },
  {
    title: "Custom Software & Web Apps",
    description:
      "Internal tools, dashboards and websites built around how the business actually runs. AppSheet when it needs to be live this week, Next.js when it needs to last.",
    highlights: ["Web Applications", "Dashboards", "AppSheet · Next.js", "Cloudflare"],
    iconName: "Settings",
  },
  {
    title: "Finance & Reporting Systems",
    description:
      "Xero and QuickBooks work, payroll and reporting, connected to the rest of the business. I kept the books before I automated them, so the numbers get checked properly.",
    highlights: ["Xero & QuickBooks", "Payroll", "Weekly Reports", "Reconciliation"],
    iconName: "BookOpen",
  },
];

export type CaseStudy = {
  readonly client: string;
  readonly industry: string;
  readonly scope: string;
  readonly description: string;
  readonly outcomes: readonly string[];
  readonly tags: readonly string[];
  readonly stack?: string;
  readonly link?: { readonly href: string; readonly label: string };
};

export const caseStudies: CaseStudy[] = [
  {
    client: "AI Agents for Business Owners",
    industry: "AI Services",
    scope: "Setup, training and support at Cyndra AI",
    description:
      "Business owners want an assistant that works on their own computer, with their own accounts. I set the agents up on the client's machine, connect them to email, calendar, files and chat, train the client on live calls, and fix problems remotely when something stops.",
    outcomes: [
      "Agents running on clients' own machines",
      "Email, calendar, files and chat connected",
      "Live training calls with each client",
      "Fixes checked on the client's real setup before I call them done",
    ],
    tags: ["AI Agents", "Client Support", "Training"],
    stack: "Claude · OpenAI · MCP · Telegram · Slack · macOS",
  },
  {
    client: "Automation Health Check",
    industry: "Operations",
    scope: "Catches automations that fail quietly",
    description:
      "An automation can report success and still send old data. I built a daily check that watches every scheduled job and, for the ones people rely on, reads what was actually sent and compares it with what it should say.",
    outcomes: [
      "Watches 152 scheduled jobs",
      "Exposed a failure that had silently stopped five scheduled sends",
      "Checks the content, not only the success light",
      "Names the job and the reason when something is stale",
    ],
    tags: ["Reliability", "Monitoring", "Automation"],
    stack: "Python · n8n · Telegram",
  },
  {
    client: "Bulig",
    industry: "Open Source",
    scope: "Framework for AI coding agents",
    description:
      "Bulig means \"lend a hand\" in Hiligaynon. It takes a coding job from plan to merged change, with a person approving the plan and the merge. Every feature is a plugin, and a plugin can only use what it declares.",
    outcomes: [
      "People approve the plan and the merge",
      "Plugins are refused anything they didn't declare",
      "Can check the live site after a change and offer to undo it",
      "Free to use under the MIT licence",
    ],
    tags: ["Open Source", "TypeScript", "AI Agents"],
    stack: "TypeScript · Node.js · SQLite · Claude Code · GitHub",
    link: { href: "https://github.com/jasherjoshuachan/bulig", label: "View the code on GitHub" },
  },
  {
    client: "Zero to Agent",
    industry: "Education",
    scope: "Free course on building AI agents",
    description:
      "A plain-language course that takes a beginner from \"what is a model\" to a working agent. I wrote the lessons and built the site. There's no login, and progress stays in the learner's own browser.",
    outcomes: [
      "Starts from zero, no coding background assumed",
      "Lessons, hands-on labs and review practice",
      "Placement quiz and glossary",
      "Free, with no account needed",
    ],
    tags: ["Course", "Writing", "Web App"],
    stack: "Astro · Starlight",
    link: { href: "https://learn.truehubsolutions.com", label: "Open the course" },
  },
  {
    client: "OpenClaw Agent Team",
    industry: "Business Services",
    scope: "Six agents for agency operations",
    description:
      "My first multi-agent system, built to run my own agency. Six specialised agents handled messages, task routing and bookkeeping support over Telegram and WhatsApp, from a single cloud server. It's retired now, and what it taught me shapes how I build agents today.",
    outcomes: [
      "Six specialised agents with 22 custom skills",
      "Self-hosted on one cloud server",
      "Reached through Telegram and WhatsApp",
      "Built and run solo",
    ],
    tags: ["Multi-Agent", "Infrastructure", "Operations"],
    stack: "OpenClaw · Python · Telegram Bot API · WhatsApp · Linux VPS",
    link: { href: "https://github.com/jasherjoshuachan/claude-max-api-proxy", label: "View a component on GitHub" },
  },
  {
    client: "WhatsApp Client Intake",
    industry: "Business Services",
    scope: "Built for True Hub Solutions",
    description:
      "New enquiries used to land in a personal inbox. This pipeline gives them their own WhatsApp number, replies to each one, logs the contact and alerts the team.",
    outcomes: [
      "Automatic first reply to each enquiry",
      "Contact details and time logged to Notion",
      "Instant alert to the team",
      "Business messages kept apart from personal ones",
    ],
    tags: ["WhatsApp API", "n8n", "Notion"],
    stack: "WhatsApp Cloud API · n8n · Notion · Linux VPS",
    link: { href: "https://github.com/jasherjoshuachan/ths-whatsapp-intake", label: "View documentation on GitHub" },
  },
  {
    client: "Recycled Materials Trading Client",
    industry: "Waste Management & Recycling",
    scope: "Finance and operations systems",
    description:
      "The business ran on spreadsheets and manual work. I set up the books in Xero, then built payroll, leave and expense systems around them and a web app for the daily work.",
    outcomes: [
      "Xero bookkeeping set up from scratch",
      "Custom payroll and leave system",
      "Expense tracking connected to Xero",
      "Internal web app for daily operations",
    ],
    tags: ["Xero", "Payroll", "Web App"],
    stack: "AppSheet · FastAPI · Python · Google Sheets · Apps Script · Xero API",
    link: { href: "https://github.com/truehubsolutions/hsk-platform", label: "View documentation on GitHub" },
  },
  {
    client: "NGO / Foundation",
    industry: "Non-Profit",
    scope: "Website and automation",
    description:
      "Rebuilt the organisation's website and automated its donor messages and internal reporting, so a small team spends less time on admin.",
    outcomes: [
      "Website redesign and development",
      "Automated donor messages",
      "Internal reporting workflows",
    ],
    tags: ["Web Dev", "n8n", "Automation"],
    stack: "WordPress · n8n · Cloudflare Pages",
    link: { href: "https://github.com/truehubsolutions/wao-foundation-stack", label: "View documentation on GitHub" },
  },
];

export type SkillGroup = {
  readonly category: string;
  readonly skills: readonly string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "AI & Automation",
    skills: ["AI Agents", "Multi-Agent Systems", "Claude API", "OpenAI API", "MCP", "n8n", "Durable Workflows", "Prompt Design", "Human Approval Flows", "System Integration"],
  },
  {
    category: "Development & Infrastructure",
    skills: ["TypeScript", "JavaScript", "Node.js", "React", "Next.js", "Tailwind CSS", "REST APIs", "SQL (basics)", "Python (working)", "FastAPI", "Google Apps Script", "AppSheet", "WordPress", "Cloudflare", "Git", "Linux Servers"],
  },
  {
    category: "Finance & Accounting",
    skills: ["Xero Online", "QuickBooks Online", "Bookkeeping", "Payroll", "Financial Reporting", "A/P · A/R", "Bank Reconciliation", "Expense Management"],
  },
  {
    category: "Business Operations",
    skills: ["Operations Management", "Project Management", "Team Leadership", "Vendor Management", "Restaurant & Hotel Ops", "Revenue Management", "Night Audit & Reporting", "Staff Training", "Hospitality Auditing", "Cost Control"],
  },
  {
    category: "Workspace & Collaboration",
    skills: ["Google Workspace", "Notion", "Figma / Canva", "Docker (basics)", "GitHub Actions", "Postman", "VS Code", "SSH / CLI"],
  },
  {
    category: "Tools & Tech",
    skills: ["Microsoft Office Suite", "Adobe Creative Suite", "POS Systems", "Hotel Management Systems", "Stripe", "Google Analytics", "Loom", "Make / Zapier"],
  },
];

export type TimelineItem = {
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly type: "current" | "business" | "corporate" | "early";
  readonly description: string;
};

export const timeline: TimelineItem[] = [
  {
    period: "May 2026 – Present",
    role: "Director of Artificial Intelligence",
    company: "Cyndra AI",
    location: "Remote",
    type: "current",
    description:
      "Joined as AI Automation Engineer and was promoted in November 2026. I set up and support AI agents for clients, built the reporting behind the outreach operation, run content workflows that wait for human approval, and produce the founders' weekly growth report.",
  },
  {
    period: "Nov 2025 – Present",
    role: "Founder · AI Automation Engineer",
    company: "True Hub Solutions",
    location: "Remote",
    type: "current",
    description:
      "My own consultancy for international small businesses: AI agents, workflow automation, websites and internal tools. Built OpenClaw, a six-agent system, and a WhatsApp intake pipeline.",
  },
  {
    period: "Oct 2024 – Nov 2025",
    role: "Founder · Bookkeeper",
    company: "JChan Bookkeeping Services",
    location: "Remote",
    type: "business",
    description:
      "Kept multi-currency books in Xero and QuickBooks for international small businesses, and built payroll, leave and expense tools to replace manual work. It grew into True Hub Solutions.",
  },
  {
    period: "Feb 2023 – Feb 2026",
    role: "Daily Operations Manager",
    company: "Best Holistic Life",
    location: "Remote",
    type: "business",
    description:
      "Managed daily operations for a lifestyle magazine: content scheduling, vendor relations, workflows, and process automation.",
  },
  {
    period: "Jan 2022 – Dec 2024",
    role: "Small Business Owner",
    company: "Jean's Delights",
    location: "Philippines",
    type: "business",
    description:
      "Founded and operated a food cart business. Direct P&L management, inventory, payroll, and small-business financial operations from day one.",
  },
  {
    period: "Dec 2018 – Nov 2021",
    role: "Assistant Front Office Manager",
    company: "CherryLoft Resorts and Hotels Pte Ltd",
    location: "Singapore",
    type: "corporate",
    description:
      "Managed front office operations for a Singapore boutique hotel: revenue management, reservations, team supervision, and guest experience.",
  },
  {
    period: "Nov 2017 – Feb 2018",
    role: "Financial Services Representative",
    company: "Prudential Assurance Company Singapore",
    location: "Singapore",
    type: "corporate",
    description:
      "Financial advisory and insurance services for individual and corporate clients.",
  },
  {
    period: "Dec 2016 – Aug 2017",
    role: "Assistant Front Office Manager",
    company: "CherryLoft Resorts and Hotels Pte Ltd",
    location: "Singapore",
    type: "corporate",
    description:
      "First stint at CherryLoft: front office operations, reservations, and guest relations.",
  },
  {
    period: "Oct 2015 – Mar 2016",
    role: "Restaurant Manager",
    company: "Integrated Food Concepts Pte Ltd / Jamie Oliver",
    location: "Singapore",
    type: "early",
    description:
      "Full restaurant operations management: staffing, P&L, service standards, and vendor relations.",
  },
  {
    period: "Sep 2014 – Sep 2015",
    role: "Earlier Roles",
    company: "Olivine Networks & Others",
    location: "Singapore · Philippines",
    type: "early",
    description:
      "Operations management and customer service roles across Singapore and the Philippines. Full details available upon request.",
  },
];

export const stats = [
  { value: "10+", label: "Years Experience", sub: "Hotels, books, then AI" },
  { value: "6", label: "Months to Director", sub: "At Cyndra AI" },
  { value: "18", label: "Public Projects", sub: "Code on GitHub" },
];

export const education = {
  degree: "B.S. in Business Administration",
  major: "Major in Operations Management",
  fullDegree: "Bachelor of Science in Business Administration",
  institution: "University of St. La Salle",
  period: "2009 – 2013",
};

export const credentials = [
  { name: "QuickBooks ProAdvisor", issuer: "Intuit", short: "QBO" },
  { name: "Xero Advisor Certified", issuer: "Xero Limited", short: "Xero" },
];

export type Reference = {
  readonly name: string;
  readonly role: string;
  readonly company: string;
};

export const references: Reference[] = [
  {
    name: "Dhamielyn A. Sarno MIT",
    role: "ProVA PH Coach",
    company: "ProVA PH",
  },
  {
    name: "Jeanette Hizole-Rey",
    role: "Kajea Bookkeeping Coach",
    company: "Kajea Bookkeeping",
  },
];
