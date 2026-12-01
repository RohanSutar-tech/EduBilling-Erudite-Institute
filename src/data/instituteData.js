// Centralized configuration & structured content for EduBilling Erudite Institute.
// Update CONTACT_CONFIG below with your official phone number, WhatsApp number, and email before publishing.

export const INSTITUTE_INFO = {
  name: 'EduBilling Erudite Institute',
  tagline: 'Learn • Train • Get Placed',
  coreMessage:
    "You Don't Need Healthcare Experience. You Just Need Graduation, Basic English Communication and a Willingness to Learn.",
  finalMessage: 'Your Graduation Is Your First Step. Your Career Starts Here.',
  logoPath: './images/edubilling-logo.png',
};

export const CONTACT_CONFIG = {
  // Replace with official institute contact details before going live
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  email: 'admissions@edubillingerudite.in',
  officeHours: 'Mon – Sat | 9:30 AM – 6:30 PM IST',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Eligibility', href: '#eligibility' },
  { label: 'Training', href: '#training' },
  { label: 'Job Roles', href: '#job-roles' },
  { label: 'Hiring Companies', href: '#companies' },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_HIGHLIGHTS = [
  { label: 'All Graduates Eligible', iconName: 'GraduationCap' },
  { label: 'No Prior Healthcare Experience Required', iconName: 'BadgeCheck' },
  { label: '7 Days of Training', iconName: 'CalendarCheck' },
  { label: 'Placement Assistance', iconName: 'Briefcase' },
];

export const ELIGIBLE_DEGREES = [
  { title: 'B.Tech / BE', subtitle: 'All Engineering Branches' },
  { title: 'BCA / MCA', subtitle: 'Computer Applications' },
  { title: 'B.Sc / M.Sc', subtitle: 'All Specializations' },
  { title: 'BBA / MBA', subtitle: 'Business Administration' },
  { title: 'B.Com / M.Com', subtitle: 'Commerce & Accounting' },
  { title: 'BA / MA', subtitle: 'Arts & Humanities' },
  { title: 'Nursing Graduates', subtitle: 'B.Sc / GNM Nursing' },
  { title: 'Pharmacy Graduates', subtitle: 'B.Pharm / M.Pharm' },
  { title: 'Medical & Paramedical', subtitle: 'Life & Allied Health Sciences' },
  { title: 'Finance & Commerce', subtitle: 'Accounting & Financial Studies' },
  { title: 'Other Graduate Degrees', subtitle: 'Any Recognized University Degree' },
];

export const BASIC_REQUIREMENTS = [
  'Graduation in any stream.',
  'Basic English understanding and communication.',
  'Willingness to learn and work in a professional environment.',
  'Basic computer knowledge.',
  'Freshers and experienced candidates can apply.',
];

export const TRAINING_DAYS = [
  {
    day: 1,
    title: 'Introduction to US Healthcare',
    focus: 'Industry Foundations',
    iconName: 'Globe',
    topics: [
      'US Healthcare industry overview.',
      'Medical Billing and Revenue Cycle Management (RCM).',
      'Understanding US healthcare terminology.',
    ],
  },
  {
    day: 2,
    title: 'Communication Skills',
    focus: 'Workplace Fluency',
    iconName: 'MessageSquare',
    topics: [
      'Basic professional English.',
      'How to communicate confidently.',
      'Professional conversation practice.',
      'Workplace communication.',
    ],
  },
  {
    day: 3,
    title: 'Interview Preparation',
    focus: 'HR & Process Readiness',
    iconName: 'UserCheck',
    topics: [
      'How to introduce yourself.',
      'How to answer HR interview questions.',
      'Technical and process-related interview preparation.',
      'Mock interview sessions.',
    ],
  },
  {
    day: 4,
    title: 'Corporate Culture & Behaviour',
    focus: 'Professional Etiquette',
    iconName: 'Building2',
    topics: [
      'How corporate companies work.',
      'Professional email and communication etiquette.',
      'Teamwork and reporting.',
      'Attendance, discipline and workplace behaviour.',
    ],
  },
  {
    day: 5,
    title: 'US Healthcare Process Training',
    focus: 'Core RCM Workflows',
    iconName: 'Workflow',
    topics: [
      'Medical Coding',
      'EVBV (Eligibility and Benefits Verification)',
      'Prior Authorization',
      'Accounts Receivable (AR)',
      'Medical Billing',
    ],
  },
  {
    day: 6,
    title: 'Practical Software Training',
    focus: 'Hands-On Simulations',
    iconName: 'MonitorCheck',
    topics: [
      'Understanding healthcare software.',
      'Practical process demonstrations.',
      'Sample case handling.',
      'Real-world workflow understanding.',
    ],
  },
  {
    day: 7,
    title: 'Final Assessment & Placement Preparation',
    focus: 'Placement Launch',
    iconName: 'Award',
    topics: [
      'Final mock interviews.',
      'Communication assessment.',
      'Resume preparation.',
      'Interview scheduling and placement coordination.',
    ],
  },
];

export const JOB_ROLES = [
  {
    title: 'Medical Coding',
    tag: 'Mid-Cycle RCM',
    iconName: 'FileCode2',
    description:
      'Translate clinical documentation and medical procedures into standardized ICD-10, CPT, and HCPCS codes.',
  },
  {
    title: 'Eligibility and Benefits Verification (EVBV)',
    tag: 'Front-End RCM',
    iconName: 'ShieldCheck',
    description:
      'Verify patient insurance coverage, deductibles, co-pays, and policy benefits prior to medical appointments.',
  },
  {
    title: 'Prior Authorization',
    tag: 'Pre-Service',
    iconName: 'ClipboardCheck',
    description:
      'Coordinate with US insurance payers to obtain pre-approvals for specialized treatments, scans, and procedures.',
  },
  {
    title: 'Accounts Receivable (AR)',
    tag: 'Follow-Up & Recovery',
    iconName: 'TrendingUp',
    description:
      'Track pending or denied insurance claims, investigate underpayments, and follow up for timely reimbursements.',
  },
  {
    title: 'Medical Billing',
    tag: 'Claims Lifecycle',
    iconName: 'Receipt',
    description:
      'Prepare, review, and submit clean electronic healthcare claims to US commercial and government payers.',
  },
  {
    title: 'Payment Posting',
    tag: 'Financial Reconciliation',
    iconName: 'CreditCard',
    description:
      'Accurately post ERA/EOB payments, insurance adjustments, and patient balances into billing software.',
  },
  {
    title: 'Claims Processing',
    tag: 'Adjudication Support',
    iconName: 'FileSearch',
    description:
      'Audit claim accuracy, resolve demographic or coding edits, and support end-to-end payer adjudication workflows.',
  },
  {
    title: 'Healthcare Customer Support',
    tag: 'Patient & Provider Desk',
    iconName: 'Headphones',
    description:
      'Assist patients and US healthcare providers with billing inquiries, benefit clarifications, and appointment coordination.',
  },
];

export const REFERENCE_COMPANIES = [
  {
    name: 'Ascent',
    legalHint: 'Ascent Business Solutions / Healthcare RCM',
    logo: './images/companies/ascent.png',
    domain: 'ascenthealthcare.com',
    url: 'https://ascenthealthcare.com',
    location: 'Hyderabad & Pan-India',
    focus: 'Tech-Enabled RCM & Medical Billing',
  },
  {
    name: 'IKS Health',
    legalHint: 'Inventurus Knowledge Solutions',
    logo: './images/companies/iks.png',
    domain: 'ikshealth.com',
    url: 'https://www.ikshealth.com',
    location: 'Mumbai, Hyderabad & Major Hubs',
    focus: 'Clinical Support & End-to-End RCM',
  },
  {
    name: 'Omega Healthcare',
    legalHint: 'Omega Healthcare Management Services',
    logo: './images/companies/omega.png',
    domain: 'omegahms.com',
    url: 'https://www.omegahms.com',
    location: 'Bangalore, Hyderabad, Chennai & Pune',
    focus: 'Medical Coding, AR & Healthcare BPO',
  },
  {
    name: 'Medico',
    legalHint: 'Medico Healthcare Services',
    logo: './images/companies/medico.png',
    domain: 'medicoinc.com',
    url: 'https://medicoinc.com',
    location: 'Hyderabad (HITEC City)',
    focus: 'Medical Billing, Coding & Practice Analytics',
  },
  {
    name: 'Vision 2K',
    legalHint: 'Vision 2K India LLP / MDcare',
    logo: './images/companies/vision2k.png',
    domain: 'vision2k.com',
    url: 'https://vision2k.com',
    location: 'Hyderabad',
    focus: 'Medical Coding, Billing & EMR Support',
  },
];

export const HYDERABAD_RCM_COMPANIES = [
  {
    name: 'Elico Healthcare Services',
    domain: 'elicohcs.com',
    url: 'https://www.elicohcs.com',
    location: 'Hyderabad',
    focus: 'RCM, Medical Coding & AR Management',
  },
  {
    name: 'NewportMed India',
    domain: 'newportmed.com',
    url: 'https://www.newportmed.com',
    location: 'Hyderabad',
    focus: 'Specialty RCM & Practice Management',
  },
  {
    name: 'Solutions3X',
    domain: 'solutions3x.net',
    url: 'https://solutions3x.net',
    location: 'Hyderabad',
    focus: 'Full-Stack RCM & Medical Coding',
  },
  {
    name: 'VCarve RCM',
    domain: 'vcarve.com',
    url: 'https://vcarve.com',
    location: 'Hyderabad',
    focus: 'Medical Billing, Coding & Credentialing',
  },
  {
    name: 'SRH Managers',
    domain: 'srhmanagers.com',
    url: 'https://srhmanagers.com',
    location: 'Hyderabad',
    focus: 'Healthcare Admin & Practice Support',
  },
  {
    name: 'Anion Healthcare Services',
    domain: 'anion.com',
    url: 'https://www.anion.com',
    location: 'Hyderabad',
    focus: 'HIPAA-Compliant Billing & Coding BPO',
  },
];

export const PLACEMENT_LOCATIONS = [
  {
    city: 'Pune',
    state: 'Maharashtra',
    image: './images/cities/pune.jpg',
    hubNote: 'Hinjewadi, Magarpatta & Kharadi Healthcare IT Hubs',
  },
  {
    city: 'Mumbai',
    state: 'Maharashtra',
    image: './images/cities/mumbai.jpg',
    hubNote: 'BKC, Airoli, Thane & Navi Mumbai Corporate Centers',
  },
  {
    city: 'Nagpur',
    state: 'Maharashtra',
    image: './images/cities/nagpur.jpg',
    hubNote: 'MIHAN & Emerging Central India RCM Operations',
  },
  {
    city: 'Bangalore',
    state: 'Karnataka',
    image: './images/cities/bangalore.jpg',
    hubNote: 'Global Healthcare Delivery & Coding Campuses',
  },
  {
    city: 'Hyderabad',
    state: 'Telangana',
    image: './images/cities/hyderabad.jpg',
    hubNote: 'HITEC City, Uppal & Financial District RCM Ecosystem',
  },
  {
    city: 'Visakhapatnam (Vizag)',
    state: 'Andhra Pradesh',
    image: './images/cities/vizag.jpg',
    hubNote: 'Rushikonda IT Hill & Coastal Healthcare BPO Parks',
  },
];

export const PLACEMENT_PROCESS_STEPS = [
  {
    title: '7 Days of Structured Training',
    description: 'Intensive classroom/guided modules covering US Healthcare, communication, and corporate etiquette.',
  },
  {
    title: 'Interview Preparation & Mock Interviews',
    description: 'Repeated HR and process-specific mock rounds until you speak clearly and confidently.',
  },
  {
    title: 'Placement Coordination After Training',
    description: 'Resume readiness and coordinated interview scheduling with active US Healthcare hiring drives.',
  },
  {
    title: 'Payment Only After Selection',
    description: 'Candidate payment applies strictly after job selection, in line with institute terms.',
  },
  {
    title: 'No Fee Before Selection',
    description: 'Zero training fee and zero registration fee collected prior to selection.',
  },
];
