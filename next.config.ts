import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "**.devtunnels.ms",
    "**.lhr.life",
    "**.loca.lt",
    "**.trycloudflare.com",
    "**.ngrok-free.app",
    "**.ngrok.io",
  ],
};

export default nextConfig;
