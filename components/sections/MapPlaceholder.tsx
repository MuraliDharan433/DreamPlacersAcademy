import { MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/data/site";

const { address } = siteConfig;

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${address.line1}, ${address.line2}, ${address.city} ${address.pincode}`,
)}`;

/**
 * Phase 1 stands in for the embedded map. Swapping this for a Google Maps
 * iframe (or a Maps JS component) is a one-file change and keeps a third-party
 * script off the page until it is genuinely wired up.
 */
export function MapPlaceholder() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
      <div aria-hidden className="grid-lines-light absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/15 blur-[60px]"
      />

      <div className="relative flex h-64 flex-col items-center justify-center gap-4 px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-[0_10px_28px_-8px_rgb(37_99_235/0.7)]">
          <MapPin className="h-5 w-5" aria-hidden />
        </span>
        <p className="text-sm font-medium text-ink">
          {address.line2}, {address.city}
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-slate-50"
        >
          <Navigation className="h-3.5 w-3.5" aria-hidden />
          Get directions
        </a>
      </div>
    </div>
  );
}
