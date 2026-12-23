import type { Placement } from "@/types";

/**
 * Real placement outcomes, newest first.
 *
 * Empty on purpose: the homepage preview and the grid on /placements stay
 * hidden until there is a record here, then appear on their own. Add a student
 * only with their consent, and only with details you can show an offer for.
 * First name plus initial is a good default.
 *
 *   {
 *     id: "plc-001",
 *     studentName: "First name + initial",
 *     company: "Company that made the offer",
 *     role: "Job title on the offer",
 *     package: "₹0.0 LPA",
 *     courseSlug: "front-end-development",
 *     courseTitle: "Front-End Development",
 *     batch: "2026",
 *   },
 */
export const placements: Placement[] = [];
