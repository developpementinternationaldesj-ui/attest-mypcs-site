import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "attest-mypcs.com" },
    ],
  },
};

export default nextConfig;
