import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages are still prerendered at build; only the API key routes (src/app/api/v1/keys, /prices) run on the server.
};

export default nextConfig;
