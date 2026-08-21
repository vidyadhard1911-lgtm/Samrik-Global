import type React from "react";
import {
  HiOutlinePhone,
  HiOutlineWrenchScrewdriver,
  HiOutlineHeart,
  HiOutlineCurrencyDollar,
  HiOutlineDocumentText,
  HiOutlineEnvelope,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCalculator,
  HiOutlineUsers,
  HiOutlineLifebuoy,
  HiOutlineClipboardDocumentList,
  HiOutlineArrowDownTray,
  HiOutlineArrowUpTray,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import {
  FaHospital,
  FaShoppingBag,
  FaUniversity,
  FaShieldAlt,
  FaSignal,
  FaGraduationCap,
  FaPlane,
  FaTruck,
  FaShoppingCart,
  FaIndustry,
} from "react-icons/fa";
import type { IconType } from "react-icons";

import {
  CustomerSupportIcon,
  TechnicalSupportIcon,
  HealthcareBPOIcon,
  InsuranceProcessingIcon,
  DataEntryIcon,
  BackOfficeIcon,
  EmailSupportIcon,
  LiveChatSupportIcon,
} from "@/components/ui/custom-icons";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: IconType | React.FC<React.SVGProps<SVGSVGElement>>;
};

export const SERVICES: Service[] = [
  { slug: "customer-support", title: "Customer Support", description: "24/7 omnichannel customer care across voice, chat and email with multilingual coverage.", icon: CustomerSupportIcon },
  { slug: "technical-support", title: "Technical Support", description: "Tiered L1–L3 technical assistance backed by certified engineers and clear SLAs.", icon: TechnicalSupportIcon },
  { slug: "healthcare-bpo", title: "Healthcare BPO", description: "HIPAA-aligned patient services, eligibility, and care coordination at scale.", icon: HealthcareBPOIcon },
  { slug: "medical-billing", title: "Medical Billing", description: "End-to-end revenue cycle management — coding, claims, AR follow-up and denials.", icon: HiOutlineCurrencyDollar },
  { slug: "insurance-process", title: "Insurance Processing", description: "Policy servicing, claims adjudication and underwriting support for global carriers.", icon: InsuranceProcessingIcon },
  { slug: "data-entry", title: "Data Entry & Processing", description: "High-accuracy data capture, cleansing and digitization with QA gates.", icon: DataEntryIcon },
  { slug: "back-office", title: "Back Office Support", description: "Operations, document handling and workflow automation for lean enterprises.", icon: BackOfficeIcon },
  { slug: "email-support", title: "Email Support", description: "Branded email response management with tone, accuracy and turnaround guarantees.", icon: EmailSupportIcon },
  { slug: "chat-support", title: "Live Chat Support", description: "Real-time chat agents trained on your product and CRM stack.", icon: LiveChatSupportIcon },
  { slug: "finance-accounting", title: "Finance & Accounting", description: "AP/AR, reconciliations, payroll and financial reporting delivered offshore.", icon: HiOutlineCalculator },
  { slug: "hr-outsourcing", title: "HR Outsourcing", description: "Recruitment, onboarding, benefits administration and HR helpdesk operations.", icon: HiOutlineUsers },
  { slug: "it-help-desk", title: "IT Help Desk", description: "ITIL-aligned service desk with ticketing, asset and incident management.", icon: HiOutlineLifebuoy },
  { slug: "inbound", title: "Inbound Process", description: "Order taking, reservations and inbound sales conversion programs.", icon: HiOutlineArrowDownTray },
  { slug: "outbound", title: "Outbound Process", description: "Lead generation, appointment setting and survey campaigns with compliance.", icon: HiOutlineArrowUpTray },
];

export type Industry = { name: string; description: string; icon: IconType };

export const INDUSTRIES: Industry[] = [
  { name: "Healthcare", description: "Patient access, RCM, claims and care coordination programs.", icon: FaHospital },
  { name: "Retail", description: "Omnichannel CX, returns and loyalty program operations.", icon: FaShoppingBag },
  { name: "Banking", description: "KYC, onboarding, fraud monitoring and contact center.", icon: FaUniversity },
  { name: "Insurance", description: "Policy servicing, claims and underwriting back office.", icon: FaShieldAlt },
  { name: "Telecom", description: "Activations, billing support and technical care at scale.", icon: FaSignal },
  { name: "Education", description: "Admissions, student services and learner success operations.", icon: FaGraduationCap },
  { name: "Travel", description: "Reservations, disruption management and loyalty support.", icon: FaPlane },
  { name: "Logistics", description: "Track & trace, dispatch coordination and customer care.", icon: FaTruck },
  { name: "Ecommerce", description: "Order management, chat support and review moderation.", icon: FaShoppingCart },
  { name: "Manufacturing", description: "Dealer support, warranty processing and field service desk.", icon: FaIndustry },
];

export const STATS = [
  { value: "Tailored", label: "BPO Solutions" },
  { value: "24/7", label: "Operational Support" },
  { value: "Secure", label: "IT Infrastructure" },
  { value: "100%", label: "Quality Focus" },
];

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;
