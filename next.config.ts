import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Considered CSP for a static-first marketing site. Next.js injects inline
// bootstrap scripts, so 'unsafe-inline' is required for scripts unless a
// nonce-based middleware is added later. Umami Cloud (cookieless analytics)
// is the only third-party origin.
const UMAMI = "https://cloud.umami.is";
const UMAMI_API = "https://gateway.umami.is"; // where the Cloud script sends events
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${UMAMI}${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' ${UMAMI} ${UMAMI_API}${isDev ? " ws:" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  // Allows a second, isolated build (e.g. for performance testing) alongside the dev server.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
