import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

/** Real logo beside the name in gold capitals, per the brand sheet. Never stretch it. */
export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-2.5 sm:gap-3", className)}>
      <Image
        src="/assets/Images/Cricle Logo Image.png"
        alt=""
        width={48}
        height={48}
        priority
        className="h-11 w-11 sm:h-12 sm:w-12"
      />
      <span className="font-display text-[0.8rem] font-extrabold uppercase leading-[1.15] tracking-[0.04em] text-accent sm:text-[0.9rem]">
        Dream Placers{" "}
        <br />
        Academy
      </span>
    </span>
  );
}
