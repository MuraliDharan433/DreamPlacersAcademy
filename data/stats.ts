import { courses } from "@/data/courses";
import type { IconName } from "@/types";

/**
 * Single source of truth for the site's headline numbers, reused by the
 * stats bar and the Placements page so a number is never hardcoded
 * twice and able to drift out of sync.
 *
 * ⚠️ `studentsTrained` and `studentsPlaced` must be confirmed by the academy
 * against its own records before launch: the site invites students to check.
 * Only add a rating, trainer count or partner count once it can be shown to
 * someone who asks for proof.
 */
export const stats = {
  studentsTrained: "1000+",
  studentsPlaced: "500+",
  coursesOffered: String(courses.length),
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
    icon: "graduationCap",
    value: stats.studentsTrained,
    label: "Students trained",
  },
  {
    id: "stat-002",
    icon: "briefcase",
    value: stats.studentsPlaced,
    label: "Students placed",
  },
  {
    id: "stat-003",
    icon: "code",
    value: stats.coursesOffered,
    label: "Job-focused courses",
  },
  {
    id: "stat-004",
    icon: "users",
    value: "6 days",
    label: "Open every week, 9 AM to 8 PM",
  },
];
