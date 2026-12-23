import type { Review } from "@/types";

/**
 * Reviews copied word for word from the academy's Google Business Profile.
 *
 * Empty on purpose: the review sections stay hidden until there is a real
 * review here, and visitors are sent to the Google listing instead. The cards
 * are labelled "Google Review", so never add text that is not on Google.
 *
 *   {
 *     id: "rev-001",
 *     name: "Name as shown on Google",
 *     rating: 5,
 *     text: "The review, unedited.",
 *     context: "Front-End Development, 2026 batch",
 *   },
 */
export const reviews: Review[] = [];
