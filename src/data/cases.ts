import case1 from "@/assets/case-1.jpg";
import case2 from "@/assets/case-2.jpg";
import case3 from "@/assets/case-3.jpg";

export interface CaseStudy {
  img: string;
  title: string;
  desc: string;
  slug: string;
  tags: string[];
  heroSubtitle: string;
  overview: string;
  details: { label: string; value: string }[];
  challenge: string;
  strategy: string;
  result: string;
  resultPoints: string[];
  testimonial?: { text: string; name: string; rating: number };
}

export const caseStudies: CaseStudy[] = [
  {
    img: case1,
    title: "Charges Dismissed in Criminal Defence Case",
    desc: "Full acquittal achieved through strategic defence.",
    slug: "criminal-defence-dismissed",
    tags: ["Criminal Law", "Defence"],
    heroSubtitle: "Full acquittal achieved through a strong legal defence strategy.",
    overview: "Our client, a respected business professional, was wrongfully accused of financial fraud involving multiple parties. The prosecution had built what appeared to be a strong circumstantial case. We undertook a thorough investigation, challenged every piece of evidence, and presented a compelling defence that led to all charges being completely dismissed.",
    details: [
      { label: "Case Type", value: "Criminal Defence" },
      { label: "Duration", value: "8 Months" },
      { label: "Outcome", value: "Charges Dismissed" },
      { label: "Location", value: "Chennai, Tamil Nadu" },
    ],
    challenge: "The client faced serious criminal charges that threatened their freedom and professional reputation. The prosecution had gathered significant circumstantial evidence and testimony from multiple witnesses. The complexity of financial records involved made the case particularly challenging, requiring expert analysis and meticulous attention to detail.",
    strategy: "We adopted a multi-pronged defence strategy. First, we conducted an independent forensic analysis of all financial records. Second, we identified inconsistencies in witness testimonies through careful cross-examination preparation. Third, we engaged expert witnesses who provided critical testimony challenging the prosecution's narrative. Finally, we filed strategic motions that limited the admissibility of certain evidence.",
    result: "The court ruled in our client's favor, dismissing all charges. The judge specifically noted the strength of the defence's evidence and the credibility of our expert witnesses.",
    resultPoints: [
      "All criminal charges completely dismissed",
      "Client's professional reputation restored",
      "No criminal record resulting from the case",
      "Precedent-setting defense strategy in financial fraud cases",
    ],
    testimonial: {
      text: "Lawsuit and his team were exceptional. They believed in my innocence when others doubted, and their thorough preparation made all the difference.",
      name: "Confidential Client",
      rating: 5,
    },
  },
  {
    img: case2,
    title: "Ownership Secured in Property Dispute",
    desc: "Favorable settlement in complex real estate matter.",
    slug: "property-dispute-success",
    tags: ["Property Law", "Real Estate"],
    heroSubtitle: "Favorable settlement achieved in a complex multi-party property dispute.",
    overview: "A long-standing property dispute involving multiple family members and overlapping claims threatened our client's rightful ownership of valuable commercial property. Through careful legal research, strategic negotiation, and decisive court action, we secured clear ownership and resolved decades of uncertainty.",
    details: [
      { label: "Case Type", value: "Property Dispute" },
      { label: "Duration", value: "14 Months" },
      { label: "Outcome", value: "Ownership Secured" },
      { label: "Location", value: "Chennai, Tamil Nadu" },
    ],
    challenge: "The property in question had been the subject of disputed claims spanning three generations. Multiple parties claimed ownership based on various documents, some of questionable authenticity. The case involved complex succession laws, unclear title history, and competing interests from developers.",
    strategy: "Our approach combined exhaustive title research going back several decades with modern forensic document analysis. We traced the complete chain of ownership, verified the authenticity of historical documents, and built an irrefutable case for our client's rightful claim. We also engaged in strategic negotiations with other parties to explore settlement options.",
    result: "The court confirmed our client's ownership of the property, and we successfully negotiated a comprehensive settlement that addressed all competing claims.",
    resultPoints: [
      "Clear title secured for the client",
      "Property valued at ₹8 crore confirmed",
      "All competing claims resolved",
      "Long-term legal protection established",
    ],
    testimonial: {
      text: "An exceptional lawyer who resolved a dispute my family had been dealing with for years. His expertise in property law is truly unmatched.",
      name: "Priya S.",
      rating: 5,
    },
  },
  {
    img: case3,
    title: "Settlement Achieved in Family Law Case",
    desc: "Amicable resolution protecting client's interests.",
    slug: "family-law-settlement",
    tags: ["Family Law", "Divorce"],
    heroSubtitle: "Amicable resolution achieved while fully protecting our client's rights and interests.",
    overview: "In a sensitive divorce case involving significant assets and custody concerns, we helped our client navigate emotionally charged proceedings with dignity and strategic focus. Through careful mediation and negotiation, we achieved a settlement that protected our client's financial interests and ensured the best outcome for the children involved.",
    details: [
      { label: "Case Type", value: "Family Law / Divorce" },
      { label: "Duration", value: "6 Months" },
      { label: "Outcome", value: "Favorable Settlement" },
      { label: "Location", value: "Chennai, Tamil Nadu" },
    ],
    challenge: "The divorce involved substantial shared assets including multiple properties and business interests. Child custody was a central concern, with both parties seeking primary custody. Emotions ran high, and initial attempts at direct negotiation had failed. The case required both legal expertise and exceptional sensitivity.",
    strategy: "We prioritized mediation and collaborative approaches while preparing thoroughly for court proceedings as a backup. We engaged financial experts to ensure accurate asset valuation and worked with child psychology professionals to build a strong case for our client's custody claim. Our approach focused on finding common ground while firmly protecting our client's non-negotiable interests.",
    result: "We achieved a comprehensive settlement that exceeded our client's expectations in both financial terms and custody arrangements.",
    resultPoints: [
      "Primary custody awarded to our client",
      "Equitable division of assets worth ₹5 crore",
      "Structured maintenance agreement secured",
      "Amicable co-parenting framework established",
    ],
    testimonial: {
      text: "Lawsuit was thorough, professional, and empathetic. He handled my proceedings with sensitivity and professionalism that made a difficult time much easier.",
      name: "Anand M.",
      rating: 5,
    },
  },
];
