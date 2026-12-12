export type PlatformOption = 'QuickBooks Online' | 'QuickBooks Desktop' | 'Desktop to Online Migration';

export interface QuotePreset {
  sourceLabel: string;
  recommendedTier: string;
  monthlyEstimate: number;
  oneTimeEstimate: number;
  platform: PlatformOption;
  summaryLines: string[];
}

export interface ServiceItem {
  index: string;
  id: string;
  title: string;
  priceAnchor: string;
  billingNote: string;
  spanClass: string;
  description: string;
  deliverables: string[];
  defaultPlatform: PlatformOption;
  estimatedMonthly: number;
  estimatedOneTime: number;
}

export const HERO_IMAGES = {
  workspace: '/src/assets/images/hero_ledger_workspace_1797102004038.jpg',
  remoteDesk: '/src/assets/images/remote_desk_collaboration_1797102004922.jpg',
  principal: '/src/assets/images/founder_portrait_editorial_1797102004828.jpg',
};

export const HERO_METRICS = [
  {
    value: 'QBO & QBD',
    label: 'Full dual-platform QuickBooks coverage',
  },
  {
    value: 'From $349/mo',
    label: 'Fixed monthly USD fees, month-to-month',
  },
  {
    value: '7 Business Days',
    label: 'Read-only onboarding and file audit',
  },
  {
    value: 'By the 10th',
    label: 'CPA-ready close delivered every month',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    index: '01.',
    id: 'monthly-bookkeeping',
    title: 'Monthly Bookkeeping (Online & Desktop)',
    priceAnchor: 'From $349',
    billingNote: 'per month · fixed USD',
    spanClass: 'lg:col-span-7',
    description:
      'Consistent monthly categorization, bank and credit card reconciliations, accounts payable/receivable tracking, and CPA-ready financial statements closed by the 10th of each month—whether your ledger lives in QuickBooks Online or QuickBooks Desktop.',
    deliverables: [
      'Bank, credit card, and loan account reconciliations',
      'Monthly Profit & Loss, Balance Sheet, and Cash Flow report',
      'Named dedicated bookkeeper plus senior reviewer sign-off',
      'Direct year-end handoff package for your US CPA',
    ],
    defaultPlatform: 'QuickBooks Online',
    estimatedMonthly: 349,
    estimatedOneTime: 0,
  },
  {
    index: '02.',
    id: 'catchup-cleanup',
    title: 'No-Judgment Catch-Up & Cleanup',
    priceAnchor: 'From $599',
    billingNote: 'one-time project',
    spanClass: 'lg:col-span-5',
    description:
      'Months behind, commingled expenses, or uncategorized opening balances? We reconstruct historical books quietly and accurately so you can hand clean financials to your CPA or lender without embarrassment.',
    deliverables: [
      'Prior-month and prior-year transaction reconstruction',
      'Duplicate entry and unapplied payment resolution',
      'Balance sheet tie-out to prior tax returns',
    ],
    defaultPlatform: 'QuickBooks Desktop',
    estimatedMonthly: 0,
    estimatedOneTime: 599,
  },
  {
    index: '03.',
    id: 'desktop-migration',
    title: 'Desktop-to-Online Migration',
    priceAnchor: 'From $499',
    billingNote: 'flat migration fee',
    spanClass: 'lg:col-span-5',
    description:
      'Moving off QuickBooks Desktop Pro, Premier, or Enterprise? We prep your file, clean inactive lists, preserve open receivables/payables, and verify line-by-line trial balance parity after the switch.',
    deliverables: [
      'Pre-migration health check and list condensation',
      'Full trial balance & balance sheet verification',
      'Bank feed reconnection and opening rule setup',
    ],
    defaultPlatform: 'Desktop to Online Migration',
    estimatedMonthly: 0,
    estimatedOneTime: 499,
  },
  {
    index: '04.',
    id: 'setup-training',
    title: 'QuickBooks Setup, Chart of Accounts & Training',
    priceAnchor: 'From $350',
    billingNote: 'fixed setup session',
    spanClass: 'lg:col-span-7',
    description:
      'Start on solid ground. We configure a clean, industry-specific chart of accounts for contractors, agencies, clinics, or e-commerce sellers, set automated bank rules, and record a live walkthrough for your internal staff.',
    deliverables: [
      'Industry-tailored chart of accounts and class tracking',
      'Integration setup for Gusto, BILL, Dext, Stripe, or Shopify',
      '60-minute recorded Zoom walkthrough + 1 follow-up Q&A call',
      'Written SOP checklist for day-to-day invoicing & receipts',
    ],
    defaultPlatform: 'QuickBooks Online',
    estimatedMonthly: 0,
    estimatedOneTime: 350,
  },
];

