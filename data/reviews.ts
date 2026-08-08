import type { Review } from "@/types";

/**
 * ⚠️ SAMPLE DATA — placeholder only, do not publish as-is.
 *
 * These are invented reviews from invented reviewers, used to show how the
 * reviews section looks with content. Publishing invented review text
 * attributed to invented reviewers is a form of fake-review content, which
 * is against Google's policies and misleading to visitors. The same applies
 * to `company` — only fill it in if that reviewer was genuinely placed
 * there; do not pair a real company name with an invented review.
 *
 * Before this goes live, replace `name`, `text` and `company` below with
 * quotes copied directly from your actual Google Business Profile reviews
 * (with the reviewer's permission to reproduce their name), or link out to
 * the real review instead of quoting it.
 */
export const reviews: Review[] = [
  {
    id: "rev-001",
    name: "Priya S.",
    rating: 5,
    text: "Started with zero coding background and the trainers never made me feel behind. The React projects in the last month were the same kind of work I do now at my job, which made interviews a lot less scary.",
    context: "Front-End Development, 2026 batch",
    company: "PixelForge Studios",
  },
  {
    id: "rev-002",
    name: "Arun K.",
    rating: 5,
    text: "What I liked most was that they were honest about timelines and fees upfront, no surprises later. The mock interviews before placement were tougher than my actual interview, which helped a lot.",
    context: "Back-End Development, 2026 batch",
    company: "Nexora Technologies",
  },
  {
    id: "rev-003",
    name: "Divya R.",
    rating: 4,
    text: "Good, structured course and the trainers actually answer questions instead of rushing to the next slide. Batch timings could be a bit more flexible for people working part-time, but overall a solid experience.",
    context: "Full-Stack Development, 2025 batch",
    company: "BrightPath Software Solutions",
  },
  {
    id: "rev-004",
    name: "Naveen P.",
    rating: 5,
    text: "The hands-on lab work made all the difference — by the time I finished the AWS modules I had actually broken and fixed things myself, not just watched a demo. Placement support stayed with me until I had an offer in hand.",
    context: "DevOps Engineer, 2025 batch",
    company: "Vertex Cloud Systems",
  },
];
