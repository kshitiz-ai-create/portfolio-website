// Single source of truth — all resume-derived content.
// Verified from D:\Work Data\Resume Job\Kshitiz_Khandelwal_Resume (new1).pdf
// Do NOT add facts absent from the resume. Copy may be edited for clarity,
// but numbers, qualifiers ("about", "estimated", "per client") and scope stay.

export type FlowKind = "pipeline" | "monitor" | "conversation" | "loop" | "content";

export type Project = {
  id: string;
  title: string;
  category: string;
  /** Outcome-first title, built only from the result data below. */
  headline: string;
  /** The job a buyer wants done — used for the "what do you need automated" chips. */
  job: string;
  problem: string;
  summary: string;
  /** What the system does, step by step — used by the diagram and the list. */
  steps: string[];
  /** Headline result. `value` is shown large; keep the qualifier in `label`. */
  result: { value: string; label: string };
  /** Supporting results, shown smaller. */
  extra: { value: string; label: string }[];
  tools: string[];
  flow: { kind: FlowKind; input: string; output: string };
};

const projects: Project[] = [
  {
    id: "ai-sdr",
    title: "AI SDR System",
    category: "Sales automation",
    headline: "Cut manual prospecting by about 70%.",
    job: "Find and follow up with leads",
    problem:
      "Prospecting was manual, slow and inconsistent — from finding leads to researching them and following up.",
    summary:
      "An automated sales pipeline that finds prospects, researches them, verifies their email, writes a personalized first message and follows up — processing 100+ contacts a day with minimal human input.",
    steps: [
      "Lead sourcing",
      "Prospect enrichment",
      "Website scraping",
      "Email verification",
      "Personalized outreach",
      "Multi-touch follow-up",
    ],
    result: { value: "~70%", label: "less manual prospecting effort (about)" },
    extra: [
      { value: "100+", label: "contacts processed per day" },
      { value: "3–5%", label: "reply rate on cold outreach" },
    ],
    tools: ["Gmail", "Google Sheets", "ChatGPT", "Web scraping", "Follow-up sequences"],
    flow: { kind: "pipeline", input: "New prospect", output: "Reply in inbox" },
  },
  {
    id: "uspto",
    title: "USPTO Legal Monitoring System",
    category: "Legal automation",
    headline: "Gave attorneys back 3–5 hours a day.",
    job: "Watch filings and brief my team",
    problem:
      "Attorneys at a US law firm were checking patent and trademark filings by hand to catch updates that needed action.",
    summary:
      "A real-time monitor for 50+ active filings. It detects office actions, rejection notices, missing documentation and status changes, then turns the raw update into an attorney-ready brief.",
    steps: [
      "Office actions",
      "Rejection notices",
      "Missing documentation",
      "Status changes",
    ],
    result: { value: "3–5 hrs", label: "saved per attorney, per day" },
    extra: [
      { value: "50+", label: "active filings tracked" },
      { value: "Week 1", label: "measurable ROI within the first week" },
    ],
    tools: ["Google Sheets", "Airtable", "Gmail", "Webhooks", "Google Calendar"],
    flow: { kind: "monitor", input: "USPTO filing updates", output: "Attorney-ready brief" },
  },
  {
    id: "voice",
    title: "AI Voice Leasing Assistant",
    category: "Voice AI",
    headline: "Answers rental inquiries end to end.",
    job: "Answer and qualify inbound calls",
    problem:
      "Every rental inquiry needed a staff member to answer, qualify the caller, suggest apartments and book a viewing.",
    summary:
      "An inbound AI voice assistant built on Vapi. It answers rental inquiries, collects requirements, recommends apartment options, schedules viewings, captures the lead and triggers follow-up.",
    steps: [
      "Collect requirements",
      "Recommend apartments",
      "Schedule viewing",
      "Capture lead",
      "Trigger follow-up",
    ],
    result: { value: "End to end", label: "inbound rental inquiries handled without human intervention" },
    extra: [],
    tools: ["Vapi", "AI voice", "Lead capture", "Follow-up automation"],
    flow: { kind: "conversation", input: "Inbound call", output: "Viewing booked" },
  },
  {
    id: "crm",
    title: "CRM Automation Platform",
    category: "CRM workflows",
    headline: "An estimated 4–6 hours a week back, per client.",
    job: "Run my CRM lifecycle",
    problem:
      "Lead capture, routing and nurturing were fragmented, and handled differently in each client vertical.",
    summary:
      "Customer lifecycle workflows — lead capture, routing, nurturing, appointment scheduling and communication — deployed across multiple client verticals.",
    steps: ["Capture", "Route", "Nurture", "Schedule", "Communicate"],
    result: { value: "4–6 hrs", label: "of manual work saved per client, per week (estimated)" },
    extra: [],
    tools: ["CRM", "Lead routing", "Nurturing", "Scheduling"],
    flow: { kind: "loop", input: "New lead", output: "Customer lifecycle" },
  },
  {
    id: "linkedin",
    title: "LinkedIn Automation Pipeline",
    category: "Content automation",
    headline: "About 40% more LinkedIn reach in 60 days.",
    job: "Post on LinkedIn consistently",
    problem:
      "Posting consistently on LinkedIn took ongoing manual research and publishing effort.",
    summary:
      "An automated workflow that researches topics, generates posts and publishes them — built for a client.",
    steps: ["Research", "Generate", "Publish"],
    result: { value: "~40%", label: "more post reach within 60 days (about)" },
    extra: [],
    tools: ["Content research", "Generation", "Publishing"],
    flow: { kind: "content", input: "Topic research", output: "Published post" },
  },
];

