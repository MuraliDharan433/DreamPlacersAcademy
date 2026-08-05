import { CalendarDays, Clock, Layers, MessageCircle, Signal, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { batchFormats } from "@/data/courses";
import { whatsappEnquiryHref } from "@/lib/utils";
import type { Course } from "@/types";

interface CourseGlanceCardProps {
  course: Course;
}

/**
 * Sticky summary rail. Keeps the key facts and the enquiry CTA on screen while
 * the visitor reads a long page — the single highest-intent element here.
 */
export function CourseGlanceCard({ course }: CourseGlanceCardProps) {
  const facts = [
    { icon: Clock, label: "Duration", value: course.duration },
    { icon: Signal, label: "Level", value: course.level },
    { icon: Layers, label: "Mode", value: course.mode },
    { icon: Tag, label: "Category", value: course.category },
  ];

  return (
    <aside className="lg:sticky lg:top-[calc(var(--nav-height)+2rem)]">
      <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[var(--shadow-lift)] md:p-8">
        <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
          Course at a glance
        </h2>

        <dl className="mt-6 divide-y divide-slate-100">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <dt className="flex items-center gap-2.5 text-sm text-slate-500">
                <fact.icon className="h-4 w-4 text-brand-600" aria-hidden />
                {fact.label}
              </dt>
              <dd className="text-sm font-semibold text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 rounded-2xl bg-slate-50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <CalendarDays className="h-4 w-4 text-brand-600" aria-hidden />
            Batch options
          </h3>
          <ul className="mt-3 space-y-2.5">
            {batchFormats.map((format) => (
              <li key={format.label} className="text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-ink">{format.label}</span>
                <br />
                {format.detail}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <Button href={`/contact?course=${course.slug}`} className="w-full">
            Enquire about fees
          </Button>
          <Button href={whatsappEnquiryHref} variant="secondary" className="w-full">
            <MessageCircle className="h-4 w-4" aria-hidden />
            WhatsApp us
          </Button>
        </div>

        <p className="mt-5 text-center text-xs leading-relaxed text-slate-500">
          Talk to a counsellor before you commit. We will tell you honestly
          whether this course fits your background.
        </p>
      </div>
    </aside>
  );
}
