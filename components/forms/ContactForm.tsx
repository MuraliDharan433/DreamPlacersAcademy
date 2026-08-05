"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, fieldControlClass } from "@/components/forms/Field";
import { premiumEase } from "@/lib/motion";
import {
  emptyEnquiry,
  validateEnquiry,
  type EnquiryFormErrors,
  type EnquiryFormValues,
} from "@/lib/validation";
import type { Course } from "@/types";

interface ContactFormProps {
  courses: Pick<Course, "slug" | "title">[];
}

type Status = "idle" | "submitting" | "success";

/**
 * Phase 1: validates and simulates submission locally. `submitEnquiry` is the
 * single seam — replacing its body with a POST to /api/enquiries is the whole
 * migration, and no markup below changes.
 */
async function submitEnquiry(values: EnquiryFormValues): Promise<void> {
  console.info("Enquiry captured (Phase 1, not persisted):", values);
  await new Promise((resolve) => setTimeout(resolve, 900));
}

export function ContactForm({ courses }: ContactFormProps) {
  const searchParams = useSearchParams();
  const presetCourse = searchParams.get("course") ?? "";
  const isDemoIntent = searchParams.get("intent") === "demo";

  const [values, setValues] = useState<EnquiryFormValues>({
    ...emptyEnquiry,
    course: courses.some((course) => course.slug === presetCourse)
      ? presetCourse
      : "",
    message: isDemoIntent ? "I would like to book a free demo session." : "",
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
    await submitEnquiry(values);
    setStatus("success");
    setValues(emptyEnquiry);
  };

  const describedBy = (key: keyof EnquiryFormValues) =>
    errors[key] ? `${key}-error` : undefined;

  return (
    <div className="relative rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[var(--shadow-soft)] md:p-10">
      <AnimatePresence>
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: premiumEase }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 rounded-[2rem] bg-white/95 p-8 text-center backdrop-blur-sm"
            role="status"
          >
            <CheckCircle2 className="h-12 w-12 text-emerald-500" aria-hidden />
            <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
              Enquiry received
            </h3>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              A counsellor will call you within one working day. If it is
              urgent, WhatsApp us and we will respond sooner.
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setStatus("idle")}
            >
              Send another enquiry
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Full name" required error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy("name")}
              className={fieldControlClass}
            />
          </Field>

          <Field id="phone" label="Phone" required error={errors.phone}>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={values.phone}
              onChange={(event) => update("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={describedBy("phone")}
              className={fieldControlClass}
            />
          </Field>
        </div>

        <Field id="email" label="Email" required error={errors.email}>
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

        <Field
          id="course"
          label="Programme of interest"
          required
          error={errors.course}
        >
          <select
            id="course"
            name="course"
            value={values.course}
            onChange={(event) => update("course", event.target.value)}
            aria-invalid={Boolean(errors.course)}
            aria-describedby={describedBy("course")}
            className={fieldControlClass}
          >
            <option value="">Select a programme</option>
            {courses.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.title}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="message"
          label="Message"
          error={errors.message}
          hint="Optional. Tell us your background and what you are aiming for."
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="I am a final-year student looking to move into backend development…"
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("message")}
            className={`${fieldControlClass} resize-y`}
          />
        </Field>

        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="mt-2 w-full sm:w-auto sm:self-start"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden />
              Send enquiry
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
