import { PageHeader } from "@/components/sections/PageHeader";
import { LegalContent, type LegalClause } from "@/components/sections/LegalContent";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = createMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply to using this website and to enrolling in our programmes.",
  path: "/terms",
});

const clauses: LegalClause[] = [
  {
    heading: "Using this website",
    paragraphs: [
      `This website is operated by ${siteConfig.name}. By browsing it or submitting an enquiry, you agree to the terms set out on this page.`,
      "Course content, written material, project briefs and the design of this site are our intellectual property. You may not redistribute or resell them.",
    ],
  },
  {
    heading: "Enrolment",
    paragraphs: [
      "Submitting an enquiry does not reserve a seat. A place is confirmed only once the enrolment agreement is signed and the first instalment is received.",
      "Batch dates, timings and delivery mode are indicated in good faith and may shift if a batch does not reach the minimum size. If that happens you may move to the next batch or receive a full refund.",
    ],
  },
  {
    heading: "Fees and refunds",
    paragraphs: [
      "Fees are listed per programme and may be paid in full or in instalments as agreed at enrolment.",
    ],
    bullets: [
      "Full refund if requested within seven days of the first session",
      "Prorated refund against completed modules up to the halfway point of the programme",
      "No refund after the halfway point, except in documented medical circumstances",
      "Refunds are processed to the original payment method within 21 working days",
    ],
  },
  {
    heading: "Placement support",
    paragraphs: [
      "Placement assistance is a service, not a guarantee of employment. We commit to resume reviews, mock interviews, partner introductions and interview scheduling for as long as you need them.",
      "Hiring decisions belong entirely to the employer. Placement statistics published on this site describe past outcomes and are not a promise of future results.",
    ],
  },
  {
    heading: "Student conduct",
    paragraphs: [
      "We expect learners to attend consistently, submit their own work, and treat trainers and peers with respect. Plagiarised submissions or harassment of any kind are grounds for removal from a batch without refund.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "Our liability in connection with any programme is limited to the fees you have paid for it. We are not liable for indirect or consequential losses, including lost earnings or missed opportunities.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      `These terms are governed by the laws of India, and the courts of ${siteConfig.address.city} have exclusive jurisdiction over any dispute arising from them.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        description="The agreement between you and us — covering enrolment, fees, refunds and what placement support does and does not promise."
      />
      <LegalContent updated="5 August 2026" clauses={clauses} />
    </>
  );
}
