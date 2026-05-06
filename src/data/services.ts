export interface Service {
  num: string;
  title: string;
  tag: string;
  slug: string;
  desc: string;
  heroSubtitle: string;
  overview: string;
  handles: string[];
  process: { step: string; desc: string }[];
  caseResults: { title: string; summary: string }[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    num: "01",
    title: "Corporate & Business Law",
    tag: "Business",
    slug: "corporate-business-law",
    desc: "Expert counsel for startups, corporations, and partnerships on compliance, contracts, and governance.",
    heroSubtitle: "Expert legal solutions for businesses, startups, and corporations.",
    overview: "Our Corporate & Business Law practice provides comprehensive legal services to businesses of all sizes. From startup formation to complex mergers and acquisitions, we offer strategic counsel that protects your interests and drives growth. Whether you need contract drafting, regulatory compliance, or corporate governance advice, our expertise ensures your business operates on solid legal ground.",
    handles: ["Business Contracts & Agreements", "Company Formation & Structuring", "Legal Compliance & Regulatory Affairs", "Mergers & Acquisitions", "Shareholder Disputes", "Intellectual Property Protection"],
    process: [
      { step: "Initial Consultation", desc: "We discuss your business needs, goals, and legal challenges in detail." },
      { step: "Case Evaluation", desc: "Our team analyzes your situation and identifies potential risks and opportunities." },
      { step: "Strategy Development", desc: "We craft a tailored legal strategy aligned with your business objectives." },
      { step: "Legal Execution", desc: "Implementation of the strategy with meticulous attention to detail." },
      { step: "Resolution", desc: "Achieving favorable outcomes and ensuring long-term legal protection." },
    ],
    caseResults: [
      { title: "Successful Merger Completion", summary: "Guided a mid-size tech company through a $5M merger, ensuring full regulatory compliance and favorable terms." },
      { title: "Contract Dispute Resolution", summary: "Resolved a complex multi-party contract dispute, saving the client over $2M in potential liabilities." },
    ],
    faqs: [
      { q: "How long will the process take?", a: "Timeline varies based on complexity. Simple matters may take weeks, while complex transactions can span several months." },
      { q: "What documents are required?", a: "We'll need your business registration documents, existing contracts, financial statements, and any relevant correspondence." },
      { q: "Is my information confidential?", a: "Absolutely. Attorney-client privilege ensures all information shared with us remains strictly confidential." },
    ],
  },
  {
    num: "02",
    title: "Civil Litigation",
    tag: "Litigation",
    slug: "civil-litigation",
    desc: "Strategic representation for civil disputes, ensuring your rights are protected at every stage.",
    heroSubtitle: "Strategic legal representation for all civil disputes and claims.",
    overview: "Civil litigation requires a strategic approach and deep understanding of procedural law. We represent clients in a wide range of civil disputes, from breach of contract to personal injury claims. Our approach combines thorough investigation, aggressive advocacy, and strategic negotiation to achieve the best possible outcomes for our clients.",
    handles: ["Breach of Contract Claims", "Personal Injury Litigation", "Debt Recovery", "Consumer Protection Cases", "Employment Disputes", "Insurance Claims"],
    process: [
      { step: "Initial Consultation", desc: "We review your case details and assess the strength of your claims." },
      { step: "Case Evaluation", desc: "Thorough analysis of evidence, witnesses, and legal precedents." },
      { step: "Strategy Development", desc: "Building a compelling case strategy for negotiation or trial." },
      { step: "Legal Execution", desc: "Filing pleadings, conducting discovery, and representing you in court." },
      { step: "Resolution", desc: "Securing favorable judgments, settlements, or alternative resolutions." },
    ],
    caseResults: [
      { title: "Major Settlement Achieved", summary: "Secured a ₹50 lakh settlement in a complex personal injury case involving multiple defendants." },
      { title: "Contract Breach Victory", summary: "Won a decisive judgment in a breach of contract case, recovering full damages for the client." },
    ],
    faqs: [
      { q: "How long does civil litigation take?", a: "Cases can range from a few months to several years depending on complexity and court schedules." },
      { q: "What are my chances of winning?", a: "We provide an honest assessment after reviewing all evidence. Our track record speaks for itself." },
      { q: "Can we settle out of court?", a: "Yes, many cases are resolved through negotiation or mediation. We always explore the most efficient path." },
    ],
  },
  {
    num: "03",
    title: "Criminal Defence",
    tag: "Defence",
    slug: "criminal-defence",
    desc: "Dedicated criminal legal defense with a track record of favorable outcomes and dismissals.",
    heroSubtitle: "Dedicated criminal defence ensuring your rights and freedom are protected.",
    overview: "When facing criminal charges, your freedom and future are at stake. Our criminal defence practice provides aggressive, thorough representation at every stage of the criminal justice process. From investigation through trial and appeal, we fight to protect your rights, challenge the prosecution's evidence, and secure the best possible outcome.",
    handles: ["White Collar Crime Defence", "Drug Offence Cases", "Assault & Battery Defence", "Fraud & Financial Crimes", "Bail Applications", "Appeals & Post-Conviction Relief"],
    process: [
      { step: "Initial Consultation", desc: "Confidential discussion of charges and immediate legal advice." },
      { step: "Case Evaluation", desc: "Reviewing police reports, evidence, and identifying defence strategies." },
      { step: "Strategy Development", desc: "Crafting a robust defence strategy tailored to your case." },
      { step: "Legal Execution", desc: "Court appearances, cross-examinations, and evidence presentation." },
      { step: "Resolution", desc: "Acquittals, charge reductions, or favorable plea agreements." },
    ],
    caseResults: [
      { title: "Charges Completely Dismissed", summary: "All charges dropped against a client accused of financial fraud after presenting compelling evidence." },
      { title: "Reduced Sentencing Achieved", summary: "Successfully negotiated a significant reduction in sentencing for a complex criminal case." },
    ],
    faqs: [
      { q: "What should I do if I'm arrested?", a: "Remain calm, exercise your right to remain silent, and contact us immediately for legal representation." },
      { q: "How much does criminal defence cost?", a: "Fees vary based on case complexity. We offer transparent pricing and discuss all costs upfront." },
      { q: "Will my case go to trial?", a: "Not necessarily. Many cases are resolved through negotiation. We prepare for trial while exploring all options." },
    ],
  },
  {
    num: "04",
    title: "Family & Divorce Law",
    tag: "Family",
    slug: "family-law",
    desc: "Compassionate guidance through family disputes, divorce proceedings, and custody matters.",
    heroSubtitle: "Compassionate legal guidance through family matters and divorce proceedings.",
    overview: "Family law matters are deeply personal and emotionally charged. We provide compassionate yet effective legal representation in divorce, custody, and other family disputes. Our approach balances sensitivity with strategic advocacy, ensuring your rights and your family's well-being are protected throughout the process.",
    handles: ["Divorce Proceedings", "Child Custody & Visitation", "Alimony & Spousal Support", "Property Division", "Domestic Violence Protection", "Prenuptial Agreements"],
    process: [
      { step: "Initial Consultation", desc: "A confidential, empathetic discussion of your family situation and goals." },
      { step: "Case Evaluation", desc: "Assessment of assets, custody factors, and applicable legal frameworks." },
      { step: "Strategy Development", desc: "Developing an approach that protects your interests and family well-being." },
      { step: "Legal Execution", desc: "Mediation, negotiation, or court proceedings as needed." },
      { step: "Resolution", desc: "Fair settlements, custody arrangements, and protective orders." },
    ],
    caseResults: [
      { title: "Favorable Custody Arrangement", summary: "Secured primary custody for a parent while ensuring healthy co-parenting arrangements." },
      { title: "Equitable Property Division", summary: "Achieved fair division of assets in a high-net-worth divorce case worth over ₹5 crore." },
    ],
    faqs: [
      { q: "How long does a divorce take?", a: "Mutual consent divorces typically take 6-18 months. Contested divorces may take longer." },
      { q: "How is child custody determined?", a: "Courts consider the child's best interests, including stability, parental capability, and the child's wishes." },
      { q: "Can we resolve this without going to court?", a: "Yes, mediation and collaborative law are effective alternatives that we encourage whenever possible." },
    ],
  },
  {
    num: "05",
    title: "Property & Real Estate Law",
    tag: "Property",
    slug: "property-law",
    desc: "Comprehensive legal services for real estate transactions, disputes, and property rights.",
    heroSubtitle: "Comprehensive legal services for all property and real estate matters.",
    overview: "Real estate transactions and property disputes require meticulous legal attention. We provide comprehensive legal services covering property purchases, sales, lease agreements, title verification, and dispute resolution. Our expertise ensures your property rights are protected and transactions proceed smoothly.",
    handles: ["Property Purchase & Sale", "Title Verification & Due Diligence", "Lease & Rental Agreements", "Property Dispute Resolution", "Land Use & Zoning", "Construction Law"],
    process: [
      { step: "Initial Consultation", desc: "Understanding your property needs and reviewing relevant documents." },
      { step: "Case Evaluation", desc: "Title search, due diligence, and risk assessment of the property." },
      { step: "Strategy Development", desc: "Structuring transactions or dispute resolution strategies." },
      { step: "Legal Execution", desc: "Drafting agreements, conducting negotiations, or court representation." },
      { step: "Resolution", desc: "Successful closings, clear titles, or favorable dispute outcomes." },
    ],
    caseResults: [
      { title: "Property Dispute Won", summary: "Successfully resolved a multi-generational property dispute, securing clear ownership for our client." },
      { title: "Complex Transaction Completed", summary: "Facilitated a ₹10 crore commercial property transaction with full legal compliance." },
    ],
    faqs: [
      { q: "What is title verification?", a: "It's a thorough examination of property records to confirm legal ownership and identify any encumbrances." },
      { q: "How long does property registration take?", a: "Registration typically takes 1-2 weeks after all documents are prepared and verified." },
      { q: "Do I need a lawyer for property purchase?", a: "While not legally mandatory, having legal counsel protects you from fraud, title defects, and unfavorable terms." },
    ],
  },
];
