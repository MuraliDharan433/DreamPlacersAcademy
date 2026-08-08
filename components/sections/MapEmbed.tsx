import { MapPin, Navigation } from "lucide-react";
import { mapEmbedSrc, mapsUrl, siteConfig } from "@/data/site";

const { address } = siteConfig;

/**
 * Live Google Maps embed, pinned to the real Dream Placers Academy listing
 * (Google Business Profile place ID baked into `mapEmbedSrc`).
 */
export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
        <iframe
          title={`${siteConfig.name} location map`}
          src={mapEmbedSrc}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2.5 text-sm text-slate-600">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
          {address.line2}, {address.city}
        </p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-slate-50"
        >
          <Navigation className="h-3.5 w-3.5" aria-hidden />
          Get directions
        </a>
      </div>
    </div>
  );
}
