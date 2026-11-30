import { formatArticleMarkdown } from "@/lib/article-markdown";
import { getAllPosts, getPostByCategoryAndSlug, getPostBySlug, siteUrl } from "@/lib/blog";

export const dynamic = "force-static";
export const revalidate = 3600;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ category: post.categorySlug ?? "posts", slug: post.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const post = category === "posts" ? getPostBySlug(slug) : getPostByCategoryAndSlug(category, slug);
  if (!post) return new Response("Not found", { status: 404 });

  const canonicalUrl = `${siteUrl()}${post.routePath}`;
  return new Response(`${formatArticleMarkdown(post, canonicalUrl)}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${canonicalUrl}>; rel="canonical"`,
      "X-Robots-Tag": "noindex, follow",
    },
  });
}
