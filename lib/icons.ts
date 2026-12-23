import {
  Binoculars,
  Briefcase,
  Clock,
  Code2,
  Compass,
  Crosshair,
  GraduationCap,
  IndianRupee,
  Lightbulb,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import type { IconMap } from "@/types";

/**
 * Content stores an icon *name* rather than a component, so the same records
 * can be served as JSON by the future API without losing their icon.
 */
export const iconMap: IconMap = {
  code: Code2,
  users: Users,
  briefcase: Briefcase,
  messageSquare: MessageSquare,
  compass: Compass,
  shieldCheck: ShieldCheck,
  rocket: Rocket,
  graduationCap: GraduationCap,
  rupee: IndianRupee,
  binoculars: Binoculars,
  lightbulb: Lightbulb,
  target: Crosshair,
  clock: Clock,
  wallet: Wallet,
};
