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
        className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-600"
      />
      <span
        className={cn(
          "text-[1.05rem] font-bold leading-tight tracking-tight",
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
