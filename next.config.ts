import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/varsha", destination: "/varsha/index.html" },
      // 3D cities: static files on the Mac, see ~/personal/apps/urbn3d-cities
      { source: "/cities", destination: "https://pages.pavandongare.com/cities" },
      { source: "/cities/:path*", destination: "https://pages.pavandongare.com/cities/:path*" },
    ];
  },
};

export default nextConfig;
