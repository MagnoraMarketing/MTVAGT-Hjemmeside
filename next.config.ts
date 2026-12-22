import type { NextConfig } from "next";
import { BILLED_STOERRELSER, ENHEDS_BREDDER } from "./lib/billed-stoerrelser";

// Statisk eksport til Cloudflare Pages (mappen out/).
// Redirects ligger i lib/redirects.ts, HTTP-headers i public/_headers.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./lib/billed-loader.ts",
    deviceSizes: ENHEDS_BREDDER,
    imageSizes: BILLED_STOERRELSER,
  },
};

export default nextConfig;
