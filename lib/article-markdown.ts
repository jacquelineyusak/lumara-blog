import type { Post } from "./blog";
import { authorUrl } from "./site-url";

export function formatArticleMarkdown(post: Post, canonicalUrl: string) {
  return [
    `# ${post.title}`,
    "",
    `URL: ${canonicalUrl}`,
    `Author: ${post.author.name} (${authorUrl})`,
    `Published: ${post.date}`,
    ...(post.updated && post.updated !== post.date ? [`Updated: ${post.updated}`] : []),
    ...(post.sourcesChecked ? [`Official sources checked: ${post.sourcesChecked}`] : []),
    "",
    post.content.trim(),
  ].join("\n");
}
