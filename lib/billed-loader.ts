"use client";

import { BILLED_BREDDER } from "./billed-manifest";

// Loader til next/image. Sitet er statisk, så billederne skaleres ved build
// (scripts/gen-billeder.ts) i stedet for på en server. Der skaleres aldrig op.
export default function billedLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}): string {
  // Virker både for /img/navn.jpg og importerede /_next/static/media/navn.<hash>.png
  const navn = src.split("/").pop()?.split(".")[0] ?? "";
  const maks = BILLED_BREDDER[navn];
  if (!maks) return src;
  return `/img/opt/${navn}-${Math.min(width, maks)}.webp`;
}
