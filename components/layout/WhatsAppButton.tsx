"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappEnquiryHref } from "@/lib/utils";
import { premiumEase } from "@/lib/motion";

/** Persistent enquiry affordance on larger screens; phones get MobileActionBar instead. */
export function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappEnquiryHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5, ease: premiumEase }}
      whileHover={{ y: -3 }}
      className="fixed bottom-6 right-5 z-40 hidden items-center gap-2 rounded-full bg-emerald-500 px-4 py-3.5 text-sm font-medium text-white shadow-[0_12px_32px_-8px_rgb(16_185_129/0.7)] transition-colors hover:bg-emerald-600 md:bottom-8 md:right-8 md:flex"
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
