import type { NextConfig } from "next";

const mediaUrlValue = process.env.MEDIA_URL;

if (!mediaUrlValue) {
  throw new Error("MEDIA_URL environment variable is required");
}

const mediaUrl = new URL(process.env.MEDIA_URL || "");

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
  images: {
    dangerouslyAllowLocalIP: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: mediaUrl.protocol.replace(":", "") as "http" | "https",
        hostname: mediaUrl.hostname,
        port: mediaUrl.port,
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
