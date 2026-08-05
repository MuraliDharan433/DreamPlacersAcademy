import { PageHeader } from "@/components/sections/PageHeader";
import { LegalContent, type LegalClause } from "@/components/sections/LegalContent";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "What information Dream Placers Academy collects through this website, why we collect it, and how you can ask us to change or remove it.",
  path: "/privacy",
});

/**
 * DRAFT — review with your legal advisor before launch.
 *
 * Deliberately free of invented retention periods and figures. Where a
 * specific duration belongs, the text says so rather than guessing one.
 */
const clauses: LegalClause[] = [
  {
    heading: "What we collect",
    paragraphs: [
      "When you submit the enquiry form or contact us through this website, we collect the details you provide: your name, contact number, email address if you choose to give one, the course you are interested in, and any message you add.",
      "If you contact us on WhatsApp, we hold that conversation in the same way as any other message you send us.",
    ],
  },
  {
    heading: "Why we collect it",
    paragraphs: [
      "Your contact details are used so that our team can respond to your enquiry and, if you enrol, administer your admission and training.",
    ],
    bullets: [
      "Responding to enquiries about courses, fees and batch timings",
      "Scheduling counselling calls and demo sessions",
      "Maintaining student records once you enrol",
      "Providing placement support, where you have asked for it",
    ],
  },
  {
    heading: "What we do not do",
    paragraphs: [
      "We do not sell, rent or trade your personal information. We do not share your enquiry details with other training institutes, recruiters or advertising networks.",
      "We do not send marketing messages to people who have only made an enquiry unless they have separately agreed to receive them.",
    ],
  },
  {
    heading: "Sharing with employers",
    paragraphs: [
      "As part of placement support we may share your resume and profile with prospective employers. We do this only with your knowledge, and only for roles you have agreed to be considered for.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep enquiry records only as long as they are useful for responding to you, and student records for as long as we need them to support certification, verification and placement assistance. You can ask us to delete your details at any time.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      `You can ask us what information we hold about you, ask for it to be corrected, or ask for it to be deleted. Write to ${siteConfig.email} or call us and we will act on your request, unless we are legally required to retain a record.`,
    ],
  },
  {
    heading: "Cookies and analytics",
    paragraphs: [
      "This website uses only the cookies required for it to function correctly. We do not run advertising trackers or third-party marketing pixels.",
      "The enquiry form is submitted through Formspree, which processes the message on our behalf so that it reaches our inbox.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "If this policy changes, we will update the date shown at the top of this page. Where a change affects current students, we will tell them directly.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      `For any question about this policy, contact us at ${siteConfig.email} or on ${siteConfig.phoneDisplay}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="What this website collects, why, and what you can ask us to do about it."
      />
      <LegalContent updated="August 2026" clauses={clauses} />
    </>
  );
}
