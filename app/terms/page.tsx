import { PageHeader } from "@/components/sections/PageHeader";
import { LegalContent, type LegalClause } from "@/components/sections/LegalContent";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site";

export const metadata = createMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply to using the Dream Placers Academy website and to enrolling in our courses.",
  path: "/terms",
});

/**
 * DRAFT — review with your legal advisor before launch.
 *
 * Fee, refund and cancellation specifics are deliberately left to the
 * enrolment agreement rather than invented here. Fill in the exact terms you
 * actually operate, or keep pointing at the signed agreement.
 */
const clauses: LegalClause[] = [
  {
    heading: "Using this website",
    paragraphs: [
      `This website is operated by ${siteConfig.name}. By browsing it or submitting an enquiry, you agree to the terms set out on this page.`,
      "Course material, project briefs, written content and the design of this site are our intellectual property. You may not redistribute or resell them.",
    ],
  },
  {
    heading: "Enquiries and enrolment",
    paragraphs: [
      "Submitting an enquiry does not reserve a seat and does not create any obligation on either side. A place is confirmed only once enrolment is completed and the agreed fee is received.",
      "Batch dates, timings and delivery mode are shared in good faith and may change if a batch does not reach its minimum size. If that happens you may move to the next batch or discuss alternatives with us.",
    ],
  },
  {
    heading: "Fees and refunds",
    paragraphs: [
      "Fees differ by course and are confirmed to you in writing before enrolment. We do not add charges later that were not disclosed at that point.",
      "Refund and cancellation terms are set out in the enrolment agreement you receive and sign before payment. Please read that document carefully — it, rather than this page, governs any refund.",
    ],
  },
  {
    heading: "Placement support",
    paragraphs: [
      "Placement assistance is a service, not a guarantee of employment. We provide resume preparation, mock interviews and interview guidance, and we introduce candidates to employers where a role matches.",
      "Hiring decisions belong entirely to the employer. Nothing on this website should be read as a promise of a job, a salary or a particular employer.",
    ],
  },
  {
    heading: "Student conduct",
    paragraphs: [
      "We expect learners to attend consistently, submit their own work, and treat trainers and fellow students with respect. Plagiarism or harassment of any kind may result in removal from a batch.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "Our liability in connection with any course is limited to the fees you have paid for it. We are not liable for indirect or consequential losses, including lost earnings or missed opportunities.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      `These terms are governed by the laws of India, and the courts of ${siteConfig.address.city} have jurisdiction over any dispute arising from them.`,
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      `For any question about these terms, contact us at ${siteConfig.email} or on ${siteConfig.phoneDisplay}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms of Service"
        description="The agreement between you and us, covering use of this website, enrolment and what placement support does and does not promise."
      />
      <LegalContent updated="August 2026" clauses={clauses} />
    </>
  );
}
