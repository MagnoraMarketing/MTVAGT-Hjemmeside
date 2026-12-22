import { ydelser } from "../content/ydelser";

// Permanente redirects fra de gamle Joomla-stier til de nye. Skrives til
// public/_redirects (Cloudflare Pages) af scripts/gen-cloudflare.ts.
export const REDIRECTS: { fra: string; til: string }[] = [
  ...ydelser
    .filter((y) => y.gammelSlug)
    .map((y) => ({
      fra: `/vi-tilbyder/${y.gammelSlug}`,
      til: `/vi-tilbyder/${y.slug}`,
    })),
  { fra: "/om-mtvagt.html", til: "/om-mtvagt" },
  { fra: "/kontakt.html", til: "/kontakt" },
  { fra: "/ledige-stillinger.html", til: "/ledige-stillinger" },
  { fra: "/privatlivs-politik.html", til: "/privatlivs-politik" },
  // Gammel Joomla-billedsti for ISO-certifikatet → ny /docs-sti
  {
    fra: "/images/ISO_Certificat_MT_Vagt.pdf",
    til: "/docs/ISO_Certificat_MT_Vagt.pdf",
  },
];
