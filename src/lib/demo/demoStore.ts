export interface DemoEmailItem {
  id: string;
  gmail_account_id: string;
  message_id: string;
  thread_id: string;
  subject: string;
  from_email: string;
  from_name: string;
  snippet: string;
  body_text?: string;
  received_at: string;
  category: string;
  subcategory: string;
  classification_tier: number;
  confidence_score: number;
  ai_summary: string;
  has_action_item: boolean;
  is_read: boolean;
  is_starred: boolean;
  is_archived: boolean;
  is_snoozed: boolean;
  extracted_data?: Record<string, any>;
  metadata?: Record<string, any>;
}

export const DEMO_EMAILS_LIST: DemoEmailItem[] = [
  {
    id: "demo-em-1",
    gmail_account_id: "demo-acc-1",
    message_id: "msg-stripe-offer",
    thread_id: "th-stripe-1",
    subject: "Formal Offer: Staff Frontend Infrastructure Engineer",
    from_email: "careers@northwind.example",
    from_name: "Northwind Recruiting",
    snippet: "We are thrilled to extend this formal offer for the Staff Frontend Infrastructure role. Total compensation package and equity details are enclosed.",
    body_text: "Hi Anubhav,\n\nWe were incredibly impressed by your technical architecture exercise and BriefMail demo. We would like to extend an offer for the Staff Frontend Infrastructure role.\n\nCompensation:\n- Base: ₹45,00,000 / year\n- Target Bonus: ₹7,00,000\n- Total CTC: ₹52,00,000 LPA + Tier 1 Equity Grant\n- Joining Date: April 14, 2026\n\nPlease review and let us know your decision by Friday 5 PM IST.\n\nBest regards,\nStripe Talent Team",
    received_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    category: "career",
    subcategory: "offer",
    classification_tier: 2,
    confidence_score: 0.99,
    ai_summary: "Formal offer letter from Northwind for Staff Frontend role (₹52 LPA CTC). Response requested by Friday 5 PM.",
    has_action_item: true,
    is_read: false,
    is_starred: true,
    is_archived: false,
    is_snoozed: false,
    extracted_data: {
      company: "Northwind",
      role: "Staff Frontend Infrastructure Engineer",
      salary: "₹52 LPA",
      deadline: "Friday 5:00 PM IST",
      stage: "offered",
    },
  },
  {
    id: "demo-em-2",
    gmail_account_id: "demo-acc-1",
    message_id: "msg-aws-inv",
    thread_id: "th-aws-1",
    subject: "AWS Invoice #INV-92813 - $148.20 Due Mar 18",
    from_email: "no-reply-aws@amazon.com",
    from_name: "Amazon Web Services",
    snippet: "Your monthly AWS invoice for EC2, RDS, and CloudFront is ready. Automatic debit scheduled in 4 days.",
    body_text: "Greetings from Amazon Web Services,\n\nYour invoice for billing period Feb 1 - Feb 28 is now available.\nAmount Due: $148.20 USD\nPayment Due Date: March 18, 2026\nPayment Method: Visa ending in 4819\n\nThank you for using AWS.",
    received_at: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    category: "finance",
    subcategory: "invoice",
    classification_tier: 1,
    confidence_score: 0.98,
    ai_summary: "Monthly AWS cloud invoice for $148.20 due on March 18, 2026.",
    has_action_item: true,
    is_read: false,
    is_starred: false,
    is_archived: false,
    is_snoozed: false,
    extracted_data: {
      vendor: "AWS",
      amount: "$148.20",
      due_date: "2026-03-18",
    },
  },
  {
    id: "demo-em-3",
    gmail_account_id: "demo-acc-1",
    message_id: "msg-vercel-meet",
    thread_id: "th-vercel-1",
    subject: "Technical Architecture Deep-Dive: BriefMail Engine (Google Meet)",
    from_email: "elena@acme.example",
    from_name: "Elena Rao (Acme)",
    snippet: "Hi Anubhav, looking forward to discussing your streaming Next.js 15 architecture and zero-layout-shift UI pipeline tomorrow at 3 PM IST.",
    body_text: "Hi Anubhav,\n\nI reviewed your BriefMail codebase and the GSAP scroll choreography is extremely clean. I would love to walk through your edge caching and Supabase RLS strategies.\n\nWhen: Tomorrow, 3:00 PM – 3:45 PM IST\nVideo Link: https://meet.google.com/bfm-demo-arch\n\nSee you then,\nElena",
    received_at: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
    category: "meetings",
    subcategory: "interview",
    classification_tier: 2,
    confidence_score: 0.97,
    ai_summary: "Architecture interview scheduled with Elena Rao (Acme) for Tomorrow at 3:00 PM IST via Google Meet.",
    has_action_item: true,
    is_read: true,
    is_starred: true,
    is_archived: false,
    is_snoozed: false,
    extracted_data: {
      meeting_time: "Tomorrow, 3:00 PM IST",
      meet_link: "https://meet.google.com/bfm-demo-arch",
      organizer: "Elena Rao (Acme)",
    },
  },
  {
    id: "demo-em-4",
    gmail_account_id: "demo-acc-1",
    message_id: "msg-github-otp",
    thread_id: "th-github-1",
    subject: "Your GitHub 2FA authentication code: 849201",
    from_email: "noreply@github.com",
    from_name: "GitHub Security",
    snippet: "Use verification code 849201 to complete your session sign-in. Code expires in 10 minutes.",
    body_text: "Hello,\n\nYour GitHub verification code is:\n\n849201\n\nThis code expires in 10 minutes. If you did not request this code, please check your account security immediately.",
    received_at: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
    category: "system",
    subcategory: "otp",
    classification_tier: 1,
    confidence_score: 1.0,
    ai_summary: "GitHub Two-Factor Authentication 6-digit code: 849201 (valid 10 mins).",
    has_action_item: false,
    is_read: false,
    is_starred: false,
    is_archived: false,
    is_snoozed: false,
    extracted_data: {
      otp_code: "849201",
      expires_in: "10 mins",
    },
  },
  {
    id: "demo-em-5",
    gmail_account_id: "demo-acc-1",
    message_id: "msg-hdfc-upi",
    thread_id: "th-hdfc-1",
    subject: "₹4,200.00 debited via UPI to Cloudflare Pro",
    from_email: "alerts@hdfcbank.net",
    from_name: "HDFC Bank Alert",
    snippet: "Your HDFC account **4819 was debited for ₹4,200 on 12-Mar-2026. Avail balance updated.",
    body_text: "Dear Customer,\n\nINR 4,200.00 has been debited from your account **4819 on 12-MAR-26 via UPI to Cloudflare Pro subscription.\nAvailable Balance: INR 1,48,290.00.",
    received_at: new Date(Date.now() - 180 * 60 * 1000).toISOString(),
    category: "finance",
    subcategory: "debit",
    classification_tier: 1,
    confidence_score: 0.99,
    ai_summary: "HDFC account debit of ₹4,200.00 for Cloudflare Pro subscription.",
    has_action_item: false,
    is_read: true,
    is_starred: false,
    is_archived: false,
    is_snoozed: false,
    extracted_data: {
      amount: "₹4,200.00",
      type: "debit",
    },
  },
  {
    id: "demo-em-6",
    gmail_account_id: "demo-acc-1",
    message_id: "msg-linear-job",
    thread_id: "th-linear-1",
    subject: "Next Steps: Founding Frontend Systems Engineer",
    from_email: "jobs@contoso.example",
    from_name: "Contoso Hiring Team",
    snippet: "Your performance exercise was exceptional. Sam would love to jump on a 30-minute founder conversation this Friday.",
    body_text: "Hi Anubhav,\n\nThanks for submitting the take-home challenge. The engineering team was blown away by the framerate stability and clean component boundaries.\n\nKarri would love to chat with you this Friday at 4:00 PM.\n\nBest,\nLinear Team",
    received_at: new Date(Date.now() - 300 * 60 * 1000).toISOString(),
    category: "career",
    subcategory: "interview",
    classification_tier: 2,
    confidence_score: 0.96,
    ai_summary: "Contoso invited you to a founder chat with Sam this Friday at 4 PM after reviewing take-home challenge.",
    has_action_item: true,
    is_read: true,
    is_starred: true,
    is_archived: false,
    is_snoozed: false,
    extracted_data: {
      company: "Contoso",
      role: "Founding Frontend Systems Engineer",
      stage: "interviewing",
    },
  },
];

