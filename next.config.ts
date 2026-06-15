import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async rewrites() {
    return [
      {
        source: "/reset-password.html",
        destination: "/auth/reset-password",
      },
    ];
  },
};

export default nextConfig;
