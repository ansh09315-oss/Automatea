"use client";

interface CalendlyEmbedProps {
  /** Calendly embed URL (with prefill query params). */
  src: string;
}

export function CalendlyEmbed({ src }: CalendlyEmbedProps) {
  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-[#34383F] bg-[#2A2D32]">
      <iframe
        title="AUTOMATEA Strategy Call Booking Calendar"
        src={src}
        className="h-[580px] w-full border-0 bg-white"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
}
