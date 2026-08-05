"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { premiumEase } from "@/lib/motion";
import { primaryNav, siteConfig } from "@/data/site";
import { telHref, whatsappEnquiryHref } from "@/lib/utils";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-[60] bg-white lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: premiumEase }}
        >
          <div className="container-px mx-auto flex h-[var(--nav-height)] items-center justify-between">
            <Logo />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-ink"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="container-px mx-auto flex h-[calc(100dvh-var(--nav-height))] flex-col justify-between pb-10 pt-6"
          >
            <ul className="flex flex-col">
              {primaryNav.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.06 + index * 0.04,
                    ease: premiumEase,
                  }}
                  className="border-b border-slate-100"
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="block py-4 font-display text-2xl font-medium tracking-tight text-ink"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col gap-3">
              <Button href={whatsappEnquiryHref} size="lg" className="w-full">
                Start Your Journey
              </Button>
              <Button
                href={telHref(siteConfig.phone)}
                variant="secondary"
                size="lg"
                className="w-full"
              >
                Call {siteConfig.phoneDisplay}
              </Button>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
