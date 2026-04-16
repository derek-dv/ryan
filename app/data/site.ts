export type PracticeArea = {
  slug: string;
  name: string;
  shortDescription: string;
  heroDescription: string;
  overview: string;
  supportItems: string[];
  whyItMatters: string;
  process: string[];
  faqs: { question: string; answer: string }[];
};

export type Testimonial = {
  name: string;
  title: string;
  quote: string;
  outcome: string;
};

export const siteData = {
  firmName: "Ryan J. Schwartz Law",
  niche: "General Practice",
  audience: "Clients seeking experienced legal representation across Wyoming",
  goal: "Schedule consultations and build trust with serious, responsive counsel",
  location: "Casper, Wyoming, United States",
  tone: "Trustworthy, authoritative, premium, reassuring, and clear",
  phone: "+1 307-265-0700",
  phoneDisplay: "(307) 265-0700",
  email: "consultations@ryanschwartzlaw.com",
  address: "159 N Wolcott St #400, Casper, WY 82601, United States",
  yearsInPractice: "20+ Years",
  consultationCta: "Schedule a Consultation",
  languages: ["English"],
  trustPoints: [
    "Local Casper counsel",
    "Personalized legal strategy",
    "Direct attorney communication",
    "Responsive case guidance",
  ],
  credentials: [
    "Shareholder-level legal experience",
    "University of Wyoming College of Law",
    "Counsel for individuals, families, and business owners",
    "Strategic representation with a practical, trial-ready mindset",
  ],
  stats: [
    { value: "20+", label: "Years advising Wyoming clients" },
    { value: "5.0", label: "Google review profile" },
    { value: "Direct", label: "Attorney access from first consultation" },
    { value: "Casper", label: "Local office serving central Wyoming" },
  ],
  services: [
    "Civil Litigation",
    "Business Counsel",
    "Employment Law",
    "Estate Planning",
    "Real Estate Matters",
    "Appeals & Complex Motions",
  ],
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "civil-litigation",
    name: "Civil Litigation",
    shortDescription:
      "Strategic representation for disputes involving contracts, property, partnerships, and business conflicts.",
    heroDescription:
      "When a dispute threatens your finances, operations, or reputation, clear litigation strategy matters from day one.",
    overview:
      "Ryan J. Schwartz Law represents clients in contested matters where preparation, negotiation, and courtroom readiness all carry weight. Each case begins with a close review of the facts, available leverage, and the practical outcome the client actually needs.",
    supportItems: [
      "Contract and commercial disputes",
      "Partnership and ownership disagreements",
      "Property and land-use conflicts",
      "Pre-suit strategy and demand negotiations",
    ],
    whyItMatters:
      "Civil disputes rarely improve through delay. Early analysis can preserve evidence, improve leverage, and help avoid expensive procedural mistakes.",
    process: [
      "Initial strategy consultation to understand the dispute and current timeline.",
      "Document review, legal analysis, and a clear recommendation on options.",
      "Negotiation, motion practice, or litigation planning tailored to the case.",
      "Consistent communication as the matter moves toward resolution or trial.",
    ],
    faqs: [
      {
        question: "Do I need a lawyer before a lawsuit is filed?",
        answer:
          "Often, yes. Early advice can help preserve claims, reduce risk, and position you better if litigation becomes necessary.",
      },
      {
        question: "Will every dispute go to trial?",
        answer:
          "No. Many matters resolve through negotiation or motion practice, but a credible trial posture can materially improve settlement discussions.",
      },
    ],
  },
  {
    slug: "business-counsel",
    name: "Business Counsel",
    shortDescription:
      "Practical legal guidance for companies that need contracts, risk management, and ongoing strategic support.",
    heroDescription:
      "Business owners need counsel that protects momentum, not just paperwork that checks a box.",
    overview:
      "The firm advises Wyoming businesses on day-to-day legal questions and higher-stakes issues that affect growth, operations, and ownership. The focus is direct advice, workable documentation, and risk-aware decision support.",
    supportItems: [
      "Contract drafting and review",
      "Ownership and governance questions",
      "Vendor, customer, and service agreements",
      "Business disputes and operational risk issues",
    ],
    whyItMatters:
      "Reliable legal counsel helps business owners make decisions with confidence, avoid preventable disputes, and respond quickly when conflicts arise.",
    process: [
      "Review the business issue, document set, or agreement in question.",
      "Identify practical risk areas and the leverage points that matter most.",
      "Recommend edits, strategy, or next steps aligned with business goals.",
      "Remain available as outside counsel for ongoing support when needed.",
    ],
    faqs: [
      {
        question: "Can the firm help with ongoing legal support?",
        answer:
          "Yes. Many businesses benefit from an ongoing relationship for contract review, issue spotting, and strategic guidance as matters develop.",
      },
      {
        question: "Is this only for large companies?",
        answer:
          "No. Small businesses, family-owned companies, and established local operators often need exactly this kind of steady legal support.",
      },
    ],
  },
  {
    slug: "employment-law",
    name: "Employment Law",
    shortDescription:
      "Measured legal guidance for employers and professionals navigating workplace disputes and policy issues.",
    heroDescription:
      "Employment matters can escalate quickly, making early, informed advice especially important.",
    overview:
      "The firm assists with employment-related disputes, workplace agreements, policy concerns, and sensitive transitions. Advice is grounded in practical risk management and professional communication.",
    supportItems: [
      "Workplace dispute evaluation",
      "Separation and severance review",
      "Employment agreement analysis",
      "Policy and compliance guidance",
    ],
    whyItMatters:
      "Employment issues affect livelihoods, company culture, and reputational risk. Prompt legal review helps clients act carefully and credibly.",
    process: [
      "Confidentially discuss the workplace issue and gather key documents.",
      "Assess legal exposure, timeline pressures, and practical priorities.",
      "Develop a clear action plan for negotiation, response, or resolution.",
      "Support the matter through documentation, communication, or dispute handling.",
    ],
    faqs: [
      {
        question: "Should I wait to involve counsel until the dispute worsens?",
        answer:
          "Usually not. Early review often helps avoid statements or actions that limit your options later.",
      },
      {
        question: "Can you review employment agreements before I sign?",
        answer:
          "Yes. Review before signature is often the best time to negotiate stronger terms and understand future obligations.",
      },
    ],
  },
  {
    slug: "estate-planning",
    name: "Estate Planning",
    shortDescription:
      "Thoughtful estate planning for individuals and families who want clarity, order, and long-term peace of mind.",
    heroDescription:
      "A well-built estate plan helps families avoid uncertainty during already difficult moments.",
    overview:
      "Estate planning services are designed for clients who want practical documents, clear decision-making authority, and a plan that reflects real family circumstances. The process is deliberate, straightforward, and respectful.",
    supportItems: [
      "Wills and revocable trusts",
      "Powers of attorney",
      "Health care directives",
      "Planning reviews after life or asset changes",
    ],
    whyItMatters:
      "Without a clear plan, families can face avoidable confusion, delays, and conflict. Careful planning protects both intentions and loved ones.",
    process: [
      "Discuss family priorities, assets, and the decisions that matter most.",
      "Recommend an estate planning structure that fits your situation.",
      "Draft and review documents in clear, plain language.",
      "Finalize the plan and explain how to keep it current over time.",
    ],
    faqs: [
      {
        question: "Do I need an estate plan if my affairs are simple?",
        answer:
          "Often, yes. Even straightforward estates benefit from clear instructions and properly executed authority documents.",
      },
      {
        question: "How often should an estate plan be reviewed?",
        answer:
          "A review is sensible after major family, financial, or health changes and periodically as laws or circumstances evolve.",
      },
    ],
  },
  {
    slug: "real-estate-matters",
    name: "Real Estate Matters",
    shortDescription:
      "Counsel for real estate disputes, property agreements, and legal issues affecting landowners and investors.",
    heroDescription:
      "Property issues can involve high-value assets and long-term consequences, so precision matters.",
    overview:
      "The firm advises on real estate disputes and transactions where legal detail and practical judgment both matter. Representation is tailored to protect the client’s position while keeping the path forward clear.",
    supportItems: [
      "Property and boundary disputes",
      "Purchase and sale agreement review",
      "Landlord, tenant, and occupancy issues",
      "Title, easement, and related conflict analysis",
    ],
    whyItMatters:
      "Real estate problems can affect ownership rights, financing, development plans, and future resale value. Early legal review helps avoid expensive complications.",
    process: [
      "Review deeds, agreements, notices, and the property history.",
      "Identify the legal issues and practical risks attached to the matter.",
      "Develop a strategy for negotiation, correction, or formal dispute resolution.",
      "Guide the matter through the steps needed to protect your interests.",
    ],
    faqs: [
      {
        question: "Can you review a real estate issue before I commit to litigation?",
        answer:
          "Yes. Many property matters benefit from an early legal opinion before positions harden or costs rise.",
      },
      {
        question: "Do you only handle residential matters?",
        answer:
          "No. The firm works on both personal and business-related property issues depending on the legal question involved.",
      },
    ],
  },
  {
    slug: "appeals-complex-motions",
    name: "Appeals & Complex Motions",
    shortDescription:
      "Focused written advocacy for appeals, post-judgment strategy, and motion practice in demanding matters.",
    heroDescription:
      "Some cases are won or lost in the briefing, where precision, structure, and persuasive reasoning carry the most weight.",
    overview:
      "The firm handles appeals and complex motions for clients who need careful legal analysis and persuasive written advocacy. The work emphasizes record review, issue framing, and disciplined strategy.",
    supportItems: [
      "Appellate issue evaluation",
      "Briefing and written advocacy",
      "Post-judgment analysis",
      "Complex dispositive motion support",
    ],
    whyItMatters:
      "Appeals and consequential motions turn on detail. A missed issue, weak record analysis, or unclear argument can materially affect the outcome.",
    process: [
      "Evaluate the record, deadlines, and legal posture of the matter.",
      "Identify viable issues and the strongest framework for argument.",
      "Prepare briefing with close attention to clarity and authority.",
      "Guide the client through next steps following the court’s decision.",
    ],
    faqs: [
      {
        question: "Can every adverse ruling be appealed?",
        answer:
          "Not always. Appeal rights depend on the type of order, timing, and procedural posture, which is why prompt review is important.",
      },
      {
        question: "Do strong briefs really change outcomes?",
        answer:
          "In many cases, yes. Clear issue framing and careful legal analysis are central to effective appellate and motion practice.",
      },
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "M. Jensen",
    title: "Business owner",
    quote:
      "Ryan brought immediate structure to a dispute that had been draining time and attention from our company. His advice was direct, measured, and exactly what we needed.",
    outcome: "Strategic guidance that restored clarity and leverage",
  },
  {
    name: "T. Holloway",
    title: "Estate planning client",
    quote:
      "The process felt thoughtful and calm from start to finish. Every document was explained clearly, and we left with confidence that our family had a real plan in place.",
    outcome: "Clear estate documents and peace of mind",
  },
  {
    name: "A. Ramirez",
    title: "Civil litigation client",
    quote:
      "What stood out most was the communication. We always knew where the case stood, what the risks were, and why each step mattered.",
    outcome: "Steady counsel through a demanding dispute",
  },
];

