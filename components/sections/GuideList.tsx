import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { Guide } from "@/types";

interface GuideListProps {
  guides: Guide[];
  headingLevel?: "h2" | "h3";
}

export function GuideList({ guides, headingLevel: Heading = "h3" }: GuideListProps) {
  return (
    <ul className="divide-y divide-hair border-y border-line">
      {guides.map((guide, index) => (
        <li key={guide.id}>
          <Reveal delay={index * 0.06}>
            <Link
              href={`/guides/${guide.slug}`}
              className="group flex items-start justify-between gap-6 py-7"
            >
              <span>
                <Heading className="font-display text-xl font-extrabold text-fg transition-colors duration-300 group-hover:text-accent md:text-2xl">
                  {guide.title}
                </Heading>
                <span className="mt-2 block max-w-2xl text-[0.95rem] leading-relaxed text-mist">
                  {guide.description}
                </span>
              </span>
              <ArrowUpRight
                className="mt-1 h-5 w-5 shrink-0 text-soft transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                aria-hidden
              />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
