import type { NextConfig } from "next";

const offline = process.env.PORTFOLIO_STATIC === "1";
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  trailingSlash: true,
  ...(offline
    ? { output: "export" as const, images: { unoptimized: true } }
    : {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Permissions-Policy", value: "microphone=(), camera=(), geolocation=()" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                {
                  key: "Content-Security-Policy",
                  value:
                    "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'",
                },
              ],
            },
          ];
        },
      }),
};
export default config;
