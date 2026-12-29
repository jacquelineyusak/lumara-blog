import Image from "next/image";
import Link from "next/link";
import { CookiePreferencesButton } from "@/components/analytics-consent";
import type { Category, Post } from "@/lib/blog";

export function PageContainer({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`page-container ${className}`.trim()}>{children}</div>;
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`brand-logo${light ? " brand-logo--light" : ""}`} aria-label="Lumara Notes home">
      <Image src="/blog/lumara-logo.svg" alt="Lumara" width={960} height={144} unoptimized />
    </Link>
  );
}

export function Header({ currentPath }: { currentPath?: string }) {
  const navItems = [
    { label: "Notes", href: "/" },
    { label: "Foundations", href: "/foundations" },
    { label: "Tax & reporting", href: "/tax-and-reporting" },
    { label: "Compliance", href: "/compliance" },
  ];
  return (
    <header className="site-header">
      <PageContainer className="site-header__inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={currentPath === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="site-header__actions"><a className="header-note" href="https://lumara.id">Lumara.id ↗</a></div>
      </PageContainer>
    </header>
  );
}

export function CategoryNav({ categories, active }: { categories: Category[]; active?: string }) {
  return (
    <nav className="category-nav" aria-label="Browse topics">
      <span className="category-nav__label">Browse topics</span>
      {categories.map((category) => (
        <Link key={category.slug} href={category.routePath} aria-current={active === category.slug ? "page" : undefined}>
          {category.title}
        </Link>
      ))}
    </nav>
  );
}

export function BlogCard({ post, eager = false, heading: Heading = "h2" }: { post: Post; eager?: boolean; heading?: "h2" | "h3" }) {
  return (
    <article className="story-card">
      <Link href={post.routePath} className="story-card__image-link" aria-label={post.title}>
        <Image
          className="story-card__image"
          src={post.coverImage}
          alt=""
          width={1536}
          height={1024}
          sizes="(max-width: 600px) calc(100vw - 48px), (max-width: 860px) calc((100vw - 74px) / 2), (max-width: 1228px) calc((100vw - 100px) / 3), 376px"
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
        />
      </Link>
      <p className="eyebrow">{post.categoryTitle}</p>
      <Heading className="story-card__title"><Link href={post.routePath}>{post.title}</Link></Heading>
      <p className="story-date">{post.formattedDate} · {post.readingTime} min read</p>
      <p>{post.excerpt}</p>
      <Link className="text-link" href={post.routePath}>Read note <span aria-hidden="true">→</span></Link>
    </article>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <PageContainer>
        <div className="site-footer__top">
          <div className="site-footer__intro">
            <Logo light />
            <p>Bookkeeping, tax reporting, and business compliance for PT PMA companies, local businesses, and startups in Bali.</p>
            <a href="https://lumara.id">Visit Lumara.id ↗</a>
          </div>
          <div className="site-footer__links">
            <div>
              <p className="footer-label">Explore</p>
              <Link href="/posts">All notes</Link>
              <Link href="/foundations">Foundations</Link>
              <Link href="/tax-and-reporting">Tax &amp; reporting</Link>
              <Link href="/compliance">Compliance</Link>
              <a href="/blog/llms.txt">Text index</a>
            </div>
            <div>
              <p className="footer-label">Lumara</p>
              <a href="https://lumara.id/about">About Lumara</a>
              <a href="https://lumara.id/services">Services</a>
              <a href="https://lumara.id/contact">Contact</a>
              <CookiePreferencesButton />
            </div>
            <div>
              <p className="footer-label">Based in</p>
              <p>Bali, Indonesia</p>
              <p>We aim to reply within 24 hours.</p>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Lumara. All rights reserved.</p>
          <p>Practical notes for the work behind the work.</p>
        </div>
      </PageContainer>
    </footer>
  );
}
