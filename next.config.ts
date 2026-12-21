import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Temporary for mobile testing on LAN PLEASE REMOVE before release
module.exports = {
  allowedDevOrigins: ['192.168.1.209'],
}


export default nextConfig;

