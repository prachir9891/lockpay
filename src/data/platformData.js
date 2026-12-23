export const SITE_INFO = {
  brand: 'LockPay',
  product: 'Lock Your Device • Secure Your EMI',
  tagline: 'Lock Your Device • Secure Your EMI — Built for India',
  hq: {
    city: 'Bengaluru, Karnataka',
    addressLine1: '#417, Dinnur Main Road',
    addressLine2: 'Whitefield, Bengaluru, Karnataka 560067',
    phone: '+91 97396 94929',
    secondaryPhone: '+91 63612 78256',
    whatsapp: '+91 63612 78256',
    email: 'kvslocker81@gmail.com',
    supportEmail: 'kvslocker81@gmail.com',
    hours: 'Mon – Sat · 9:30 AM – 7:30 PM IST',
  },
};

export const HERO_METRICS = [
  { label: 'Active Financed Devices', value: 480000, suffix: '+', detail: 'Protected across 24 states' },
  { label: 'Faster EMI Recovery', value: 94, suffix: '%', detail: 'On-time payment compliance' },
  { label: 'Device Activation Time', value: 45, suffix: 's', detail: 'Zero-touch QR / IMEI bind' },
  { label: 'Retail & NBFC Partners', value: 6200, suffix: '+', detail: 'Stores & lending desks live' },
];

export const AUDIENCES = [
  {
    id: 'distributors',
    badge: 'Network Scale',
    title: 'Distributors',
    subtitle: 'Manage thousands of retail keys effortlessly',
    description:
      'Purchase, allocate, and audit LockPay keys in bulk across regional sub-distributors and retail counters in seconds—with live territory recovery metrics.',
    highlights: [
      'Instant bulk key wallet & sub-distributor transfers',
      'Territory-wide active vs. overdue device heatmaps',
      'Automated margin & retailer settlement tracking',
    ],
    ctaLabel: 'Explore Distributor Services',
    ctaPath: '/services?tab=distributors',
    accent: 'from-blue-500 to-indigo-500',
  },
  {
    id: 'retailers',
    badge: 'Storefront Growth',
    title: 'Mobile Retailers',
    subtitle: 'Sell more EMI phones with zero default anxiety',
    description:
      'Activate EMI protection right at checkout in under a minute. Let automated screen alerts and policy locks handle overdue follow-ups so your team focuses on sales.',
    highlights: [
      'Under-60-second QR & IMEI binding at billing',
      'Eliminates awkward phone calls & manual chasing',
      'Instant auto-unlock the second UPI/EMI clears',
    ],
    ctaLabel: 'Explore Retailer Services',
    ctaPath: '/services?tab=retailers',
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'lenders',
    badge: 'Risk & Compliance',
    title: 'Lenders & NBFC Partners',
    subtitle: 'Predictable portfolio health at scale',
    description:
      'Enforce deterministic Android Enterprise policy controls across financed smartphone portfolios, slashing NPAs and manual field-collection costs.',
    highlights: [
      'API-ready webhooks for LOS / LMS EMI schedules',
      'Tamper-resistant device-owner policy enforcement',
      'Audit-ready compliance & recovery telemetry',
    ],
    ctaLabel: 'Partner With Us',
    ctaPath: '/contact',
    accent: 'from-violet-500 to-purple-500',
  },
  {
    id: 'customers',
    badge: 'Transparent & Fair',
    title: 'End Customers',
    subtitle: 'Clear reminders & instant access on payment',
    description:
      'Buy the smartphone you need on easy EMIs with transparent due-date reminders, guaranteed emergency call access, and zero-delay unlocking once paid.',
    highlights: [
      'Advance 3-day & due-date on-screen reminders',
      'Emergency dialer & payment UPI always accessible',
      'Automatic unlock within seconds of EMI settlement',
    ],
    ctaLabel: 'Read Customer FAQs',
    ctaPath: '/services?tab=faq',
    accent: 'from-amber-500 to-orange-500',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Bulk Key Allocation',
    summary: 'Distributors allocate EMI locking keys to retail stores in seconds from a unified cloud wallet.',
    metric: '1,000+ keys / click',
    detail: 'Role-based distributor & sub-dealer portals keep inventory traceable by GST, store code, and territory.',
  },
  {
    step: '02',
    title: 'Fast Device Activation',
    summary: 'Retailers enroll a financed Android smartphone at checkout in under 60 seconds via QR or IMEI.',
    metric: '< 45 sec setup',
    detail: 'Zero-touch Android Enterprise provisioning binds the EMI schedule directly to device policy.',
  },
  {
    step: '03',
    title: 'Smart Payment Alerts',
    summary: 'Automated non-intrusive on-screen reminders notify buyers before and on the EMI due date.',
    metric: '3-stage nudges',
    detail: 'Includes built-in UPI pay link & store support info so genuine buyers never miss a date by mistake.',
  },
  {
    step: '04',
    title: 'Automated Lock & Instant Unlock',
    summary: 'Overdue devices enter controlled lock mode automatically—and unlock instantly once payment clears.',
    metric: '< 3 sec unlock',
    detail: 'Restricts non-essential apps while preserving emergency calls (112) and the instant EMI payment screen.',
  },
  {
    step: '05',
    title: 'Real-Time Tracking & Reports',
    summary: 'Live territory dashboards expose active locks, recovery velocity, and store-by-store performance.',
    metric: '24/7 telemetry',
    detail: 'Export GST-ready key logs, overdue ageing buckets, and NBFC compliance reports in one click.',
  },
];

