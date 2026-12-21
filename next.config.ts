import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// Dev tunnels (VS Code / devtunnels.ms) for testing on a phone. The tunnel sends
// Origin: localhost:3000 but x-forwarded-host: <id>-3000.<region>.devtunnels.ms,
// which Next's Server Actions CSRF check rejects unless both hosts are allowed.
// Only applied to `next dev`, so the deployed app keeps the strict default.
const DEV_TUNNEL_HOSTS = ["**.devtunnels.ms"];

export default function config(phase: string): NextConfig {
  const dev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    cacheComponents: true,
    partialPrefetching: true,
    ...(dev && {
      allowedDevOrigins: DEV_TUNNEL_HOSTS,
      experimental: {
        serverActions: { allowedOrigins: ["localhost:3000", ...DEV_TUNNEL_HOSTS] },
      },
    }),
  };
}
