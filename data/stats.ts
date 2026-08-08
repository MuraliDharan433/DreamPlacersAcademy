import { courses } from "@/data/courses";
import type { IconName } from "@/types";

/**
 * Single source of truth for the site's headline numbers, reused by the
 * hero's floating cards and the stats bar so a number is never hardcoded
 * twice and able to drift out of sync.
 *
 * `expertTrainers` and `studentRating` are placeholders — no real trainer
 * headcount or aggregate rating has been confirmed, and showing an invented
 * number here would be misleading advertising. Replace them with the real
 * figures (or remove those stats) before this goes live.
 */
export const stats = {
  studentsTrained: "1000+",
  studentsPlaced: "500+",
  hiringCompanies: "50+",
  coursesOffered: String(courses.length),
  /** ⚠️ Placeholder — replace with the real trainer count before launch. */
  expertTrainers: "20+",
  /** ⚠️ Placeholder — replace with a real aggregate rating before launch. */
  studentRating: "4.9/5",
};

export interface TrustStat {
  id: string;
  icon: IconName;
  value: string;
  label: string;
}

/** The 4-column stats bar shown directly under the hero. */
export const trustStats: TrustStat[] = [
  {
    id: "stat-001",
    icon: "users",
    value: stats.expertTrainers,
    label: "Expert Trainers",
  },
  {
    id: "stat-002",
    icon: "code",
    value: stats.coursesOffered,
    label: "Courses Offered",
  },
  {
    id: "stat-003",
    icon: "graduationCap",
    value: stats.studentsTrained,
    label: "Students Trained",
  },
  {
    id: "stat-004",
    icon: "briefcase",
    value: stats.studentsPlaced,
    label: "Placements",
  },
];
