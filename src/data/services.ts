import { ServiceItem } from "@/types/content";

export const services: ServiceItem[] = [
  {
    id: "income-tax-filing",
    title: "Income Tax Filing",
    description: "Expert assistance in filing income tax returns for individuals and businesses, ensuring compliance and maximizing savings.",
    category: "Tax",
    features: ["ITR-1 to ITR-7 Filing", "Tax Planning", "TDS Returns"],
  },
  {
    id: "gst-registration",
    title: "GST Registration & Filing",
    description: "Complete GST solutions including registration, monthly/quarterly return filing, and reconciliation.",
    category: "Tax",
    features: ["GST Registration", "GSTR-1 & 3B Filing", "Annual Returns"],
  },
  {
    id: "civil-litigation",
    title: "Civil Litigation",
    description: "Comprehensive legal representation in civil matters, including property disputes, contracts, and family law.",
    category: "Legal",
    features: ["Property Law", "Contractual Disputes", "Matrimonial Matters"],
  },
  {
    id: "criminal-defense",
    title: "Criminal Defense",
    description: "Strategic legal defense for criminal cases, ensuring justice and protection of rights.",
    category: "Legal",
    features: ["Bail Matters", "Trial Defense", "Appeals"],
  },
  {
    id: "corporate-law",
    title: "Corporate & Business Law",
    description: "Legal advisory for startups and established businesses, from incorporation to regulatory compliance.",
    category: "Legal",
    features: ["Company Incorporation", "Legal Audits", "M&A Advisory"],
  },
  {
    id: "audit-services",
    title: "Tax Audit & Compliance",
    description: "Thorough tax audits to ensure financial accuracy and regulatory adherence.",
    category: "Tax",
    features: ["Statutory Audits", "Internal Audits", "Compliance Checks"],
  },
];