export const profile = {
  name: "Kshitiz Khandelwal",
  role: "AI Automation Specialist",
  location: "Jaipur, Rajasthan, India",
  email: "Kshitizkhandelwal8606@gmail.com",
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kshitiz-khandelwal-aa185a293/",
  },

  hero: {
    headline: "AI systems that take the repetitive work off your team.",
    headlineAccent: "repetitive work",
    subhead:
      "I design and build automations for sales, legal, voice and CRM work — so leads get followed up, updates get caught and inquiries get answered without someone doing it by hand.",
    primaryCta: { label: "See the work", href: "#projects" },
    secondaryCta: { label: "Book a discovery call", href: "#contact" },
    badge: "Available for new automation projects",
  },

  /** Hero pipeline — a generic explanation of what every system does. */
  pipeline: [
    { id: "inquiry", label: "Inquiry", detail: "A lead, call, email or filing update comes in." },
    { id: "enrich", label: "Enrich", detail: "The data is checked and filled in from the web and your tools." },
    { id: "decide", label: "AI decision", detail: "A model qualifies it, drafts a reply or writes a summary." },
    { id: "act", label: "Action", detail: "The outreach, booking, CRM update or brief goes out." },
    { id: "result", label: "Result", detail: "Your team gets the hours back — and the outcome is measured." },
  ],

  /** Headline results, each tied to the project it came from. */
  metrics: [
    { value: "~70%", label: "less manual prospecting", source: "AI SDR System" },
    { value: "3–5 hrs", label: "saved per attorney, per day", source: "USPTO Monitoring" },
    { value: "4–6 hrs", label: "saved per client, per week (est.)", source: "CRM Automation" },
    { value: "~40%", label: "more LinkedIn reach in 60 days", source: "LinkedIn Pipeline" },
  ],

  projects,

  process: [
    { step: "Discovery", detail: "Map the process end to end: the manual work, the hand-offs, the failure points and the tools already in place." },
    { step: "Workflow design", detail: "Design the automation so every step has a clear trigger, transformation and destination." },
    { step: "AI development", detail: "Build it in n8n, Make and APIs — wiring AI models, integrations and triggers into one system." },
    { step: "Testing", detail: "Run it against real data and edge cases before it goes live." },
    { step: "Deployment", detail: "Ship to production with monitoring and documentation you own — not a black box." },
    { step: "Optimization", detail: "Tune throughput and edge cases as the system runs at scale." },
  ],

  stack: [
    {
      group: "AI models",
      items: ["ChatGPT (GPT-4)", "Claude", "Codex", "Vapi", "Voiceflow", "AI Agents", "Prompt Engineering"],
    },
    { group: "Automation", items: ["n8n", "Make.com", "Zapier"] },
    {
      group: "Data",
      items: ["Google Sheets", "Airtable", "Notion", "Web Scraping", "Data Enrichment"],
    },
    {
      group: "Integrations",
      items: ["REST APIs", "Webhooks", "Gmail", "Google Calendar", "Google Drive"],
    },
  ],

  contact: {
    headline: "Have a process that eats hours every week?",
    subtext:
      "Book a free discovery call. We’ll map where automation would save your team the most time — and whether it’s worth building.",
    primaryCta: {
      label: "Book a discovery call",
      href: "mailto:Kshitizkhandelwal8606@gmail.com?subject=AI%20Automation%20Discovery%20Call",
    },
    secondaryCta: { label: "Email me", href: "mailto:Kshitizkhandelwal8606@gmail.com" },
  },
};

export type Profile = typeof profile;
