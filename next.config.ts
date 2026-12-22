import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{
      source: "/docs/component/liquid-navbar",
      destination: "/docs/component/wavy-navbar",
      permanent: true,
    }];
  },
};

export default nextConfig;