export const DEMO_CAREER_DATA = {
  applications: [
    {
      id: "app-stripe",
      user_id: "demo-user",
      company_name: "Northwind",
      role_title: "Staff Frontend Infrastructure Engineer",
      current_stage: "offered",
      applied_date: new Date(Date.now() - 14 * 24 * 3600 * 1000).toISOString(),
      job_board: "Direct Outreach",
      salary_offered: 52,
      offer_letters: [
        {
          id: "off-1",
          ctc_lpa: 52,
          fixed_lpa: 45,
          variable_lpa: 7,
          joining_date: "2026-04-14",
          offer_deadline: "2026-03-20",
          location: "Bengaluru / Hybrid",
          work_mode: "Hybrid",
          raw_text: "Base: ₹45 LPA, Performance: ₹7 LPA, Equity: Tier 1 RSUs",
          status: "pending",
        },
      ],
      emails: {
        id: "demo-em-1",
        category: "career",
        subcategory: "offer",
        subject: "Formal Offer: Staff Frontend Infrastructure Engineer",
        from_email: "careers@northwind.example",
      },
    },
    {
      id: "app-vercel",
      user_id: "demo-user",
      company_name: "Acme",
      role_title: "Next.js Infrastructure Architect",
      current_stage: "interviewing",
      applied_date: new Date(Date.now() - 8 * 24 * 3600 * 1000).toISOString(),
      job_board: "Email Referral",
      notes: "Technical round 3 scheduled with Elena Rao for tomorrow 3 PM IST.",
      emails: {
        id: "demo-em-3",
        category: "career",
        subcategory: "interview",
        subject: "Technical Architecture Deep-Dive: BriefMail Engine",
        from_email: "elena@acme.example",
      },
    },
    {
      id: "app-linear",
      user_id: "demo-user",
      company_name: "Contoso",
      role_title: "Founding Frontend Systems Engineer",
      current_stage: "interviewing",
      applied_date: new Date(Date.now() - 12 * 24 * 3600 * 1000).toISOString(),
      job_board: "Direct",
      notes: "Founder chat with Sam this Friday 4 PM.",
      emails: {
        id: "demo-em-6",
        category: "career",
        subcategory: "interview",
        subject: "Next Steps: Founding Frontend Systems Engineer",
        from_email: "jobs@contoso.example",
      },
    },
    {
      id: "app-deepmind",
      user_id: "demo-user",
      company_name: "Google DeepMind",
      role_title: "Applied AI Systems Engineer",
      current_stage: "applied",
      applied_date: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
      job_board: "Careers Portal",
      notes: "Application submitted for Gemini Agentic systems team.",
    },
  ],
};