export const aboutValues = [
  {
    title: "Prepared Counsel",
    description:
      "Every matter starts with a serious review of facts, timeline pressure, and the most credible path forward.",
  },
  {
    title: "Direct Communication",
    description:
      "Clients deserve prompt answers, clear expectations, and practical legal advice without unnecessary noise.",
  },
  {
    title: "Local Judgment",
    description:
      "Casper-based representation means local context, long-view thinking, and a grounded understanding of client concerns.",
  },
];

export const faqs = [
  {
    question: "What should I bring to an initial consultation?",
    answer:
      "Bring any court papers, contracts, notices, timelines, or correspondence relevant to the matter. If you are unsure, bring what you have and the firm can help identify what matters most.",
  },
  {
    question: "Do you offer consultations for both individuals and businesses?",
    answer:
      "Yes. The practice works with individuals, families, and business owners who need experienced legal guidance tailored to the situation in front of them.",
  },
  {
    question: "How quickly can I expect a response after reaching out?",
    answer:
      "Timely communication is a priority. New inquiries are reviewed promptly so prospective clients can understand the next step without unnecessary delay.",
  },
  {
    question: "Will I work directly with an attorney?",
    answer:
      "Yes. A central part of the firm’s approach is direct attorney access and guidance rather than a handoff-heavy client experience.",
  },
  {
    question: "Do you guarantee outcomes?",
    answer:
      "No attorney should guarantee results. The firm focuses on preparation, honest advice, and strategic representation based on the facts and law involved.",
  },
  {
    question: "Is the office convenient for Casper clients?",
    answer:
      "Yes. The office is located in downtown Casper, making consultations straightforward for clients across the city and surrounding areas.",
  },
];