export interface AudienceSegment {
  id: 'smb' | 'ecommerce' | 'non-us-llc';
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
  typicalStack: string;
}

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    id: 'smb',
    label: 'US Small Businesses',
    headline: 'Service firms, contractors, medical practices & agencies under $10M revenue',
    summary:
      'Built for established owners who want clean job costing, dependable payroll journals, and zero surprises when tax deadlines arrive.',
    bullets: [
      'Accrual or cash-basis close tailored to your CPA preferences',
      'Class and location tracking for multi-department margin visibility',
      '1099-NEC vendor tracking and January filing preparation',
      'Full support for legacy QuickBooks Desktop Premier & Enterprise files',
    ],
    typicalStack: 'QuickBooks Desktop / Online · Gusto · ADP · BILL · Dext',
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce Sellers',
    headline: 'Shopify, Amazon, Etsy & wholesale brands needing gross payout accuracy',
    summary:
      'Recording net bank deposits as sales distorts your margins and triggers tax errors. We book every payout gross of fees, refunds, reserves, and ad spend.',
    bullets: [
      'Gross-to-net payout clearing for Shopify, Amazon, Stripe, and PayPal',
      'Inventory valuation and Cost of Goods Sold (COGS) monthly journals',
      'Merchant fee, chargeback, and shipping label reconciliation',
      'Sales tax liability tracking across multi-state nexus thresholds',
    ],
    typicalStack: 'QuickBooks Online · Shopify · Amazon Seller Central · A2X · Stripe',
  },
  {
    id: 'non-us-llc',
    label: 'Non-US Founders (US LLC)',
    headline: 'International founders operating a US single-member or multi-member LLC',
    summary:
      'Keep your US entity compliant year-round so your tax preparer has every owner contribution, distribution, and cross-border transfer cleanly documented.',
    bullets: [
      'Clean US GAAP-aligned books ready for Form 5472 and pro forma 1120',
      'Separate tracking of foreign owner capital transfers & reimbursements',
      'Mercury, Relay, Wise, and Stripe multi-currency reconciliation',
      'Overnight turnaround across US and international time zones',
    ],
    typicalStack: 'QuickBooks Online · Mercury · Relay · Wise · Stripe',
  },
];

export interface PlatformWorkflow {
  id: 'qbo' | 'qbd' | 'ecosystem';
  label: string;
  headline: string;
  lead: string;
  steps: { title: string; detail: string }[];
  caption: string;
}

