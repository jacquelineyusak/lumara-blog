import { formatArticleMarkdown } from "@/lib/article-markdown";
import { getAllPosts, siteUrl } from "@/lib/blog";

export function GET() {
  const base = siteUrl();
  const content = getAllPosts().map((post) => formatArticleMarkdown(post, `${base}${post.routePath}`)).join("\n\n---\n\n");
  return new Response(`# Lumara Notes\n\n${content}`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
