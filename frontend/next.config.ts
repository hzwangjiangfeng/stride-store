import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  redirects: async () => [
    { source: "/", destination: "/products", permanent: false },
  ],
};

export default nextConfig;
