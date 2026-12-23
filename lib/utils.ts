import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig, whatsappMessage } from "@/data/site";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/\s/g, "")}`;
}

export function whatsappHref(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * The single WhatsApp enquiry link used by every CTA on the site, so the
 * prefilled message stays identical everywhere.
 */
export const whatsappEnquiryHref = whatsappHref(
  siteConfig.whatsapp,
  whatsappMessage,
);

/** WhatsApp link that names the course, so the first reply can be specific. */
export function courseWhatsappHref(courseTitle: string): string {
  return whatsappHref(
    siteConfig.whatsapp,
    `Hello Dream Placers Academy, I'm interested in the ${courseTitle} course. Please share the fee and batch timings.`,
  );
}

/** Splits a heading into words so each can be revealed independently. */
export function splitWords(text: string): string[] {
  return text.split(" ").filter(Boolean);
}

/** Joins the address into a single line, skipping any unset part. */
export function formatAddress(): string {
  const { line1, line2, city, state, pincode } = siteConfig.address;
  return [line1, line2, city, state, pincode].filter(Boolean).join(", ");
}
