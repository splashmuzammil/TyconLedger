import { SiteCopy } from '../types';

export const enCopy: SiteCopy = {
  meta: {
    title: 'TyconLedger — Remote QuickBooks Online & Desktop Bookkeeping',
    description:
      'Remote QuickBooks Online and QuickBooks Desktop bookkeeping, catch-ups, setup, and migrations for growing US and global businesses.',
  },
  languageSwitcher: {
    ariaLabel: 'Select language',
    label: 'Language',
  },
  nav: {
    services: 'Services',
    platforms: 'Platforms',
    deliverables: 'Deliverables',
    pricing: 'Pricing',
    faq: 'FAQ',
    cta: 'Book Discovery Call',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  hero: {
    kickerParts: ['QuickBooks Online & Desktop', '100% Remote Delivery', 'US & International Entities'],
    headline: 'Calm, CPA-ready books for QuickBooks Online and Desktop.',
    subhead:
      'Dedicated remote bookkeeping, no-judgment catch-up cleanups, and clean Desktop-to-Online migrations—delivered on a fixed monthly USD fee without ever sharing your bank passwords.',
    primaryCta: 'Book Free 20-Min Call',
    secondaryCta: 'Estimate Monthly Fee',
    ecosystemLabel: 'Core QuickBooks & connected ledger ecosystem',
    ecosystemItems: [
      'QuickBooks Online',
      'QuickBooks Desktop Enterprise',
      'Rightworks & Qbox',
      'Shopify & Amazon',
      'Gusto, BILL & Dext',
    ],
    imageAlt:
      'TyconLedger minimalist financial advisory desk with laptop showing reconciled reports and ledger notebook',
    imageFallback: 'TyconLedger Remote QuickBooks Operations',
    imageKicker: 'Built for clarity, not chaos',
    imageCaption:
      'Whether your books live in QuickBooks Online or a multi-year Desktop Premier file, every balance sheet line ties out before your CPA ever sees it.',
    metrics: [
      { value: 'QBO & QBD', label: 'Full dual-platform QuickBooks coverage' },
      { value: 'From $349/mo', label: 'Fixed monthly USD fees, month-to-month' },
      { value: '7 Business Days', label: 'Read-only onboarding and file audit' },
      { value: 'By the 10th', label: 'CPA-ready close delivered every month' },
    ],
  },
  services: {
    kicker: 'Four focused QuickBooks practices',
    heading: 'Everything your ledger needs, scoped in plain USD.',
    intro:
      'No vague hourly retainers and no judgment if you fell behind. Start with a one-time cleanup, migrate off Desktop cleanly, or hand over your full monthly close.',
    fixedScopeNote: 'Fixed written scope before we start',
    inquireCta: 'Inquire About Scope',
    items: [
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
    ],
    audienceKicker: 'Who we work with',
    audienceHeading: 'Tailored workflows by business model',
    typicalStackLabel: 'Typical stack',
    segments: [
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
    ],
  },
  platforms: {
    kicker: 'Dual-platform remote architecture',
    heading: 'How we work remotely on both QuickBooks Online and Desktop.',
    intro:
      'Many remote firms only support cloud subscriptions and force Desktop owners into rushed conversions. We operate fluently inside both environments so you choose what fits your business.',
    imageAlt:
      'Senior QuickBooks specialist reviewing reconciled spreadsheets on dual monitors in a sunlit remote studio',
    imageFallback: 'Remote QuickBooks Online & Desktop Delivery',
    workflows: [
      {
        id: 'qbo',
        label: 'QuickBooks Online',
        headline: 'Cloud-native bookkeeping with zero shared passwords',
        lead: 'You invite TyconLedger as your Accountant User inside QuickBooks Online. You retain full master-admin ownership and can revoke access in two clicks.',
        steps: [
          {
            title: 'Accountant-User Access',
            detail:
              'Connects directly via Intuit QuickBooks Online Accountant with a complete user audit trail on every journal entry.',
          },
          {
            title: 'Automated Bank & Receipt Feeds',
            detail:
              'Read-only bank connections paired with Dext or Hubdoc eliminate shoeboxes of receipts and manual statement downloads.',
          },
          {
            title: 'Monthly Close Review',
            detail:
              'Reconciliations, uncleared transaction checks, and exception questions are resolved in a shared checklist by the 10th.',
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
            detail:
              'Work concurrently inside your hosted QuickBooks Desktop environment with bank-grade MFA and nightly off-site backups.',
          },
          {
            title: 'Qbox File Sync',
            detail:
              'Ideal for small teams keeping Desktop on an office PC—Qbox locks and syncs your .QBW file automatically with zero version conflicts.',
          },
          {
            title: 'Encrypted Remote Desktop or Accountant Copy',
            detail:
              'Scheduled Splashtop/VPN sessions after business hours or structured .QBX / .QBA Accountant Copy transfers for periodic cleanups.',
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
            detail:
              'Gusto, ADP, Paychex, and QuickBooks Payroll wage, tax, and benefit journals mapped accurately to departments.',
          },
          {
            title: 'Bill Pay & Expense Capture',
            detail:
              'BILL, Melio, Ramp, Divvy, Expensify, and Dext configured with approval thresholds and automatic attachment links.',
          },
          {
            title: 'Commerce & Banking Feeds',
            detail:
              'Shopify, Amazon Seller Central, Stripe, PayPal, Square, Mercury, Relay, and Chase reconciled to zero clearing variance.',
          },
        ],
        caption: 'All connections operate via scoped API tokens or read-only accountant roles.',
      },
    ],
  },
  deliverables: {
    kicker: 'What lands in your inbox by the 10th',
    heading: 'Inspect the exact monthly deliverables before you hire us.',
    intro:
      'Every close is reviewed by a senior accounting lead so you receive clean, readable statements instead of raw uncategorized spreadsheets.',
    tabs: {
      pnl: 'Monthly P&L',
      payouts: 'E-Commerce Payouts',
      cpaPack: 'CPA Handoff Pack',
    },
    pnl: {
      title: 'Sample Monthly Profit & Loss Statement (Accrual Basis)',
      subtitle: 'Period Ended October 31 · Reconciled in QuickBooks Online / Desktop · Figures in USD',
      status: 'Senior Review Completed · All 5 Accounts Tied Out',
      colCategory: 'Account Category',
      colCurrent: 'Current Month',
      colPrior: 'Prior Month',
      colChange: 'MoM Change',
      rows: [
        { label: 'Gross Service & Product Revenue', current: '$148,420.00', prior: '$136,150.00', change: '+9.0%', bold: false },
        { label: 'Cost of Goods & Direct Labor (COGS)', current: '($51,947.00)', prior: '($49,014.00)', change: '+6.0%', bold: false },
        { label: 'Gross Profit (65.0% Margin)', current: '$96,473.00', prior: '$87,136.00', change: '+10.7%', bold: true },
        { label: 'Payroll, Taxes & Contractor Expenses', current: '($41,200.00)', prior: '($40,800.00)', change: '+1.0%', bold: false },
        { label: 'Software, Hosting & Office Overhead', current: '($11,840.00)', prior: '($12,190.00)', change: '-2.9%', bold: false },
        { label: 'Marketing & Merchant Processing Fees', current: '($8,625.00)', prior: '($7,940.00)', change: '+8.6%', bold: false },
        { label: 'Net Operating Income', current: '$34,808.00', prior: '$26,206.00', change: '+32.8%', bold: true },
      ],
      notePrefix: 'Reviewer Note:',
      noteBody:
        'Gross margin expanded by 1.8 points as contractor utilization stabilized. All credit card receipts above $75 are attached directly to QuickBooks transactions.',
    },
    payouts: {
      title: 'Gross-to-Net E-Commerce Payout Reconciliation',
      subtitle: 'Shopify & Amazon Seller Central · Gross revenue booked accurately before platform fees',
      status: 'Clearing Variance: $0.00',
      colComponent: 'Settlement Component',
      colMapping: 'QuickBooks Mapping',
      colAmount: 'Amount (USD)',
      rows: [
        { line: 'Gross Shopify & Amazon Channel Sales', account: '4010 · Gross Sales', amount: '$92,640.00' },
        { line: 'Customer Refunds & Allowances', account: '4090 · Sales Returns', amount: '($3,418.50)' },
        { line: 'Collected Sales Tax (Liability)', account: '2150 · Sales Tax Payable', amount: '$5,112.40' },
        { line: 'Marketplace Commissions & FBA Fees', account: '5210 · Channel Fees', amount: '($13,284.10)' },
        { line: 'Sponsored Ads & Shipping Labels', account: '6140 · Fulfillment & Ads', amount: '($6,890.00)' },
        { line: 'Net Settlement Deposited to Operating Bank', account: '1010 · Chase Operating', amount: '$74,159.80' },
        { line: 'Unallocated Clearing Balance Variance', account: '1190 · Payout Clearing', amount: '$0.00' },
      ],
      notePrefix: 'Why this matters:',
      noteBody:
        'Recording only the $74,159.80 bank deposit would understate true gross revenue by $18,480.20 and misstate sales tax liability.',
    },
    cpaPack: {
      title: 'Year-End CPA Workpaper & Tax Readiness Package',
      subtitle: 'Delivered in an organized encrypted folder directly to your US tax preparer',
      status: 'Zero Extra Tax-Prep Cleanup Fees',
      includedLabel: 'Included annually',
      items: [
        {
          code: 'WP-01',
          title: 'Reconciled Trial Balance & General Ledger Export',
          scope: 'Matched line-by-line to December 31 bank, card, and merchant statements.',
        },
        {
          code: 'WP-02',
          title: 'Balance Sheet Supporting Schedules',
          scope: 'Loan amortization tie-outs, payroll liability checks, and fixed asset additions over $2,500.',
        },
        {
          code: 'WP-03',
          title: '1099-NEC Contractor & W-9 Compliance Register',
          scope: 'Eligible non-corporate US vendors verified by payment method before January 31 filing.',
        },
        {
          code: 'WP-04',
          title: 'Owner Contributions, Distributions & Form 5472 Log',
          scope: 'Every cross-border transfer and owner reimbursement cleanly categorized for US tax prep.',
        },
      ],
    },
    outcomesKicker: 'Measured client outcomes',
    outcomesHeading: 'Recent QuickBooks cleanups, migrations, and monthly closes.',
    caseStudies: [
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
    ],
  },
  pricing: {
    kicker: 'Fixed monthly pricing in USD',
    heading: 'Predictable monthly plans with zero annual lock-in.',
    intro:
      'Every plan includes QuickBooks Online or QuickBooks Desktop support, senior close review, and year-end CPA handoff. Use the interactive estimator below for an exact scope quote.',
    perMonth: '/ month',
    selectPlanPrefix: 'Select',
    selectPlanSuffix: 'Plan',
    tiers: [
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
    ],
    estimator: {
      kicker: 'Interactive scope estimator',
      heading: 'Calculate your monthly bookkeeping & catch-up estimate',
      step1: '1. QuickBooks Platform',
      platformLabels: {
        'QuickBooks Online': 'QuickBooks Online',
        'QuickBooks Desktop': 'QuickBooks Desktop',
        'Desktop to Online Migration': 'Migrate QBD → QBO',
      },
      step2: '2. Monthly Bank & Card Transactions',
      perMonthUnit: '/ month',
      step3: '3. Bank, Credit Card & Loan Accounts',
      accountSingular: 'account',
      accountPlural: 'accounts',
      step4: '4. Optional Specialized Scope',
      addonEcommerce: 'Shopify / Amazon Gross Payout Reconciliation',
      addonPayroll: 'Payroll Journals & 1099-NEC Contractor Tracking',
      addonForm5472: 'Non-US LLC Owner Ledger & Form 5472 Readiness',
      step5: '5. Behind on Prior Months? (One-Time Catch-Up)',
      upToDate: 'Up to date',
      monthBehindSingular: 'month behind',
      monthBehindPlural: 'months behind',
      outputKicker: 'Estimated fixed USD scope',
      recommendedPrefix: 'Recommended:',
      planWord: 'Plan',
      estimatedMonthlyLabel: 'Estimated Monthly Bookkeeping',
      configLabel: 'Platform Configuration',
      volumeLabel: 'Volume Scoped',
      txShort: 'tx',
      acctsShort: 'accts',
      migrationLineLabel: 'Desktop-to-Online Migration',
      oneTimeSuffix: 'one-time',
      catchupLineSuffix: '-Month Catch-Up Estimate',
      noOneTimeLabel: 'One-Time Cleanup / Migration',
      lockCta: 'Lock In This Estimate',
      disclaimer:
        'Exact final fee is confirmed in writing after a free 20-minute QuickBooks diagnostic. No obligation or credit card required.',
      customEstimateSource: 'Custom Scope Estimate',
      requestedServicePrefix: 'Requested Service:',
      selectedPlanPrefix: 'Selected Plan:',
    },
    comparison: {
      kicker: 'How TyconLedger compares',
      heading: 'Controller-level consistency without full-time payroll overhead.',
      colFactor: 'Comparison Factor',
      colTycon: 'TyconLedger',
      colInHouse: 'In-House Hire',
      colHourlyCpa: 'Hourly CPA Firm',
      colDiy: 'DIY Spreadsheets',
      rows: [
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
      ],
    },
  },
  security: {
    onboardingKicker: 'Up and running in 7 business days',
    onboardingHeading: 'A calm, structured handoff—without disrupting your workday.',
    onboardingIntro:
      'Switching bookkeepers or cleaning up a backlogged Desktop file should feel orderly from day one.',
    onboardingSteps: [
      {
        index: '01.',
        title: '20-Minute Discovery Call',
        timing: 'Day 1',
        detail:
          'We review your QuickBooks setup (Online or Desktop), monthly volume, and any prior backlog—with zero sales pressure.',
      },
      {
        index: '02.',
        title: 'Fixed Quote & Engagement Letter',
        timing: 'Day 2',
        detail:
          'You receive a clear written USD scope, month-to-month agreement, and optional mutual NDA before work begins.',
      },
      {
        index: '03.',
        title: 'Read-Only Access & Diagnostic',
        timing: 'Days 3–5',
        detail:
          'You grant Accountant-User or hosted Desktop access and read-only bank feeds. We audit your chart of accounts and opening balances.',
      },
      {
        index: '04.',
        title: 'Predictable Monthly Close',
        timing: 'By the 10th monthly',
        detail:
          'Your books are reconciled, reviewed by a senior lead, and delivered with P&L, Balance Sheet, and Cash Flow commentary.',
      },
    ],
    securityKicker: 'Security & confidentiality',
    securityHeading: 'How we protect your financial data.',
    securityIntro:
      'Remote bookkeeping only works when security is built into every permission. You always keep master control of your bank accounts and QuickBooks file.',
    controls: [
      {
        title: 'Never Share Bank Passwords',
        detail:
          'We use read-only accountant bank feeds or monthly PDF statements uploaded to an encrypted client portal. We never request your banking credentials or move funds.',
      },
      {
        title: 'Scoped QuickBooks Ownership',
        detail:
          'You stay Master Admin on QuickBooks Online or your hosted Desktop server. Every entry carries a timestamped user audit trail and access is revocable anytime.',
      },
      {
        title: 'Encrypted Portal, Never Email Attachments',
        detail:
          'Sensitive tax returns, W-9s, payroll summaries, and Desktop backup files travel exclusively through MFA-protected encrypted portals.',
      },
      {
        title: 'Signed Engagement Letter & NDA',
        detail:
          'Every client engagement includes strict confidentiality terms, written data-handling standards, and a standalone NDA available on request.',
      },
    ],
    leadershipKicker: 'Senior-led remote accountability',
    leadershipHeading:
      'Your books should never keep you up at night—or leave you wondering who touched your ledger.',
    leadershipParagraphs: [
      'I founded TyconLedger after sixteen years inside US corporate accounting and QuickBooks advisory—seeing too many strong businesses trapped between overpriced hourly firms and impersonal bookkeeping factories that drop the ball the moment a company uses QuickBooks Desktop or multi-channel payouts.',
      'Every client at TyconLedger works with a named QuickBooks specialist paired with a senior reviewer. Our distributed remote team handles daily reconciliations across time zones so updated books are ready in the morning, while every monthly close passes a strict two-tier accuracy audit before it reaches your desk.',
      'Behind by six months or inheriting a messy Desktop file? There is zero judgment here. Our job is to bring calm, verifiable order to your numbers so you can run your business with clear eyes.',
    ],
    principalName: 'Elena Vance',
    principalRole: 'Managing Principal · QuickBooks Online & Desktop Advanced Specialist',
    principalAlt: 'Elena Vance, Managing Principal at TyconLedger, standing by tall sunlit office windows',
    principalCta: 'Meet on a 20-Min Call',
  },
  faq: {
    kicker: 'Common questions',
    heading: 'Straight answers before we ever ask for file access.',
    intro:
      'Have a specific QuickBooks Desktop Enterprise or multi-entity question? Bring it to a quick 20-minute discovery call.',
    items: [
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
    ],
  },
  finalCta: {
    kicker: 'Free 20-minute QuickBooks diagnostic',
    heading: 'Ready for clean books you do not have to second-guess?',
    body: 'Walk us through your QuickBooks Online or Desktop setup, get a fixed written USD quote within 24 hours, and decide on your own timeline.',
    button: 'Book Free 20-Min Call',
    emailPrompt: 'Or email hello@tyconledger.com directly',
  },
  footer: {
    summary:
      'Remote QuickBooks Online and QuickBooks Desktop bookkeeping, historical catch-ups, and clean migrations for US small businesses, e-commerce sellers, and international LLC founders.',
    navTitle: 'Navigation',
    practicesTitle: 'Core Practices',
    practices: [
      'Monthly QuickBooks Bookkeeping',
      'Historical Catch-Up & Cleanup',
      'Desktop-to-Online Migration',
      'Shopify & Amazon Reconciliation',
      'Form 5472 & CPA Handoff Books',
    ],
    contactTitle: 'Contact',
    hours: 'Mon–Fri · 8 AM–6 PM EST',
    remoteTag: '100% Remote · US & Global',
    copyright: 'TyconLedger LLC. All rights reserved.',
    legalNotice:
      'TyconLedger is an independent remote bookkeeping and accounting operations firm—not a CPA firm providing audit, review, or attest services. QuickBooks, QuickBooks Online, and QuickBooks Desktop are registered trademarks of Intuit Inc., used solely to describe platform compatibility.',
  },
  booking: {
    titleForm: 'Book Your Free 20-Minute Call',
    titleSubmitted: 'Discovery Call Requested',
    subtitleForm: 'No sales script · Fixed USD quote within 24 hours',
    subtitleSubmitted: 'A calendar invite and pre-call checklist will be emailed within one business day.',
    closeAria: 'Close booking dialog',
    attachedScopeLabel: 'Attached Scope',
    selectWindowLabel: 'Select Preferred Call Window',
    fieldName: 'Full Name',
    placeholderName: 'Alex Morgan',
    fieldEmail: 'Work Email',
    placeholderEmail: 'alex@northstarco.com',
    fieldCompany: 'Business / LLC Name',
    placeholderCompany: 'Northstar Logistics LLC',
    fieldPlatform: 'Current QuickBooks Platform',
    platformOptions: {
      'QuickBooks Online': 'QuickBooks Online',
      'QuickBooks Desktop': 'QuickBooks Desktop (Pro / Premier / Enterprise)',
      'Desktop to Online Migration': 'Migrating Desktop → Online',
    },
    fieldNotes: 'Brief Context',
    optionalTag: '(optional)',
    placeholderNotes:
      'Share if you are catching up prior months, running Shopify/Amazon payouts, or hosting QuickBooks Desktop on Rightworks/Qbox.',
    confidentialNote: 'Confidential inquiry · NDA provided upon request.',
    submitCta: 'Confirm Discovery Call',
    errName: 'Please enter your full name.',
    errEmail: 'Please enter a valid work email address.',
    errCompany: 'Please enter your business or LLC name.',
    reservedPrefix: 'We reserved your preferred window:',
    atWord: 'at',
    confirmBodyPreEmail: 'Our onboarding lead will send a Zoom link to',
    confirmBodyMid: 'and prepare a custom QuickBooks checklist for',
    confirmBodyPost: '',
    summaryContact: 'Contact',
    summaryPlatform: 'Platform',
    summaryMonthly: 'Estimated Monthly Rate',
    summaryOneTime: 'One-Time Project Estimate',
    copySummary: 'Copy Call Summary',
    copiedSummary: 'Summary Copied',
    doneCta: 'Done',
  },
};
