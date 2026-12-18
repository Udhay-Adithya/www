import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";

function legacyBlogRedirects() {
  const blogDir = path.join(process.cwd(), "src/content/blog");
  if (!fs.existsSync(blogDir)) return [];

  return fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith(".mdx"))
    .flatMap((file) => {
      const { data } = matter(
        fs.readFileSync(path.join(blogDir, file), "utf8")
      );
      if (!data.id || !data.title) return [];

      const slug = new GithubSlugger().slug(data.title);
      if (!slug || slug === data.id) return [];

      return [
        {
          source: `/blog/${data.id}`,
          destination: `/blog/${slug}`,
          permanent: true,
        },
      ];
    });
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return legacyBlogRedirects();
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