export const PLATFORM_WORKFLOWS: PlatformWorkflow[] = [
  {
    id: 'qbo',
    label: 'QuickBooks Online',
    headline: 'Cloud-native bookkeeping with zero shared passwords',
    lead: 'You invite TyconLedger as your Accountant User inside QuickBooks Online. You retain full master-admin ownership and can revoke access in two clicks.',
    steps: [
      {
        title: 'Accountant-User Access',
        detail: 'Connects directly via Intuit QuickBooks Online Accountant with a complete user audit trail on every journal entry.',
      },
      {
        title: 'Automated Bank & Receipt Feeds',
        detail: 'Read-only bank connections paired with Dext or Hubdoc eliminate shoeboxes of receipts and manual statement downloads.',
      },
      {
        title: 'Monthly Close Review',
        detail: 'Reconciliations, uncleared transaction checks, and exception questions are resolved in a shared checklist by the 10th.',
      },
    ],
    caption: 'Supports Simple Start, Essentials, Plus, and Advanced subscriptions.',
  },
  {
    id: 'qbd',
    label: 'QuickBooks Desktop',
    headline: 'Seamless remote access for Pro, Premier & Enterprise files',
    lead: 'Most virtual bookkeepers refuse QuickBooks Desktop. We specialize in four secure remote workflows so your office staff never lose access to the company file.',
    steps: [
      {
        title: 'Cloud Hosting (Rightworks / Ace Cloud)',
        detail: 'Work concurrently inside your hosted QuickBooks Desktop environment with bank-grade MFA and nightly off-site backups.',
      },
      {
        title: 'Qbox File Sync',
        detail: 'Ideal for small teams keeping Desktop on an office PC—Qbox locks and syncs your .QBW file automatically with zero version conflicts.',
      },
      {
        title: 'Encrypted Remote Desktop or Accountant Copy',
        detail: 'Scheduled Splashtop/VPN sessions after business hours or structured .QBX / .QBA Accountant Copy transfers for periodic cleanups.',
      },
    ],
    caption: 'Supports QuickBooks Desktop Pro, Premier, Contractor, Manufacturing & Enterprise.',
  },
  {
    id: 'ecosystem',
    label: 'Connected Apps',
    headline: 'Every payout, bill, and payroll run tied out cleanly',
    lead: 'Clean QuickBooks ledgers depend on disciplined integrations. We configure and reconcile the surrounding operational tools your business already runs.',
    steps: [
      {
        title: 'Payroll & Contractor Compliance',
        detail: 'Gusto, ADP, Paychex, and QuickBooks Payroll wage, tax, and benefit journals mapped accurately to departments.',
      },
      {
        title: 'Bill Pay & Expense Capture',
        detail: 'BILL, Melio, Ramp, Divvy, Expensify, and Dext configured with approval thresholds and automatic attachment links.',
      },
      {
        title: 'Commerce & Banking Feeds',
        detail: 'Shopify, Amazon Seller Central, Stripe, PayPal, Square, Mercury, Relay, and Chase reconciled to zero clearing variance.',
      },
    ],
    caption: 'All connections operate via scoped API tokens or read-only accountant roles.',
  },
];

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  kicker?: string;
  transactions: string;
  accounts: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'essential',
    name: 'Essential',
    price: 349,
    transactions: 'Up to 125 monthly transactions',
    accounts: 'Up to 3 bank / credit card accounts',
    description: 'Clean monthly bookkeeping for lean service firms, consultants, and early-stage US LLCs.',
    features: [
      'QuickBooks Online or QuickBooks Desktop',
      'Monthly bank & credit card reconciliations',
      'Monthly Profit & Loss and Balance Sheet',
      'Dedicated bookkeeper + senior close review',
      'Year-end CPA handoff package',
      'Month-to-month · cancel with 30 days notice',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 549,
    kicker: 'Most chosen by US businesses',
    transactions: 'Up to 350 monthly transactions',
    accounts: 'Up to 6 bank / card accounts',
    description: 'Structured accrual bookkeeping for established companies, agencies, and single-channel e-commerce brands.',
    features: [
      'Everything in Essential, plus:',
      '1 e-commerce payout channel or AP/AR tracking',
      'Monthly Cash Flow Statement & KPI summary',
      'Payroll journal entries (Gusto, ADP, QBO)',
      '1099-NEC vendor tracking year-round',
      'Monthly 30-minute video review call',
    ],
    highlighted: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    price: 849,
    transactions: 'Up to 750 monthly transactions',
    accounts: 'Up to 12 bank / card / loan accounts',
    description: 'Controller-grade monthly close for multi-channel sellers, contractors, and high-volume Desktop Enterprise teams.',
    features: [
      'Everything in Growth, plus:',
      'Multi-channel Shopify, Amazon & wholesale clearing',
      'Inventory & COGS monthly reconciliation',
      'Class, job-cost, or multi-location reporting',
      'Executive variance notes & cash-runway review',
      'Priority Slack / Microsoft Teams channel',
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    dimension: 'Monthly Cost',
    tycon: '$349 – $849 fixed USD',
    inHouse: '$4,800 – $6,500 + payroll taxes',
    hourlyCpa: '$900 – $2,200 variable hourly',
    diy: '6–12 owner hours every month',
  },
  {
    dimension: 'QuickBooks Desktop & Online',
    tycon: 'Both supported remotely',
    inHouse: 'Depends on single hire',
    hourlyCpa: 'Often QBO-only or billed extra',
    diy: 'Frequent reconciliation errors',
  },
  {
    dimension: 'Two-Tier Accuracy Review',
    tycon: 'Dedicated bookkeeper + senior sign-off',
    inHouse: 'Single point of failure',
    hourlyCpa: 'Usually year-end only',
    diy: 'None until tax filing',
  },
  {
    dimension: 'E-Commerce & 5472 Readiness',
    tycon: 'Gross payout & owner-transfer schedules',
    inHouse: 'Requires specialized training',
    hourlyCpa: 'High cleanup surcharge',
    diy: 'High penalty & audit risk',
  },
  {
    dimension: 'Contract Commitment',
    tycon: 'Month-to-month · zero lock-in',
    inHouse: 'Hiring, training & severance risk',
    hourlyCpa: 'Annual retainer common',
    diy: 'Ongoing evening/weekend drag',
  },
];

