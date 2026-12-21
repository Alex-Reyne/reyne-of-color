import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Gallery artwork is uploaded to and served from Sanity's CDN.
    remotePatterns: [{protocol: "https", hostname: "cdn.sanity.io"}],
  },
  compiler: {
    // Enables the SWC transform for styled-components (better SSR output,
    // readable class names in dev, no extra Babel config required).
    styledComponents: true,
  },
};

export default nextConfig;
