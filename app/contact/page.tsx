import { Suspense } from "react";
import { Clock, Instagram, Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { MapPlaceholder } from "@/components/sections/MapPlaceholder";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { getCourses } from "@/lib/api";
import { mapsUrl, siteConfig } from "@/data/site";
import { telHref, whatsappEnquiryHref } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Dream Placers Academy in Chennai — call, WhatsApp or email us about courses, batch timings and fees, or visit our Santhospuram campus.",
  path: "/contact",
});

const socialIcons = {
  Instagram,
  WhatsApp: MessageCircle,
  Facebook,
} as const;

export default async function ContactPage() {
  const courses = await getCourses();
  const { address } = siteConfig;

  const channels = [
    {
      icon: Phone,
      label: "Phone Number",
      value: siteConfig.phoneDisplay,
      href: telHref(siteConfig.phone),
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with our team",
      href: whatsappEnquiryHref,
    },
    {
      icon: Mail,
      label: "E-Mail",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Reach Out"
        title="Get In Touch"
        description="Get in touch with Dream Placers Academy to start your IT career journey. Our team is always ready to guide, support, and help you achieve your professional goals."
      />

      <Section size="compact">
        <Container>
          {/* min-w-0 on both columns: without it the long email address sets a
              min-content width wider than a phone viewport. */}
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div className="flex min-w-0 flex-col gap-10">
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
                        className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 transition-colors duration-300 hover:border-brand-200 hover:bg-brand-50"
                      >
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                          <channel.icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm text-slate-500">
                            {channel.label}
                          </span>
                          <span className="mt-0.5 block break-all font-semibold text-navy">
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
                    Visit our campus
                  </h2>
                  <p className="mt-4 flex items-start gap-3 text-[0.95rem] leading-relaxed text-slate-600">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-brand-600"
                      aria-hidden
                    />
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brand-600"
                    >
                      {address.line1}
                      <br />
                      {address.line2}
                      <br />
                      {address.city}, {address.state}
                    </a>
                  </p>
                  <p className="mt-4 flex items-center gap-3 text-[0.95rem] text-slate-600">
                    <Clock className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                    {siteConfig.hours}
                  </p>
                </address>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="border-t border-slate-200 pt-8">
                  <h2 className="text-sm font-semibold text-ink">Follow us</h2>
                  <ul className="mt-4 flex gap-3">
                    {siteConfig.socials.map((social) => {
                      const Icon =
                        socialIcons[social.label as keyof typeof socialIcons];

                      return (
                        <li key={social.label}>
                          <a
                            href={social.href}
                            target={social.href.startsWith("http") ? "_blank" : undefined}
                            rel={
                              social.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            aria-label={`${siteConfig.name} on ${social.label}`}
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-600 hover:bg-brand-100"
                          >
                            <Icon className="h-5 w-5" aria-hidden />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.36}>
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ),
        }}
      />
    </>
  );
}

function FormSkeleton() {
  return (
    <div
      aria-hidden
      className="h-[42rem] animate-pulse rounded-3xl border border-slate-200 bg-slate-50"
    />
  );
}
