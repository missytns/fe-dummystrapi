import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://stable-garden-bbf3498265.strapiapp.com/**"),
      new URL("https://stable-garden-bbf3498265.media.strapiapp.com/**"),
    ],
  },
};

export default nextConfig;
