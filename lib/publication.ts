import { remark } from "remark";
import remarkGfm from "remark-gfm";

export function publicationDate(value: string) {
  // Publication dates start at midnight in Bali.
  return new Date(`${value}T00:00:00+08:00`);
}

const markdown = remark().use(remarkGfm);

// Work backwards so source offsets stay valid and code examples stay untouched.
function rewriteLinks(content: string, options: { scheduled?: Set<string>; origin?: string }) {
  const tree = markdown.parse(content);
  function visit(node: (typeof tree.children)[number]) {
    if (node.type === "link" && node.position) {
      const { start, end } = node.position;
      if (start.offset === undefined || end.offset === undefined) return;
      const first = node.children[0]?.position?.start.offset;
      const last = node.children.at(-1)?.position?.end.offset;
      if (options.scheduled?.has(node.url)) {
        const label = first === undefined || last === undefined ? "" : content.slice(first, last);
        content = content.slice(0, start.offset) + label + content.slice(end.offset);
      } else if (options.origin && node.url.startsWith("/") && !node.url.startsWith("//")) {
        // Insert only the origin, preserving any title and the original URL escaping.
        const pathStart = content.indexOf("/", last ?? start.offset);
        if (pathStart !== -1 && pathStart < end.offset) {
          content = content.slice(0, pathStart) + options.origin + content.slice(pathStart);
        }
      }
    } else if ("children" in node) {
      node.children.toReversed().forEach(visit);
    }
  }
  tree.children.toReversed().forEach(visit);
  return content;
}

export function absoluteMarkdownLinks(content: string, canonicalUrl: string) {
  return rewriteLinks(content, { origin: new URL(canonicalUrl).origin });
}

export function publishedPosts<T extends { date: string; routePath: string; content: string }>(posts: T[], now = new Date()) {
  const scheduled = new Set<string>();
  const live = posts.filter((post) => {
    const date = publicationDate(post.date);
    if (date > now) scheduled.add(`/blog${post.routePath}`);
    return date <= now;
  });
  // Unknown paths must stay visible to the broken-link check.
  const paths = [...scheduled];
  return live.map((post) => paths.some((path) => post.content.includes(path))
    ? { ...post, content: rewriteLinks(post.content, { scheduled }) }
    : post);
}
