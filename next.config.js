// @ts-check

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    // Posts are imported as text; lib/content.ts parses them.
    rules: { "*.mdx": { type: "text" } },
  },
  rewrites: async () => [
    {
      source: "/posts/test",
      destination: "/posts/get-started",
    },
  ],
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "cv.martondobos.com",
          },
        ],
        destination: "https://www.notion.so/Marton-Dobos-2a419cd7d9238095932ec81bcd225236",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
