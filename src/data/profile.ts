// Single source of truth — all resume-derived content.
// Verified from D:\Work Data\Resume Job\Kshitiz_Khandelwal_Resume (new1).pdf
// Do NOT add facts absent from the resume.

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
    headline: "AI Automation Specialist",
    subhead:
      "I build AI systems that eliminate repetitive work, automate business operations, and help companies scale faster through intelligent workflows.",
    primaryCta: { label: "View Projects", href: "#projects" },
    secondaryCta: { label: "Book a Discovery Call", href: "#contact" },
    badge: "Available for new automation projects",
  },

  metrics: [
    { value: 100, suffix: "+", label: "Emails Automated Daily", sub: "Cold outreach at scale" },
    { value: 70, suffix: "%", label: "Manual Work Reduced", sub: "Prospecting effort eliminated" },
    { value: 5, suffix: "+", label: "Production Automation Systems", sub: "Deployed for real clients" },
    { value: 3, suffix: "–5", label: "Attorney Hours Saved Per Day", sub: "USPTO monitoring automation" },
    { value: 40, suffix: "%", label: "LinkedIn Reach Increase", sub: "Within 60 days of deployment" },
  ],

  projects: [
    {
      id: "ai-sdr",
      title: "AI SDR System",
      tag: "Sales automation",
      problem:
        "Manual prospecting was slow and inconsistent across lead sourcing, enrichment, and follow-up.",
      solution:
        "A fully automated sales pipeline: lead sourcing, prospect enrichment, website scraping, email verification, personalized outreach generation, and multi-touch follow-up — processing 100+ contacts/day with minimal human input.",
      impact: "Reduced manual prospecting effort by ~70%; achieved a 3–5% reply rate on cold outreach at scale.",
      tech: ["Gmail", "Google Sheets", "ChatGPT", "Web scraping", "Follow-up sequences"],
    },
    {
      id: "uspto",
      title: "USPTO Legal Monitoring System",
      tag: "Legal automation",
      problem:
        "Attorneys manually monitored patent and trademark application updates across many filings.",
      solution:
        "Real-time monitoring workflow for a US law firm tracking 50+ active filings — auto-detecting office actions, rejection notices, missing documentation, and status changes, with AI-generated attorney-ready briefs from raw legal updates.",
      impact: "Saved 3–5 hours/day per attorney; measurable ROI within the first week of deployment.",
      tech: ["Google Sheets", "Airtable", "Gmail", "Webhooks", "Google Calendar"],
    },
    {
      id: "voice",
      title: "AI Voice Leasing Assistant",
      tag: "Conversational AI",
      problem:
        "Rental inquiries required live staff to qualify, recommend, and schedule every lead.",
      solution:
        "An inbound AI voice assistant using Vapi that handles rental inquiries end-to-end: collecting requirements, recommending apartment options, scheduling viewings, capturing lead data, and triggering automated follow-up communications.",
      impact: "End-to-end inbound rental handling without human intervention.",
      tech: ["Vapi", "AI voice", "Lead capture", "Follow-up automation"],
    },
    {
      id: "crm",
      title: "CRM Automation Platform",
      tag: "CRM workflows",
      problem:
        "Lead capture, routing, and nurturing were fragmented across client verticals.",
      solution:
        "Customer lifecycle workflows covering lead capture, routing, nurturing, appointment scheduling, and communication — deployed across multiple client verticals.",
      impact: "Reduced average client manual workload by an estimated 4–6 hours/week per client.",
      tech: ["CRM", "Lead routing", "Nurturing", "Scheduling"],
    },
    {
      id: "linkedin",
      title: "LinkedIn Automation Pipeline",
      tag: "Content automation",
      problem:
        "Consistent LinkedIn content required ongoing manual research and publishing effort.",
      solution:
        "An automated content research, generation, and publishing workflow built for a client.",
      impact: "Increased the client\u2019s LinkedIn post reach by ~40% within 60 days of deployment.",
      tech: ["Content research", "Generation", "Publishing"],
    },
  ],

  process: [
    { step: "Discovery", detail: "Map the business process end to end — the manual work, the hand-offs, the failure points, and the systems already in place." },
    { step: "Workflow Design", detail: "Architect the automation across platforms so every step has a clear trigger, transform, and destination." },
    { step: "AI Development", detail: "Implement the workflow in n8n, Make, and APIs — wiring AI models, integrations, and triggers into one reliable system." },
    { step: "Testing", detail: "Run against real data and edge cases before it goes live; validation catches drift early." },
    { step: "Deployment", detail: "Ship to production with monitoring and documentation the client owns — not a black box." },
    { step: "Optimization", detail: "Tune for throughput and edge cases as the system runs at scale." },
  ],

  stack: [
    {
      group: "AI Models",
      items: ["ChatGPT (GPT-4)", "Claude", "Codex", "Vapi", "Voiceflow", "AI Agents", "Prompt Engineering"],
    },
    {
      group: "Automation",
      items: ["n8n", "Make.com", "Zapier"],
    },
    {
      group: "Data & Storage",
      items: ["Google Sheets", "Airtable", "Notion", "Web Scraping", "Data Enrichment"],
    },
    {
      group: "Integrations",
      items: ["REST APIs", "Webhooks", "Gmail", "Google Calendar", "Google Drive"],
    },
  ],

  contact: {
    headline: "Let\u2019s Build Your Next AI Automation System",
    subtext:
      "Book a free discovery call and we\u2019ll map the highest-impact automation opportunities in your business.",
    primaryCta: { label: "Book a Call", href: "mailto:Kshitizkhandelwal8606@gmail.com?subject=AI%20Automation%20Discovery%20Call" },
    secondaryCta: { label: "Email Me", href: "mailto:Kshitizkhandelwal8606@gmail.com" },
  },
}

export type Profile = typeof profile