export const LEADERSHIP_TEAM = [
  {
    id: 'gururaj-kuppa',
    name: 'Gururaj Kuppa',
    role: 'Chief Executive Officer (CEO)',
    department: 'Executive Leadership',
    location: 'Bengaluru HQ',
    image: '/images/team/gururaj-kuppa.jpg',
    gradient: 'from-blue-600 to-indigo-600',
    quote:
      'Our Chief Executive Officer provides strategic leadership and drives the company’s vision, growth, and long-term success.',
    bio: 'Provides strategic leadership across LockPay, steering the company’s long-term vision, national expansion, and trusted EMI device-protection ecosystem for distributors, retailers, and lending partners.',
    specialties: ['Strategic Leadership', 'Company Vision', 'Ecosystem Growth'],
  },
  {
    id: 'prasanna-kumar-kg',
    name: 'Prasanna Kumar KG',
    role: 'Chief Operating Officer (COO)',
    department: 'Executive Leadership',
    location: 'Bengaluru HQ',
    image: '/images/team/prasanna-kumar.jpg',
    gradient: 'from-indigo-500 to-violet-600',
    quote:
      'Oversees day-to-day operations to ensure efficiency, compliance, and seamless execution of business strategies while driving operational excellence.',
    bio: 'Leads daily platform and field operations to keep key distribution, compliance workflows, and partner onboarding running smoothly across regions.',
    specialties: ['Operational Excellence', 'Process Compliance', 'Strategy Execution'],
  },
  {
    id: 'gayathri-k',
    name: 'Gayathri K',
    role: 'HR Head and Accounts Manager',
    department: 'People & Finance',
    location: 'Bengaluru HQ',
    image: '/images/team/gayathri-k.jpg',
    gradient: 'from-emerald-500 to-teal-600',
    quote:
      'Manages talent, employee engagement, and ensures a positive and compliant workplace culture while handling client relationships and smooth accounts.',
    bio: 'Oversees human resources, team culture, and financial accounting—ensuring compliant internal governance alongside seamless client billing and partner settlements.',
    specialties: ['Talent & Culture', 'Accounts Management', 'Client Relations'],
  },
  {
    id: 'anudeep-kuppa',
    name: 'Anudeep Kuppa',
    role: 'Social Media Manager',
    department: 'Brand & Digital',
    location: 'Bengaluru HQ',
    image: '/images/team/anudeep-kuppa.jpg',
    gradient: 'from-sky-500 to-blue-600',
    quote:
      'Builds brand visibility and ensures consistent digital communication across platforms—strategically planning, creating, and managing content to strengthen audience engagement.',
    bio: 'Drives LockPay’s digital presence, partner education campaigns, and consistent multi-platform communication across India’s mobile retail community.',
    specialties: ['Brand Visibility', 'Content Strategy', 'Digital Communication'],
  },
  {
    id: 'kavya',
    name: 'Kavya',
    role: 'Senior Retail Relationship Officer',
    department: 'Retail Relationships',
    location: 'Bengaluru HQ',
    image: '/images/team/kavya.jpg',
    gradient: 'from-violet-500 to-purple-600',
    quote:
      'Builds and nurtures strong relationships with retail partners to drive sales growth and long-term collaboration, ensuring exceptional support and prompt resolution.',
    bio: 'Leads senior retail partner engagements—mentoring store accounts, resolving escalations rapidly, and helping mobile dealers maximize LockPay adoption.',
    specialties: ['Retail Partnerships', 'Escalation Support', 'Sales Collaboration'],
  },
  {
    id: 'jyothi',
    name: 'Jyothi',
    role: 'Retail Relationship Executive',
    department: 'Retail Relationships',
    location: 'Bengaluru HQ',
    image: '/images/team/jyothi.jpg',
    gradient: 'from-pink-500 to-rose-600',
    quote:
      'Manages and strengthens relationships with retailers to support sales growth and smooth business operations, acting as the key partner liaison.',
    bio: 'Serves as a dedicated point of contact for retail counters—supporting day-to-day onboarding, key activation guidance, and smooth EMI operations.',
    specialties: ['Retailer Onboarding', 'Account Support', 'Partner Growth'],
  },
  {
    id: 'vijayalaxmi-kuchanur',
    name: 'Vijayalaxmi Kuchanur',
    role: 'Retail Relationship Executive',
    department: 'Retail Relationships',
    location: 'Bengaluru HQ',
    image: '/images/team/vijayalaxmi-kuchanur.jpg',
    gradient: 'from-amber-500 to-orange-600',
    quote:
      'Manages and strengthens relationships with retailers to support sales growth and smooth business operations, acting as a key bridge for store success.',
    bio: 'Partners closely with mobile retail outlets to streamline LockPay setups, answer counter queries, and sustain reliable monthly sales growth.',
    specialties: ['Store Relationship Mgmt', 'Sales Enablement', 'Operational Support'],
  },
  {
    id: 'subitha',
    name: 'Subitha',
    role: 'Retail Relationship Executive',
    department: 'Retail Relationships',
    location: 'Bengaluru HQ',
    image: '/images/team/subitha.jpg',
    gradient: 'from-teal-500 to-cyan-600',
    quote:
      'Manages and strengthens relationships with retailers to support sales growth and smooth business operations as a trusted key executive.',
    bio: 'Supports retail dealers across daily LockPay operations—helping stores stay connected, confident, and protected on every financed smartphone sale.',
    specialties: ['Dealer Coordination', 'Active Store Care', 'EMI Workflow Help'],
  },
];

