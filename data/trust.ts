import { mapsUrl, siteConfig } from "@/data/site";
import type { EnrolmentCheck, PlacementStep } from "@/types";

/**
 * Questions a careful student or parent should put to any institute, with our
 * own answers. Every answer restates something the site already commits to in
 * the FAQ or course pages. Do not add a promise here that the office does not
 * keep.
 */
export const enrolmentChecks: EnrolmentCheck[] = [
  {
    id: "chk-001",
    question: "Is there a real campus I can walk into?",
    answer: `Yes. ${siteConfig.address.line1}, ${siteConfig.address.line2}. We are open Monday to Saturday, 9 AM to 8 PM. Come and look around, and bring your parents.`,
    link: { label: "Get directions", href: mapsUrl },
  },
  {
    id: "chk-002",
    question: "What is the full fee?",
    answer:
      "You get the complete figure before you enrol, and nothing is added later. Most courses can be paid in instalments.",
    link: { label: "Ask for the current fee", href: "/contact" },
  },
  {
    id: "chk-003",
    question: "Do you guarantee a job?",
    answer:
      "No. The employer decides who gets hired, so be careful with anyone who promises it. We commit to preparing you properly and supporting you through your interviews.",
    link: { label: "See our placement support", href: "/placements" },
  },
  {
    id: "chk-004",
    question: "What exactly will I be taught?",
    answer:
      "Every course page lists the modules, the tools and the projects you will build. Read it before you call, then question us on it.",
    link: { label: "Read a syllabus", href: "/courses" },
  },
  {
    id: "chk-005",
    question: "What do past students say?",
    answer:
      "Look at our Google listing rather than taking our word for it. Students write those reviews themselves and we cannot edit them.",
    link: { label: "Open our Google listing", href: mapsUrl },
  },
];

/** What placement support consists of, in the order a student goes through it. */
export const placementSteps: PlacementStep[] = [
  {
    id: "pls-001",
    title: "Projects you can show",
    description:
      "You finish the course with work you built yourself and your trainer reviewed. It gives you something real to talk about in an interview.",
  },
  {
    id: "pls-002",
    title: "Resume and profile review",
    description:
      "We help you write a resume around what you can do, and go through your online profile with you.",
  },
  {
    id: "pls-003",
    title: "Mock interviews",
    description:
      "You practise technical and HR questions, and get told plainly what to fix before the real one.",
  },
  {
    id: "pls-004",
    title: "Interview guidance",
    description:
      "Where a role matches your profile, we introduce you to companies that are hiring. We stay with you through the interview rounds.",
  },
];

/** What a visitor can expect after sending the enquiry form. */
export const enquirySteps: string[] = [
  "We call you on the number you give us.",
  "We go through the syllabus, batch timings and the full fee.",
  "You decide. If a course is wrong for you, we will say so.",
];
