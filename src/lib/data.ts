export const person = {
  name: "Jasher Joshua A. Chan",
  title: "Director of AI",
  headline: "I put AI to work in small teams, and make sure it keeps working.",
  summary: "I build it, train the people who use it, and check the results.",
  email: "jasherchan@truehubsolutions.com",
  linkedin: "https://linkedin.com/in/jasherchan",
  github: "https://github.com/jasherjoshuachan",
  calUrl: "https://cal.com/truehubsolutions/career-chat",
  resume: {
    pdf: "/jasher-cv.pdf",
    word: "/jasher-chan-resume-ats.docx",
  },
};

export const facts = [
  { value: "6 months", label: "from engineer to director, at Cyndra AI" },
  { value: "10+ years", label: "in hotels, finance and operations, then AI" },
  { value: "152 jobs", label: "watched by a daily check I built" },
];

export type Proof = {
  readonly problem: string;
  readonly built: string;
  readonly result: string;
  readonly how: string;
  readonly checked: string;
  readonly tools: string;
  readonly evidence?: "attack" | "report" | "payroll" | "workflow";
  readonly link?: { readonly href: string; readonly label: string };
};

export const proofs: Proof[] = [
  {
    problem: "AI agents obey whoever talks to them",
    built: "Bulig, an open source agent that asks first",
    result: "42 attack runs, 0 actions without a yes",
    how: "Bulig plans, writes, tests and ships code. It can’t start building or merge on its own say-so: a person answers both questions, and each yes works once.",
    checked: "A test suite attacks it with planted secrets and fake orders before every merge. What still gets through is written down.",
    tools: "TypeScript, Claude Code, SQLite, Postgres",
    evidence: "attack",
    link: { href: "/bulig", label: "Try to break it" },
  },
  {
    problem: "Automations failed and nobody noticed",
    built: "A daily check on 152 scheduled jobs",
    result: "Exposed five sends that had silently stopped",
    how: "Each job has a rule for what fresh output looks like. For the ones people rely on, the check reads what was actually sent, not only the success light.",
    checked: "I traced the stopped sends to one changed encryption key, fixed it, and confirmed the messages were arriving again.",
    tools: "Python, n8n, Telegram",
    evidence: "report",
  },
  {
    problem: "Owners wanted AI on their own computers",
    built: "Agents set up on their machines, with live training",
    result: "Email, calendar, files and chat, all connected",
    how: "At Cyndra AI I install the agent, connect the owner’s accounts, train them on a call, and fix problems remotely when something stops.",
    checked: "A fix counts as done only after it works in the client’s real chat.",
    tools: "Claude, OpenAI, MCP, Telegram, Slack",
  },
  {
    problem: "A trading business ran on spreadsheets",
    built: "Payroll, leave and expenses, connected to Xero",
    result: "Books, payroll and daily work in one setup",
    how: "I set up the books in Xero first, then built the payroll, leave and expense tools around them, with a web app for daily operations.",
    checked: "I kept the books myself, so payroll and expenses had to agree with Xero.",
    tools: "AppSheet, Apps Script, FastAPI, Xero API",
    evidence: "payroll",
  },
  {
    problem: "New enquiries landed in a personal inbox",
    built: "WhatsApp intake that replies, logs and alerts",
    result: "Every enquiry gets a reply and a record",
    how: "A dedicated business number feeds a workflow that answers the first message, saves the contact and alerts the team.",
    checked: "Each contact is saved with its details and time, so a missed enquiry shows up.",
    tools: "WhatsApp Cloud API, n8n, Notion",
    evidence: "workflow",
    link: { href: "https://github.com/jasherjoshuachan/ths-whatsapp-intake", label: "Read the documentation" },
  },
];

export const fit = {
  good: [
    "Leading AI in a small or mid-size team",
    "Finance and operations systems that have to be right",
    "Getting non-technical people to use AI at work",
  ],
  not: ["On-site roles", "Mobile apps", "Kubernetes or large cloud infrastructure"],
};

export const path = [
  { period: "2026", role: "Director of AI", place: "Cyndra AI" },
  { period: "2025", role: "Founder, AI automation", place: "True Hub Solutions" },
  { period: "2024", role: "Founder, bookkeeping", place: "JChan Bookkeeping" },
  { period: "2023", role: "Daily operations manager", place: "Best Holistic Life" },
  { period: "2014", role: "Hotels, restaurants, own food business", place: "" },
];

export const references = [
  { name: "Jess Mason", role: "Co-Founder, Cyndra AI" },
  { name: "Johann Sathianathen", role: "Co-Founder, Cyndra AI" },
];

export const publicWork = [
  { name: "Bulig", what: "try to break it", href: "/bulig" },
  { name: "Zero to Agent", what: "free AI course", href: "https://learn.truehubsolutions.com" },
  { name: "Headroom", what: "Mac app", href: "https://github.com/jasherjoshuachan/headroom-bar" },
];

export const tools = ["Claude", "OpenAI", "MCP", "n8n", "TypeScript", "Node.js", "React", "Next.js", "Cloudflare", "AppSheet", "Xero", "QuickBooks"];

export const credentials = ["Xero Advisor Certified", "QuickBooks ProAdvisor", "B.S. Business Administration"];
