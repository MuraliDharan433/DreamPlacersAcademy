import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

export function Logo({ tone = "light", className }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/assets/Images/Cricle Logo Image.png"
        alt=""
        width={44}
        height={44}
        priority
        className="h-8 w-8 rounded-full object-cover ring-2 ring-brand-600 sm:h-10 sm:w-10"
      />
      <span
        className={cn(
          "font-display text-[0.9rem] font-semibold leading-tight tracking-tight sm:text-[1.05rem]",
          tone === "dark" ? "text-white" : "text-navy",
        )}
      >
        Dream Placers{" "}
        <span className={tone === "dark" ? "text-cyan-accent" : "text-brand-600"}>
          Academy
        </span>
      </span>
    </span>
  );
}
