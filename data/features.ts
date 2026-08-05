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

/** The three-step path from the existing site's "How It Works" track. */
export const learningJourney: JourneyStep[] = [
  {
    id: "jrn-001",
    step: 1,
    title: "Learn",
    description:
      "Structured, job-oriented curriculum taught by trainers with real industry experience.",
    duration: "Step 01",
  },
  {
    id: "jrn-002",
    step: 2,
    title: "Build",
    description:
      "Hands-on, real-time projects that turn theory into practical, interview-ready skill.",
    duration: "Step 02",
  },
  {
    id: "jrn-003",
    step: 3,
    title: "Get Placed",
    description:
      "Mock interviews, resume support, and dedicated placement guidance until you're hired.",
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
