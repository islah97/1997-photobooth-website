import type { NextConfig } from "next";

// Photos uploaded in the booking admin live in the project's public "gallery" folder.
const photoHost = process.env.SUPABASE_URL;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: photoHost
      ? [new URL(`${photoHost.replace(/\/+$/, "")}/storage/v1/object/public/gallery/**`)]
      : [],
  },
  experimental: {
    // Renders app/global-not-found.tsx for unknown URLs, since the root layout sits under [lang].
    globalNotFound: true,
  },
  async redirects() {
    return [{ source: "/", destination: "/ms", permanent: false }];
  },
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
