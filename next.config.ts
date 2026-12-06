
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "luwjscduuigzmnlexkhs.supabase.co",
        pathname: "/storage/v1/object/public/project-media/**",
      },
    ],
  },
};

export default nextConfig;