export const FAQ_ITEMS = [
  {
    category: 'Distributors',
    question: 'How quickly can I allocate LockPay keys to my retail stores?',
    answer:
      'Immediately. From the LockPay Distributor Console, you can transfer single or bulk key bundles (10 to 10,000+) to any onboarded retailer or sub-distributor by mobile number or store ID. Keys reflect in their billing app within seconds.',
  },
  {
    category: 'Distributors',
    question: 'Do unused locking keys expire, and can I recall unconsumed keys?',
    answer:
      'Allocated but unused keys remain active in your network wallet with no hidden expiry penalties. Master distributors can also audit and re-allocate unactivated keys across territories if a retailer closes or pauses operations.',
  },
  {
    category: 'Mobile Retailers',
    question: 'How long does it take to activate LockPay on a new smartphone at checkout?',
    answer:
      'Under 45–60 seconds. During initial Android setup (or via QR enrollment), your store executive scans the provisioning QR, verifies the IMEI and EMI plan, and hands the phone over to the customer fully configured.',
  },
  {
    category: 'Mobile Retailers',
    question: 'What happens if a customer resets the phone or flashes firmware?',
    answer:
      'LockPay uses policy-level Android Enterprise Device Owner controls combined with Factory Reset Protection (FRP) bindings. Unauthorized factory resets are blocked, and re-enrolling the IMEI restores the active EMI lock policy automatically.',
  },
  {
    category: 'Lenders & NBFCs',
    question: 'Can LockPay integrate directly with our existing LOS/LMS system?',
    answer:
      'Yes. LockPay provides REST APIs and real-time webhooks so your Loan Management System can automatically trigger due-date reminders, grace periods, lock commands, and instant unlock events upon payment reconciliation.',
  },
  {
    category: 'Lenders & NBFCs',
    question: 'Is personal customer data accessed or stored by the EMI locker?',
    answer:
      'No. LockPay operates strictly on policy-level device management telemetry (IMEI, enrollment status, lock state, and payment schedule triggers). It never reads personal photos, chats, contacts, or banking passwords.',
  },
  {
    category: 'End Customers',
    question: 'Will my phone get locked without warning if I forget my EMI date?',
    answer:
      'Never. You receive clear on-screen reminders 3 days before, 1 day before, and on the due date itself—along with a convenient UPI payment option right on the reminder banner.',
  },
  {
    category: 'End Customers',
    question: 'How fast does my phone unlock after I pay an overdue EMI, and can I make emergency calls if locked?',
    answer:
      'Once your payment is confirmed, the device unlocks automatically within seconds over Wi-Fi or mobile data (or via an offline unlock PIN provided by your store). Even while locked, emergency calls (112) and the EMI payment interface remain 100% accessible.',
  },
];