export const DEMO_FINANCE_DATA = {
  overview: {
    total_debits: 42800,
    total_credits: 185000,
    total_debits_this_month: 42800,
    total_credits_this_month: 185000,
    next_emi: {
      lender: "HDFC Loan",
      amount: 18500,
      due_date: "2026-03-25",
      days_left: 7,
    },
    active_sips_total: 25000,
    has_data: true,
  },
  transactions: [
    {
      id: "tx-1",
      vendor: "AWS Cloud Compute",
      amount: 12450,
      type: "debit",
      date: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
      category: "Software & Hosting",
    },
    {
      id: "tx-2",
      vendor: "Cloudflare Pro",
      amount: 4200,
      type: "debit",
      date: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
      category: "Infrastructure",
    },
    {
      id: "tx-3",
      vendor: "Client Consulting Payout",
      amount: 185000,
      type: "credit",
      date: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
      category: "Salary & Income",
    },
  ],
  emi_tracker: [
    {
      id: "emi-1",
      lender: "HDFC Bank",
      amount: 18500,
      due_date: "2026-03-25",
      days_left: 7,
      category: "Home & Hardware",
    },
  ],
  sip_investments: [
    {
      id: "sip-1",
      fund_name: "Parag Parikh Flexi Cap Fund",
      amount: 15000,
      frequency: "Monthly",
      status: "Active",
    },
    {
      id: "sip-2",
      fund_name: "Mirae Asset Large Cap Fund",
      amount: 10000,
      frequency: "Monthly",
      status: "Active",
    },
  ],
  subscriptions: [
    { id: "sub-1", name: "AWS Cloud", amount: 12450, cycle: "Monthly", renewal_date: "2026-03-18" },
    { id: "sub-2", name: "Cloudflare Pro", amount: 4200, cycle: "Monthly", renewal_date: "2026-04-12" },
    { id: "sub-3", name: "GitHub Copilot", amount: 1650, cycle: "Monthly", renewal_date: "2026-03-28" },
  ],
  has_data: true,
};

