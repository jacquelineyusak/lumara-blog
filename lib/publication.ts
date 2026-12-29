import { remark } from "remark";
import remarkGfm from "remark-gfm";

export function publicationDate(value: string) {
  // Publication dates start at midnight in Bali.
  return new Date(`${value}T00:00:00+08:00`);
}

const markdown = remark().use(remarkGfm);

// Work on the Markdown source so HTML, the Markdown route and llms-full agree.
// Replace links from the end to preserve all other source offsets and formatting.
function deferLinks(content: string, scheduled: Set<string>) {
  const tree = markdown.parse(content);
  function visit(node: (typeof tree.children)[number]) {
    if (node.type === "link" && scheduled.has(node.url) && node.position) {
      const { start, end } = node.position;
      const first = node.children[0]?.position?.start.offset;
      const last = node.children.at(-1)?.position?.end.offset;
      const label = first === undefined || last === undefined ? "" : content.slice(first, last);
      content = content.slice(0, start.offset) + label + content.slice(end.offset);
    } else if ("children" in node) {
      node.children.toReversed().forEach(visit);
    }
  }
  tree.children.toReversed().forEach(visit);
  return content;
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
    ? { ...post, content: deferLinks(post.content, scheduled) }
    : post);
}
