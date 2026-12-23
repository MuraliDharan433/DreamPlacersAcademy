import { MessageCircle, Phone, Send } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { telHref, whatsappEnquiryHref } from "@/lib/utils";

const itemClass =
  "flex h-14 flex-1 items-center justify-center gap-2 text-sm font-semibold";

/** Phone-only bar that keeps the three ways to reach us under the thumb. */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgb(10_25_47/0.2)] md:hidden"
    >
      <a href={telHref(siteConfig.phone)} className={`${itemClass} text-ink`}>
        <Phone className="h-4 w-4 text-brand-600" aria-hidden />
        Call
      </a>
      <a
        href={whatsappEnquiryHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`${itemClass} border-x border-slate-200 text-ink`}
      >
        <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden />
        WhatsApp
      </a>
      <Link href="/contact" className={`${itemClass} bg-brand-600 text-white`}>
        <Send className="h-4 w-4" aria-hidden />
        Enquire
      </Link>
    </nav>
  );
}
