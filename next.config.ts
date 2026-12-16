import type { NextConfig } from "next";

// Old WordPress URLs → new routes (permanent 308 redirects keep search rankings).
const legacyRedirects: [string, string][] = [
  ["/story", "/about"],
  ["/legal-compliance", "/about/legal"],
  ["/testimonials", "/about/testimonials"],
  ["/bcd31-portfolio-single", "/construction/real-estate"],
  ["/sample-page", "/construction/consulting"],
  ["/maintenance-plans", "/construction/maintenance"],
  ["/houhold-and-office", "/import/home-office"],
  ["/contact-us", "/contact"],
  ["/blog", "/news"],
  ["/category/:slug*", "/news"],
  ["/author/:slug*", "/news"],
  ["/dika-general-trading", "/news/dika-general-trading"],
  ["/audi-q5-2024-e-tron", "/import/vehicles/audi-q5-e-tron-2024"],
  ["/l-shaped-sofa", "/import/home-office/l-shaped-sofa"],
  ["/maple-queen-size-bed", "/import/home-office/maple-queen-size-bed"],
  ["/table", "/import/home-office/coffee-table-metal-frame"],
  ["/chair-one", "/import/home-office/multi-task-chair"],
  ["/ikea-low-chair", "/import/home-office/ikea-low-chair"],
  ["/coolbaby-10-ft-offset-umbrella", "/import/home-office/coolbaby-offset-umbrella"],
  ["/air-bed", "/import/home-office/dura-beam-air-mattress"],
  ["/water-pressure", "/import/home-office/ford-electric-washer"],
  ["/fountain-accessory", "/import/home-office/fountain-water-pump"],
];

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
