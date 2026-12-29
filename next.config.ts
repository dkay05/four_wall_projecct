import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The development badge covered the first hero slide button.
  devIndicators: false,
  // Lets phones on the same Wi-Fi run the dev site fully, animations included.
  allowedDevOrigins: ["192.168.*.*"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