export interface CaseStudy {
  metric: string;
  context: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  platform: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    metric: '14 months reconciled in 9 business days',
    context: 'QuickBooks Desktop Premier Cleanup',
    quote:
      'We were over a year behind on our Desktop contractor file and our CPA was about to file an extension. TyconLedger connected via Qbox, cleaned every open job balance without interrupting our office, and delivered a tie-out our tax partner approved on the first pass.',
    author: 'Marcus Holloway',
    role: 'Managing Partner',
    company: 'Ridgecrest Mechanical LLC',
    platform: 'QuickBooks Desktop Premier',
  },
  {
    metric: '$0.00 payout variance across 3 sales channels',
    context: 'Shopify & Amazon Gross Reconciliation',
    quote:
      'Our previous bookkeeper was booking net bank payouts as revenue, overstating gross margin by nearly 11%. TyconLedger rebuilt our clearing accounts and now closes our books by the 8th of every month.',
    author: 'Hannah Lindholm',
    role: 'Founder',
    company: 'Northcoast Goods Co.',
    platform: 'QuickBooks Online Plus',
  },
  {
    metric: '6 years of Desktop history migrated cleanly',
    context: 'Desktop-to-Online Transition',
    quote:
      'Two other firms told us we had to start a blank company file and lose historical comparisons. TyconLedger condensed our lists, migrated six full fiscal years into QuickBooks Online, and matched our prior Balance Sheet to the penny.',
    author: 'David Okafor',
    role: 'Director of Operations',
    company: 'Verve Advisory Group',
    platform: 'QBD to QBO Migration',
  },
];

export const ONBOARDING_STEPS = [
  {
    index: '01.',
    title: '20-Minute Discovery Call',
    timing: 'Day 1',
    detail: 'We review your QuickBooks setup (Online or Desktop), monthly volume, and any prior backlog—with zero sales pressure.',
  },
  {
    index: '02.',
    title: 'Fixed Quote & Engagement Letter',
    timing: 'Day 2',
    detail: 'You receive a clear written USD scope, month-to-month agreement, and optional mutual NDA before work begins.',
  },
  {
    index: '03.',
    title: 'Read-Only Access & Diagnostic',
    timing: 'Days 3–5',
    detail: 'You grant Accountant-User or hosted Desktop access and read-only bank feeds. We audit your chart of accounts and opening balances.',
  },
  {
    index: '04.',
    title: 'Predictable Monthly Close',
    timing: 'By the 10th monthly',
    detail: 'Your books are reconciled, reviewed by a senior lead, and delivered with P&L, Balance Sheet, and Cash Flow commentary.',
  },
];

