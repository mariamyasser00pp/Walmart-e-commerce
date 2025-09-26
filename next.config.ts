import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ecommerce.routemisr.com",
        pathname: "**", // ✅ بيقبل أي مسار
      },
    ],
  },
};

export default nextConfig;
