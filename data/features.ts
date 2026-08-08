import type { Feature, JourneyStep, Pillar } from "@/types";

/** "Why Choose Us" — copy carried over from the existing site. */
export const whyChooseUs: Feature[] = [
  {
    id: "ftr-001",
    icon: "shieldCheck",
    title: "No Scam or Fraudulent",
    description:
      "We ensure complete transparency and trust — no scams, no hidden charges, and no fraudulent activities. Your career journey is safe with us.",
  },
  {
    id: "ftr-002",
    icon: "rupee",
    title: "Nominal Fees",
    description:
      "We offer quality IT training at nominal fees, ensuring affordable learning opportunities without compromising on education or placement support.",
  },
  {
    id: "ftr-003",
    icon: "users",
    title: "All Candidates",
    description:
      "We welcome all candidates — students, graduates, and professionals — to enhance their skills and build a successful career in the IT industry.",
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
      "Start from the fundamentals — no prior IT background assumed. Structured, job-oriented curriculum delivered live by trainers with real industry experience, in small batches so questions actually get answered.",
    duration: "Step 01",
  },
  {
    id: "jrn-002",
    step: 2,
    title: "Build",
    description:
      "Apply every concept in a hands-on, real-time project the same week you learn it. By the end you have a portfolio of work you built yourself, not just notes from a slide deck.",
    duration: "Step 02",
  },
  {
    id: "jrn-003",
    step: 3,
    title: "Get Placed",
    description:
      "Resume preparation, mock interviews with real feedback, and interview guidance — plus introductions to hiring companies where a role matches your profile. Support continues until you are hired, not just until the course ends.",
    duration: "Step 03",
  },
];

/** Vision, Mission and Goals from the existing About page. */
export const pillars: Pillar[] = [
  {
    id: "plr-001",
    icon: "binoculars",
    title: "Vision",
    description:
      "To empower every learner with quality IT education, practical skills, and career success opportunities.",
  },
  {
    id: "plr-002",
    icon: "lightbulb",
    title: "Mission",
    description:
      "To deliver quality IT education, hands-on training, and placement support for students' professional growth and success.",
  },
  {
    id: "plr-003",
    icon: "target",
    title: "Goals",
    description:
      "To train students in latest IT technologies, enhance practical skills, and ensure successful placements in top companies.",
  },
];
