export interface CandidateProfile {
  name: string;
  role: string;
  location: string;
  summary: string;
  githubUrl: string;
  repoUrl: string;
  email: string;
  skills: string[];
}

export const CANDIDATE_PROFILE: CandidateProfile = {
  name: "Anubhav",
  role: "Full-Stack & Frontend Systems Engineer",
  location: "India / Remote Available",
  summary: "Engineered BriefMail from scratch: an autonomous executive email intelligence engine combining deterministic regex rules, Gemini 3.5 Flash Lite, Supabase PostgreSQL, and 60fps GSAP/Motion micro-interactions.",
  githubUrl: "https://github.com/Anubhx",
  repoUrl: "https://github.com/Anubhx/BriefMail",
  email: "anubhav@briefmail.dev",
  skills: [
    "Next.js 15 (App Router)",
    "TypeScript",
    "React 19",
    "Tailwind CSS v4",
    "GSAP & ScrollTrigger",
    "Framer Motion",
    "Supabase & PostgreSQL (RLS)",
    "Clerk Auth",
    "Gemini 3.5 Flash Lite LLM",
    "n8n Webhook Architecture",
    "Mobile-First UI/UX",
  ],
};

export interface DemoEmail {
  id: string;
  sender: string;
  senderEmail: string;
  avatar: string;
  subject: string;
  snippet: string;
  category: "career" | "finance" | "meetings" | "system";
  timestamp: string;
  isUrgent?: boolean;
  isStarred?: boolean;
  isRead?: boolean;
  actionRequired?: string;
  metadata?: {
    salary?: string;
    stage?: string;
    amount?: string;
    dueDate?: string;
    meetingTime?: string;
    meetLink?: string;
    otpCode?: string;
    latencyMs?: number;
  };
}

export const DEMO_EMAILS: DemoEmail[] = [
  {
    id: "email-1",
    sender: "Northwind Recruiting",
    senderEmail: "careers@northwind.example",
    avatar: "ST",
    subject: "Formal Offer: Staff Frontend Engineer - Global Infrastructure",
    snippet: "We are thrilled to extend this offer to join the Northwind frontend infrastructure team. Total comp package details enclosed.",
    category: "career",
    timestamp: "12m ago",
    isUrgent: true,
    isStarred: true,
    isRead: false,
    actionRequired: "Review & Sign Offer Letter",
    metadata: {
      salary: "₹52,00,000 / yr + Equity",
      stage: "offered",
      latencyMs: 14,
    },
  },
  {
    id: "email-2",
    sender: "Amazon Web Services",
    senderEmail: "no-reply-aws@amazon.com",
    avatar: "AWS",
    subject: "AWS Invoice #INV-92813 - $148.20 Due Mar 18",
    snippet: "Your monthly AWS invoice for EC2, RDS, and CloudFront is ready. Automatic debit scheduled in 4 days.",
    category: "finance",
    timestamp: "34m ago",
    isStarred: false,
    isRead: false,
    actionRequired: "Review Invoice Breakdown",
    metadata: {
      amount: "$148.20",
      dueDate: "Mar 18, 2026",
      latencyMs: 8,
    },
  },
  {
    id: "email-3",
    sender: "Elena Rao (Acme)",
    senderEmail: "elena@acme.example",
    avatar: "VC",
    subject: "Technical Architecture Deep-Dive: BriefMail Engine",
    snippet: "Hi Anubhav, looking forward to discussing your streaming Next.js 15 architecture and zero-layout-shift UI pipeline tomorrow at 3 PM IST.",
    category: "meetings",
    timestamp: "1h ago",
    isUrgent: true,
    isStarred: true,
    isRead: true,
    actionRequired: "Join Google Meet at 3:00 PM",
    metadata: {
      meetingTime: "Tomorrow, 3:00 PM – 3:45 PM IST",
      meetLink: "https://meet.google.com/bfm-demo-arch",
      latencyMs: 12,
    },
  },
  {
    id: "email-4",
    sender: "GitHub Security",
    senderEmail: "noreply@github.com",
    avatar: "GH",
    subject: "Your GitHub 2FA authentication code: 849201",
    snippet: "Use verification code 849201 to complete your session sign-in. Code expires in 10 minutes.",
    category: "system",
    timestamp: "2h ago",
    isUrgent: false,
    isStarred: false,
    isRead: false,
    actionRequired: "1-Click Copy Code",
    metadata: {
      otpCode: "849201",
      latencyMs: 6,
    },
  },
  {
    id: "email-5",
    sender: "HDFC Bank Alert",
    senderEmail: "alerts@hdfcbank.net",
    avatar: "HD",
    subject: "₹4,200.00 debited via UPI to Cloudflare Pro",
    snippet: "Your HDFC account **4819 was debited for ₹4,200 on 12-Mar-2026. Avail balance updated.",
    category: "finance",
    timestamp: "3h ago",
    isStarred: false,
    isRead: true,
    actionRequired: "Tagged as Software Subscription",
    metadata: {
      amount: "₹4,200.00",
      latencyMs: 7,
    },
  },
  {
    id: "email-6",
    sender: "Contoso Hiring Team",
    senderEmail: "jobs@contoso.example",
    avatar: "LN",
    subject: "Next Steps: Founding Frontend Systems Engineer",
    snippet: "Your performance exercise was exceptional. Sam would love to jump on a 30-minute founder conversation this Friday.",
    category: "career",
    timestamp: "5h ago",
    isUrgent: true,
    isStarred: true,
    isRead: true,
    actionRequired: "Confirm Friday 4 PM Time Slot",
    metadata: {
      stage: "interviewing",
      latencyMs: 18,
    },
  },
  {
    id: "email-7",
    sender: "Google Cloud Platform",
    senderEmail: "cloud-billing@google.com",
    avatar: "GC",
    subject: "Monthly Statement: Gemini Flash Lite API Consumption",
    snippet: "Your Gemini 3.5 Flash Lite API usage for 18,400 structured extractions totaled $4.12. 100% within free credit tier.",
    category: "finance",
    timestamp: "8h ago",
    isStarred: false,
    isRead: true,
    actionRequired: "No Action Needed",
    metadata: {
      amount: "$4.12 (Covered by credits)",
      latencyMs: 9,
    },
  },
];

