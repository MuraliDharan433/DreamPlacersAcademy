import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { MapPlaceholder } from "@/components/sections/MapPlaceholder";
import { createMetadata } from "@/lib/seo";
import { getCourses } from "@/lib/api";
import { siteConfig } from "@/data/site";
import { telHref, whatsappHref } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Book a free demo, ask about fees and batch timings, or visit our Guindy campus in Chennai.",
  path: "/contact",
});

export default async function ContactPage() {
  const courses = await getCourses();
  const { address } = siteConfig;

  const channels = [
    {
      icon: Phone,
      label: "Call us",
      value: siteConfig.phoneDisplay,
      href: telHref(siteConfig.phone),
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with a counsellor",
      href: whatsappHref(
        siteConfig.whatsapp,
        `Hi ${siteConfig.shortName}, I would like to know more about your courses.`,
      ),
    },
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to us before you commit to anything"
        description="Ask about fees, batch timings, placement records or whether the programme suits your background. A counsellor responds within one working day, usually sooner."
      />

      <Section size="compact">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div className="flex flex-col gap-10">
              <ul className="flex flex-col gap-3">
                {channels.map((channel, index) => (
                  <li key={channel.label}>
                    <Reveal delay={index * 0.08}>
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          channel.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors duration-300 hover:border-brand-200 hover:bg-brand-50/40"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                          <channel.icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span>
                          <span className="block text-xs uppercase tracking-[0.14em] text-slate-400">
                            {channel.label}
                          </span>
                          <span className="mt-0.5 block text-[0.95rem] font-medium text-ink">
                            {channel.value}
                          </span>
                        </span>
                      </a>
                    </Reveal>
                  </li>
                ))}
              </ul>

              <Reveal delay={0.24}>
                <address className="not-italic">
                  <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
                    Visit the campus
                  </h2>
                  <p className="mt-4 flex items-start gap-3 text-[0.95rem] leading-relaxed text-slate-600">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden
                    />
                    <span>
                      {address.line1}
                      <br />
                      {address.line2}
                      <br />
                      {address.city}, {address.state} {address.pincode}
                    </span>
                  </p>
                  <p className="mt-4 flex items-center gap-3 text-[0.95rem] text-slate-600">
                    <Clock className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                    {siteConfig.hours}
                  </p>
                </address>
              </Reveal>

              <Reveal delay={0.32}>
                <MapPlaceholder />
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <Suspense fallback={<FormSkeleton />}>
                <ContactForm
                  courses={courses.map(({ slug, title }) => ({ slug, title }))}
                />
              </Suspense>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}

function FormSkeleton() {
  return (
    <div
      aria-hidden
      className="h-[38rem] animate-pulse rounded-[2rem] border border-slate-200 bg-slate-50"
    />
  );
}
