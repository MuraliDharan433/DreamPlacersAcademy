"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, fieldControlClass } from "@/components/forms/Field";
import { premiumEase } from "@/lib/motion";
import { whatsappEnquiryHref } from "@/lib/utils";
import {
  emptyEnquiry,
  validateEnquiry,
  type EnquiryFormErrors,
  type EnquiryFormValues,
} from "@/lib/validation";
import type { Course } from "@/types";

interface ContactFormProps {
  courses: Pick<Course, "slug" | "title">[];
  /** Name, number and course only, for the callback form inside other pages. */
  compact?: boolean;
  /** Course slug to preselect when the URL does not name one. */
  defaultCourse?: string;
}

/** Lets someone enquire before they have picked a course. */
const UNDECIDED = "undecided";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Posts to the existing Formspree endpoint carried over from the old site,
 * using the same field names (`name`, `mobile`, `course`) so submissions keep
 * landing in the same inbox with no Formspree-side changes.
 *
 * This function is the only transport seam: swapping it for `POST /api/enquiries`
 * when the Node/Express backend lands leaves the rest of the component alone.
 */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjkazqlj";

async function submitEnquiry(
  values: EnquiryFormValues,
  courseTitle: string,
): Promise<void> {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: values.name,
      mobile: values.mobile,
      email: values.email || undefined,
      course: courseTitle,
      message: values.message || undefined,
    }),
  });

  if (!response.ok) {
    throw new Error(`Enquiry submission failed with status ${response.status}`);
  }
}

export function ContactForm({
  courses,
  compact = false,
  defaultCourse = "",
}: ContactFormProps) {
  const searchParams = useSearchParams();
  const presetCourse = searchParams.get("course") ?? defaultCourse;

  const [values, setValues] = useState<EnquiryFormValues>({
    ...emptyEnquiry,
    course: courses.some((course) => course.slug === presetCourse)
      ? presetCourse
      : "",
  });
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const update = <K extends keyof EnquiryFormValues>(
    key: K,
    value: EnquiryFormValues[K],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");

    try {
      const courseTitle =
        courses.find((course) => course.slug === values.course)?.title ??
        "Not sure yet, needs guidance";

      await submitEnquiry(values, courseTitle);
      setStatus("success");
      setValues(emptyEnquiry);
    } catch {
      setStatus("error");
    }
  };

  const describedBy = (key: keyof EnquiryFormValues) =>
    errors[key] ? `${key}-error` : undefined;

  return (
    <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-[var(--shadow-lift)] md:p-9">
      <AnimatePresence>
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: premiumEase }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 rounded-3xl bg-white/97 p-8 text-center backdrop-blur-sm"
            role="status"
          >
            <CheckCircle2 className="h-12 w-12 text-emerald-500" aria-hidden />
            <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Thank you — we&apos;ve got your details
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Our team will call you shortly to discuss the course, batch
              timings and fees. For a faster reply, message us on WhatsApp.
            </p>
            <Button variant="secondary" size="sm" onClick={() => setStatus("idle")}>
              Send another enquiry
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
        {compact ? "Request a call back" : "Share your details"}
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        {compact
          ? "Three details, and we will ring you."
          : "Tell us how to reach you and which course interests you."}
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-5">
        <Field id="name" label="Full Name" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={fieldControlClass}
          />
        </Field>

        <Field id="mobile" label="Contact Number" required error={errors.mobile}>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Enter your phone number"
            value={values.mobile}
            onChange={(event) => update("mobile", event.target.value)}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={describedBy("mobile")}
            className={fieldControlClass}
          />
        </Field>

        {compact ? null : (
          <Field
            id="email"
            label="Email"
            error={errors.email}
            hint="Optional — we will call you on the number above."
          >
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy("email")}
              className={fieldControlClass}
            />
          </Field>
        )}

        <Field id="course" label="Course of Interest" required error={errors.course}>
          <select
            id="course"
            name="course"
            value={values.course}
            onChange={(event) => update("course", event.target.value)}
            aria-invalid={Boolean(errors.course)}
            aria-describedby={describedBy("course")}
            className={fieldControlClass}
          >
            <option value="">Select a course</option>
            <option value={UNDECIDED}>Not sure yet, help me choose</option>
            {courses.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.title}
              </option>
            ))}
          </select>
        </Field>

        {compact ? null : (
          <Field
            id="message"
            label="Message"
            hint="Optional. Tell us your background and what you are aiming for."
          >
            <textarea
              id="message"
              name="message"
              rows={3}
              placeholder="I'm a final-year student looking to move into development…"
              value={values.message}
              onChange={(event) => update("message", event.target.value)}
              className={`${fieldControlClass} resize-y`}
            />
          </Field>
        )}

        {status === "error" ? (
          <p
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              Something went wrong sending your enquiry. Please try again, or{" "}
              <a
                href={whatsappEnquiryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-2"
              >
                message us on WhatsApp
              </a>
              .
            </span>
          </p>
        ) : null}

        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="mt-1 w-full"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden />
              Request a call back
            </>
          )}
        </Button>

        <p className="text-xs leading-relaxed text-slate-500">
          By submitting this form you agree to our{" "}
          <a href="/privacy" className="text-brand-600 underline-offset-4 hover:underline">
            Privacy Policy
          </a>
          . We never share your details with third parties.
        </p>
      </form>
    </div>
  );
}
