import type { Feature, JourneyStep, Pillar } from "@/types";

/** "Why Choose Us": each point is a fact the student can check on day one. */
export const whyChooseUs: Feature[] = [
  {
    id: "ftr-001",
    icon: "rupee",
    title: "One fee, told upfront",
    description:
      "You hear the full amount before you enrol, and nothing is added to it later.",
  },
  {
    id: "ftr-002",
    icon: "wallet",
    title: "Pay in instalments",
    description:
      "Fees are kept affordable, and most courses can be split into instalments that we agree with you on the first call.",
  },
  {
    id: "ftr-003",
    icon: "graduationCap",
    title: "Any degree is fine",
    description:
      "Arts, commerce, science or engineering. Most of our courses start from the basics and assume no coding background.",
  },
  {
    id: "ftr-004",
    icon: "users",
    title: "Small batches",
    description:
      "Your trainer knows your name and sees your code. You can ask a question in class, or one to one afterwards.",
  },
  {
    id: "ftr-005",
    icon: "clock",
    title: "Timings that fit your life",
    description:
      "Weekday and weekend batches, morning or evening, at our Chennai campus or live online.",
  },
  {
    id: "ftr-006",
    icon: "briefcase",
    title: "Support until you are hired",
    description:
      "Resume help, mock interviews and interview guidance come with every course, and carry on after your last class.",
  },
];

/**
 * The path from complete beginner to working IT professional. Expanded from
 * the original three-line "How It Works" copy with the concrete detail a
 * prospective student actually wants before enrolling.
 */
export const learningJourney: JourneyStep[] = [
  {
    id: "jrn-001",
    step: 1,
    title: "Learn",
    description:
      "Start with the basics in live classes, taught by trainers with industry experience. Batches are small, so your questions actually get answered.",
    duration: "Step 01",
  },
  {
    id: "jrn-002",
    step: 2,
    title: "Build",
    description:
      "Use each topic in a real-time project while it is still fresh. By the end you have a portfolio you built yourself and can explain line by line.",
    duration: "Step 02",
  },
  {
    id: "jrn-003",
    step: 3,
    title: "Get Placed",
    description:
      "Resume preparation, mock interviews with honest feedback, and introductions to hiring companies where a role suits you. We keep supporting you after the course ends.",
    duration: "Step 03",
  },
];

/** Vision, Mission and Goals on the About page. */
export const pillars: Pillar[] = [
  {
    id: "plr-001",
    icon: "binoculars",
    title: "Vision",
    description:
      "A first job in IT should depend on what you can do, not on which college you went to.",
  },
  {
    id: "plr-002",
    icon: "lightbulb",
    title: "Mission",
    description:
      "Teach practical skills through real projects, at a fee ordinary families can plan for, and support each student into work.",
  },
  {
    id: "plr-003",
    icon: "target",
    title: "Goals",
    description:
      "Keep every course close to what employers ask for today, and send every student into interviews with work they can show.",
  },
];
