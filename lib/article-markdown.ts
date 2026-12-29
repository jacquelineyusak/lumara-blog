import type { Post } from "./blog";
import { absoluteMarkdownLinks } from "./publication";
import { authorProfile } from "./site-url";

export function formatArticleMarkdown(post: Post, canonicalUrl: string) {
  return [
    `# ${post.title}`,
    "",
    `URL: ${canonicalUrl}`,
    `Author: ${post.author.name}, ${authorProfile.jobTitle} at Lumara (${authorProfile.url})`,
    `Published: ${post.date}`,
    ...(post.updated ? [`Updated: ${post.updated}`] : []),
    ...(post.sourcesChecked ? [`Official sources checked: ${post.sourcesChecked}`] : []),
    "",
    post.excerpt,
    "",
    absoluteMarkdownLinks(post.content.trim(), canonicalUrl),
  ].join("\n");
}