export const BLOG_POSTS = [
  {
    slug: 'zero-touch-checkout-guide',
    category: 'Retail Playbook',
    readTime: '4 min read',
    date: 'Dec 12, 2026',
    image: '/images/blog-checkout.svg',
    title: 'How Sub-60-Second Activation Doubles EMI Conversions at Mobile Counters',
    excerpt:
      'Long checkout waits kill impulse smartphone upgrades. Learn how QR-based zero-touch enrollment lets retailers secure financed Android devices before the customer leaves the billing desk.',
    author: 'Kavya · Senior Retail Relationship Officer',
    takeaways: [
      'Zero-touch QR enrollment takes under 45 seconds during first boot',
      'Customers review transparent EMI terms directly on-screen',
      'Store teams increase EMI throughput by up to 2.1x per salesperson',
    ],
    content: [
      'Across Indian tier-2 and tier-3 retail counters, customers walk in ready to upgrade on zero-down-payment or low-cost EMI plans—but friction during KYC and device setup often creates queues and drop-offs.',
      'With LockPay, store executives scan a single onboarding QR during the phone’s first boot. The IMEI, customer mobile number, and EMI calendar bind automatically in under 45 seconds.',
      'Retailers who adopt rapid checkout activation report up to 2.1x higher EMI approval throughput per salesperson and nearly zero post-sale awkwardness when reminders are handled automatically by the platform.',
    ],
  },
  {
    slug: 'android-enterprise-vs-legacy-apps',
    category: 'Security & Tech',
    readTime: '5 min read',
    date: 'Nov 28, 2026',
    image: '/images/blog-security.svg',
    title: 'Why Policy-Level Android Controls Beat Legacy APK Lockers Every Time',
    excerpt:
      'Ordinary background apps can be force-stopped or uninstalled in seconds. Here is why Device Owner architecture is essential for true EMI portfolio protection.',
    author: 'Prasanna Kumar KG · COO',
    takeaways: [
      'Operates at the Android Enterprise Device Owner policy layer',
      'Resists safe-mode uninstalls and unauthorized factory resets',
      'Zero access to personal user photos, contacts, or chats',
    ],
    content: [
      'Early EMI locking tools relied on accessibility workarounds or standard user-level APKs—meaning tech-savvy defaulters could uninstall them or bypass restrictions via safe mode.',
      'LockPay builds directly on sanctioned Android Enterprise Device Owner policies. Controls sit at the OS policy layer: preventing unauthorized factory resets, disabling developer debugging bypasses, and ensuring lock screens persist across reboots.',
      'Just as importantly, policy-level architecture respects customer privacy—separating payment enforcement from personal files, photos, and messages.',
    ],
  },
  {
    slug: 'distributor-key-economics',
    category: 'Distribution Scale',
    readTime: '4 min read',
    date: 'Nov 14, 2026',
    image: '/images/blog-distribution.svg',
    title: 'Scaling a 500-Store Territory Without Manual Key Spreadsheets',
    excerpt:
      'Managing EMI key inventory over WhatsApp and Excel leaks revenue. Discover how real-time key wallets and territory heatmaps give distributors total visibility.',
    author: 'Gururaj Kuppa · CEO',
    takeaways: [
      'Transfer 1,000+ keys across sub-dealers in a single click',
      'Reclaim unused keys from inactive counters instantly',
      'Monitor 1–7, 8–30, and 30+ day overdue buckets live',
    ],
    content: [
      'Distributors supplying dozens or hundreds of mobile retail stores frequently lose track of which outlets actually activated the keys they were billed for—and which regions are seeing spikes in overdue devices.',
      'The LockPay Distributor Console centralizes bulk key purchases, instant sub-dealer transfers, and live ageing buckets (1–7 days, 8–30 days, 30+ days) into one cockpit.',
      'By spotting slow-paying counters early, distributors protect credit lines and reward high-compliance retailers with priority stock.',
    ],
  },
  {
    slug: 'fair-emi-recovery-rbi',
    category: 'Lender & Customer Trust',
    readTime: '6 min read',
    date: 'Oct 30, 2026',
    image: '/images/blog-trust.svg',
    title: 'Transparent EMI Locking: Protecting Both NBFC Portfolios and Buyer Dignity',
    excerpt:
      'Smart payment alerts and guaranteed emergency dialer access turn device locking into a transparent, customer-friendly financial safeguard.',
    author: 'Gayathri K · HR & Accounts',
    takeaways: [
      '3-stage advance reminders prevent accidental missed EMIs',
      'Emergency dialer (112) and UPI payment screen stay open 24/7',
      'Automatic unlock completes in under 3 seconds post-payment',
    ],
    content: [
      'Device-backed financing unlocks smartphone access for millions of first-time credit buyers in India—provided the rules are communicated clearly before purchase.',
      'LockPay enforces explicit digital consent at activation, sends polite 3-stage advance payment alerts, keeps emergency calling (112) open at all times, and restores full device access the moment an overdue EMI clears.',
      'The result is a win-win: NBFCs experience dramatically lower early-bucket defaults, while honest customers never face harsh collection calls.',
    ],
  },
];