export const TOUR_STEPS = [
  {
    id: 1,
    title: "Ingestion Engine",
    subtitle: "Noise vs. Signal",
    tagline: "How BriefMail cuts through chaotic inboxes in 12ms",
  },
  {
    id: 2,
    title: "Specialized Surfaces",
    subtitle: "Career, Finance & More",
    tagline: "Context-aware engines that organize emails by real-world job",
  },
  {
    id: 3,
    title: "AI Daily Briefing",
    subtitle: "Executive TL;DR",
    tagline: "Automated structured synthesis of action items & saved hours",
  },
  {
    id: 4,
    title: "Interactive Sandbox",
    subtitle: "Hands-On Dummy Run",
    tagline: "Test the live product with search, filters, and instant actions",
  },
  {
    id: 5,
    title: "Architecture & Profile",
    subtitle: "Engineering Rigor",
    tagline: "Tech stack, performance benchmarks, and hiring dossier",
  },
] as const;

export const SIMULATED_BRIEF = {
  date: "Today's Briefing",
  emailsScanned: 48,
  noiseFiltered: 39,
  highSignalExtracted: 9,
  estimatedMinutesSaved: 46,
  urgentActions: [
    {
      id: "act-1",
      title: "Review Northwind Staff Frontend Offer Package",
      deadline: "Friday 5:00 PM",
      category: "Career",
      badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    },
    {
      id: "act-2",
      title: "Confirm Technical Architecture Google Meet with Acme",
      deadline: "Tomorrow 3:00 PM",
      category: "Meetings",
      badgeClass: "bg-purple-50 text-purple-700 border-purple-200",
    },
    {
      id: "act-3",
      title: "Verify AWS Cloud Compute Debit ($148.20)",
      deadline: "Due Mar 18",
      category: "Finance",
      badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
  ],
  categoryMetrics: [
    { label: "Career Inquiries", count: 3, icon: "briefcase", color: "#4338CA" },
    { label: "Financial Debits", count: 4, icon: "credit-card", color: "#16803C" },
    { label: "Calendar Syncs", count: 2, icon: "calendar", color: "#6D28D9" },
    { label: "OTPs & Alerts", count: 2, icon: "shield", color: "#C2570F" },
  ],
};
