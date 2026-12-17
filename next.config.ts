import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    // Enables the SWC transform for styled-components (better SSR output,
    // readable class names in dev, no extra Babel config required).
    styledComponents: true,
  },
};

export default nextConfig;