export const SECURITY_CONTROLS = [
  {
    title: 'Never Share Bank Passwords',
    detail: 'We use read-only accountant bank feeds or monthly PDF statements uploaded to an encrypted client portal. We never request your banking credentials or move funds.',
  },
  {
    title: 'Scoped QuickBooks Ownership',
    detail: 'You stay Master Admin on QuickBooks Online or your hosted Desktop server. Every entry carries a timestamped user audit trail and access is revocable anytime.',
  },
  {
    title: 'Encrypted Portal, Never Email Attachments',
    detail: 'Sensitive tax returns, W-9s, payroll summaries, and Desktop backup files travel exclusively through MFA-protected encrypted portals.',
  },
  {
    title: 'Signed Engagement Letter & NDA',
    detail: 'Every client engagement includes strict confidentiality terms, written data-handling standards, and a standalone NDA available on request.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How do you work on my QuickBooks Desktop file remotely without disrupting my office?',
    answer:
      'We support four established Desktop workflows depending on your setup: cloud hosting via Rightworks or Ace Cloud Hosting for real-time multi-user access, Qbox file-locking sync for office PCs, encrypted after-hours Splashtop/VPN sessions, or structured Accountant Copy (.QBX/.QBA) transfers. We recommend the cleanest fit during your discovery call.',
  },
  {
    question: 'Do I have to give you my bank or credit card login passwords?',
    answer:
      'No—never. Most major US banks (Chase, Bank of America, Mercury, Relay, Amex, Wells Fargo) offer read-only accountant view permissions or automated QuickBooks feeds. If a local credit union lacks read-only roles, you simply drop monthly PDF statements into your encrypted TyconLedger folder.',
  },
  {
    question: 'We are 6 to 18 months behind on our books. Can you catch us up?',
    answer:
      'Yes, and with zero judgment. Catch-up cleanups are one of our most requested services. After a quick diagnostic of your QuickBooks file, we quote a flat project fee based on the number of backlogged months and accounts, reconcile every period, and tie your ending balances to your prior tax return.',
  },
  {
    question: 'Are we locked into an annual contract?',
    answer:
      'No. All monthly bookkeeping engagements are month-to-month with transparent fixed USD pricing. You can pause, upgrade, or cancel anytime with 30 days notice—and you always retain 100% ownership of your QuickBooks file and supporting records.',
  },
  {
    question: 'Do you file US tax returns or work with our existing CPA?',
    answer:
      'We work seamlessly with your existing US CPA by delivering a clean, audit-trailed year-end financial package (reconciled Trial Balance, Balance Sheet schedules, and 1099-NEC summaries). If you do not have a tax preparer—or are a non-US founder needing Form 5472 and pro forma 1120—we coordinate directly with our US PTIN-registered tax partners.',
  },
  {
    question: 'Can you migrate our historical data from QuickBooks Desktop to QuickBooks Online?',
    answer:
      'Yes. Our flat-fee migration process includes pre-migration list cleanup, target-limit checks, inventory and payroll mapping, full data conversion, and a post-migration Trial Balance audit confirming that your Balance Sheet and P&L match to the exact cent.',
  },
  {
    question: 'How do you handle Shopify, Amazon, and Stripe payouts?',
    answer:
      'Instead of booking net deposits as sales, we reconcile payouts through dedicated clearing accounts so gross revenue, customer refunds, marketplace fees, chargebacks, and ad spend are categorized accurately every month—leaving $0.00 unallocated clearing balance.',
  },
];
