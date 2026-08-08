interface CourseImageOverlayProps {
  title: string;
  /** 1-2 tags shown on the image itself — the concrete detail that tells two
   * courses sharing the same category illustration apart at a glance. */
  tags: string[];
  size?: "card" | "hero";
}

/**
 * Sits on top of a course's background illustration. Several courses in the
 * same category currently share one illustration (e.g. all four testing
 * courses), so without this every card in a category looks identical. The
 * title + tags are the part that's actually unique per course.
 */
export function CourseImageOverlay({
  title,
  tags,
  size = "card",
}: CourseImageOverlayProps) {
  const isHero = size === "hero";

  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy/90 via-navy/35 to-transparent"
      />
      <div className={isHero ? "relative p-7 md:p-8" : "relative p-5"}>
        {tags.length > 0 ? (
          <ul className="mb-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        <p
          className={
            isHero
              ? "font-display text-2xl font-semibold leading-tight text-white md:text-3xl"
              : "font-display text-lg font-semibold leading-tight text-white"
          }
        >
          {title}
        </p>
      </div>
    </div>
  );
}
