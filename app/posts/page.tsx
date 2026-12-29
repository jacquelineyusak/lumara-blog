import Link from "next/link";
import { Download } from "lucide-react";
import { BlogCard, CategoryNav, Header, PageContainer, SiteFooter } from "@/components/blog-ui";
import { getAllPosts, getCategories } from "@/lib/blog";
import { pageMetadata } from "@/lib/metadata";
import { worksheets } from "@/lib/worksheets";

export const metadata = pageMetadata(
  "Bali Business Guides and Excel Worksheets",
  "Browse Lumara’s bookkeeping, tax and compliance guides. Download Excel worksheets for villa payouts, LKPM, accounting quotes and company records.",
  "/posts",
);

export const revalidate = 3600;

export default function PostsPage() {
  const posts = getAllPosts();
  return (
    <>
      <Header currentPath="/posts" />
      <main id="main-content">
        <PageContainer>
          <header className="page-heading">
            <p className="eyebrow">Lumara Notes</p>
            <h1>Bali business <em>guides and worksheets.</em></h1>
            <p>Start with a worked example or browse <a href="#guides">all guides</a> on bookkeeping, Indonesian tax and company compliance.</p>
          </header>
          <CategoryNav categories={getCategories()} />
          <section className="topic-guides" aria-labelledby="worksheets">
            <h2 id="worksheets">Excel worksheets</h2>
            <ul>
              {worksheets.map(({ title, file, guide, action }) => (
                <li key={file}>
                  <h3>{title}</h3>
                  <p><Link href={guide}>{action}</Link></p>
                  <a href={`/blog/worksheets/${file}`} download aria-label={`Download ${title} (Excel)`}>
                    <Download size={16} aria-hidden="true" /> Download Excel
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <section className="category-stories" aria-labelledby="guides">
            <h2 id="guides">All guides</h2>
            <div className="story-grid">
              {posts.map((post) => <BlogCard key={post.routePath} post={post} heading="h3" />)}
            </div>
          </section>
        </PageContainer>
      </main>
      <SiteFooter />
    </>
  );
}
