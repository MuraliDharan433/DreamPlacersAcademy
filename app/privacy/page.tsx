import { PageHeader } from "@/components/sections/PageHeader";
import { LegalContent, type LegalClause } from "@/components/sections/LegalContent";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "What information we collect through this website, why we collect it, and how long we keep it.",
  path: "/privacy",
});

const clauses: LegalClause[] = [
  {
    heading: "What we collect",
    paragraphs: [
      "When you submit an enquiry or book a demo, we collect the details you type into the form: your name, email address, phone number, the programme you are interested in, and any message you choose to add.",
      "We also collect basic, aggregated analytics about how the site is used — pages visited and rough traffic sources. This is not tied to your identity.",
    ],
  },
  {
    heading: "Why we collect it",
    paragraphs: [
      "Your contact details are used for one purpose: so a counsellor can respond to your enquiry and, if you enrol, administer your admission.",
    ],
    bullets: [
      "Responding to enquiries and scheduling demo sessions",
      "Sending batch schedules and fee information you have asked for",
      "Maintaining student records once you enrol",
      "Improving the website based on aggregated usage patterns",
    ],
  },
  {
    heading: "What we do not do",
    paragraphs: [
      "We do not sell, rent or trade your personal information to third parties. We do not share enquiry details with other training institutes, recruiters or advertising networks.",
      "We do not send marketing messages to people who have only made an enquiry unless they have separately opted in.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "Enquiry records are retained for 24 months and then deleted. Student records are retained for seven years after course completion, because placement support and certificate verification both depend on them.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      `You can ask us what we hold about you, ask for it to be corrected, or ask for it to be deleted. Write to ${siteConfig.email} and we will respond within 30 days. Deletion requests are honoured unless we are legally required to retain a record.`,
    ],
  },
  {
    heading: "Cookies",
    paragraphs: [
      "This website uses only functional cookies required for it to work correctly. We do not run advertising trackers or third-party marketing pixels.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "If this policy changes materially, we will update the date at the top of this page and, where the change affects existing students, notify them by email.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="Written to be read rather than skipped. It covers what this website collects, why, and what you can ask us to do about it."
      />
      <LegalContent updated="5 August 2026" clauses={clauses} />
    </>
  );
}
