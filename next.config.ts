import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/varsha", destination: "/varsha/index.html" }];
  },
};

export default nextConfig;