export const DEMO_MEETINGS_DATA = [
  {
    id: "meet-1",
    title: "Acme Technical Architecture Deep-Dive",
    organizer_name: "Elena Rao",
    organizer_email: "elena@acme.example",
    start_time: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
    end_time: new Date(Date.now() + 25 * 3600 * 1000).toISOString(),
    meeting_link: "https://meet.google.com/bfm-demo-arch",
    platform: "meet",
    agenda: "Reviewing streaming Next.js 15 Server Components, edge latency, and Supabase RLS policies.",
    attendees: [
      { name: "Anubhav", email: "anubhav@briefmail.dev" },
      { name: "Elena Rao", email: "elena@acme.example" },
    ],
  },
  {
    id: "meet-2",
    title: "Contoso Founder Chat with Sam",
    organizer_name: "Sam Okafor",
    organizer_email: "karri@contoso.example",
    start_time: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
    end_time: new Date(Date.now() + 48.5 * 3600 * 1000).toISOString(),
    meeting_link: "https://meet.google.com/lin-karri-sync",
    platform: "meet",
    agenda: "Frontend systems architecture, micro-interactions, and high-agency engineering.",
    attendees: [
      { name: "Anubhav", email: "anubhav@briefmail.dev" },
      { name: "Sam Okafor", email: "karri@contoso.example" },
    ],
  },
];

export const DEMO_SYSTEM_BUNDLE_DATA = {
  unread_count: 1,
  emails: [
    {
      id: "demo-em-4",
      subject: "Your GitHub 2FA authentication code: 849201",
      snippet: "Use verification code 849201 to complete your session sign-in.",
      from_name: "GitHub Security",
      from_email: "noreply@github.com",
      received_at: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
      is_read: false,
      category: "system",
      subcategory: "otp",
    },
    {
      id: "demo-em-sys-2",
      subject: "Supabase: Automated Database Backup Completed",
      snippet: "Daily point-in-time PostgreSQL backup completed successfully with 0 errors.",
      from_name: "Supabase Platform",
      from_email: "alerts@supabase.io",
      received_at: new Date(Date.now() - 360 * 60 * 1000).toISOString(),
      is_read: true,
      category: "system",
      subcategory: "alert",
    },
  ],
};

export function getFilteredDemoEmails(params: {
  category?: string | null;
  search?: string | null;
  is_starred?: boolean;
  is_read?: boolean;
  page?: number;
  limit?: number;
}) {
  let list = [...DEMO_EMAILS_LIST];

  if (params.category && params.category !== "all") {
    const cat = params.category.toLowerCase();
    list = list.filter((e) =>
      e.category === cat ||
      e.subcategory === cat ||
      (cat === "finance_transaction" && e.category === "finance")
    );
  }

  if (params.is_starred !== undefined) {
    list = list.filter((e) => e.is_starred === params.is_starred);
  }

  if (params.search && params.search.trim() !== "") {
    const q = params.search.toLowerCase().trim();
    list = list.filter(
      (e) =>
        e.subject.toLowerCase().includes(q) ||
        e.from_name.toLowerCase().includes(q) ||
        e.snippet.toLowerCase().includes(q) ||
        e.from_email.toLowerCase().includes(q)
    );
  }

  const category_counts: Record<string, number> = {
    all: DEMO_EMAILS_LIST.length,
    career: DEMO_EMAILS_LIST.filter((e) => e.category === "career").length,
    finance: DEMO_EMAILS_LIST.filter((e) => e.category === "finance").length,
    finance_transaction: DEMO_EMAILS_LIST.filter((e) => e.category === "finance").length,
    meetings: DEMO_EMAILS_LIST.filter((e) => e.category === "meetings").length,
    system: DEMO_EMAILS_LIST.filter((e) => e.category === "system").length,
  };

  return {
    emails: list,
    total: list.length,
    page: params.page || 1,
    limit: params.limit || 50,
    hasMore: false,
    category_counts,
  };
}
