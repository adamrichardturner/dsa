import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-hosted in Docker: emit a minimal standalone server.
  output: "standalone",
  // lib/articles re-exports content from apps/api/src/content, so file tracing
  // and the bundler must start at the repository root.
  outputFileTracingRoot: path.join(__dirname, "../.."),
  turbopack: { root: path.join(__dirname, "../..") },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
