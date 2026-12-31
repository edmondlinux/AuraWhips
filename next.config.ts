import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones on the home network use the dev server. Without this, Next.js blocks its
  // scripts for them, so nothing animates or responds. Has no effect on the live site.
  allowedDevOrigins: ["192.168.*.*"],
  images: { formats: ["image/webp"] },
};

export default nextConfig;
