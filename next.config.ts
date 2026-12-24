import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/work-experience",
        destination: "/work",
        permanent: true,
      },
      // Old ID-based blog URLs -> descriptive slugs.
      ...[
        ["CC5N8T", "convention-over-configuration-in-flutter"],
        ["ET6R4P", "etag-and-cache-control"],
        ["FT4C3Y", "factory-pattern-in-flutter"],
        ["FL3RN2", "how-i-learnt-flutter"],
        ["AP1G7Z", "how-to-prepare-for-gsoc-from-my-experience"],
        ["JS5N8X", "json-serialization-in-flutter"],
        ["SG6T1W", "singleton-pattern-and-get-it-in-flutter"],
        ["CW8V2K", "the-copywith-null-problem"],
        ["DR7Y2M", "the-dry-principle-in-flutter"],
        ["KS3P9D", "the-kiss-principle-in-flutter"],
        ["SL4D6N", "the-solid-principles-in-flutter"],
      ].map(([id, slug]) => ({
        source: `/blog/${id}`,
        destination: `/blog/${slug}`,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Link",
            value: '</llms.txt>; rel="describedby"; type="text/markdown"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
