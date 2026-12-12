import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so Turbopack doesn't pick up
  // a lockfile in a parent directory (e.g. on the Hostinger build server).
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
