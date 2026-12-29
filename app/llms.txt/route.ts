import { getAllPosts, getCategories, siteUrl, type Post } from "@/lib/blog";
import { authorProfile } from "@/lib/site-url";
import { worksheets } from "@/lib/worksheets";

export function GET() {
  const base = siteUrl();
  const posts = getAllPosts();
  const categories = getCategories();
  const postsByRoute = new Map(posts.map((post) => [post.routePath, post]));
  const featured = categories.flatMap((category) => category.featured
    .map((slug) => postsByRoute.get(`${category.routePath}/${slug}`))
    .filter((post) => post !== undefined));
  const featuredRoutes = new Set(featured.map((post) => post.routePath));
  const articleLink = (post: Post) => `- [${post.title}](${base}${post.routePath}): ${post.excerpt}`;
  const lines = [
    "# Lumara Notes",
    "",
    "> Bookkeeping, tax reporting and compliance guides for PT PMAs and local businesses in Bali, Indonesia. Published by Lumara (PT Lumara Karya Nusantara).",
    "",
    "## Business and author",
    `- [${authorProfile.name}, ${authorProfile.jobTitle}](${authorProfile.url})`,
    "- [Services and current starting prices](https://lumara.id/services)",
    "- [PT PMA accounting in Bali](https://lumara.id/pt-pma-accounting-bali)",
    "- [Accounting for local businesses in Bali](https://lumara.id/local-business-accounting-bali)",
    "- [Service scope and billing questions](https://lumara.id/faq)",
    "- [Contact Lumara](https://lumara.id/contact)",
    ...(featured.length ? ["", "## Where to start", ...featured.map(articleLink)] : []),
    "",
    "## Articles",
    ...posts.filter((post) => !featuredRoutes.has(post.routePath)).map(articleLink),
    "",
    "## Excel worksheets",
    ...worksheets.map(({ title, guide, file, action }) =>
      `- [${title}](${base}/worksheets/${file}) — [${action}](${base}${guide})`),
    "",
    "## Feeds",
    `- [Sitemap](${base}/sitemap.xml)`,
    `- [RSS](${base}/feed.xml)`,
    `- [Full article text](${base}/llms-full.txt)`,
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
