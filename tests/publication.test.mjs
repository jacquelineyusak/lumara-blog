import assert from "node:assert/strict";
import test from "node:test";
import { absoluteMarkdownLinks, publishedPosts } from "../lib/publication.ts";

const first = { date: "2027-01-02", routePath: "/tax-and-reporting/property", content: "" };
const second = { date: "2027-01-09", routePath: "/foundations/construction", content: "" };
const source = {
  date: "2026-12-26",
  routePath: "/foundations/villa",
  content: "Track [**rent** and deposits](/blog/tax-and-reporting/property) and [job costs](/blog/foundations/construction).",
};

test("each article and its incoming links appear together at midnight in Bali", () => {
  const posts = [source, first, second];
  assert.deepEqual(publishedPosts(posts, new Date("2027-01-01T15:59:59Z")), [
    { ...source, content: "Track **rent** and deposits and job costs." },
  ]);
  assert.deepEqual(publishedPosts(posts, new Date("2027-01-01T16:00:00Z")), [
    { ...source, content: "Track [**rent** and deposits](/blog/tax-and-reporting/property) and job costs." },
    first,
  ]);
  assert.deepEqual(publishedPosts(posts, new Date("2027-01-08T16:00:00Z")), posts);
});

test("preserve unknown paths for the build check, as well as code samples and external links", () => {
  const content = [
    "[typo](/blog/tax-and-reporting/property-missing)",
    "[other site](https://example.com/blog/tax-and-reporting/property)",
    "`[sample](/blog/tax-and-reporting/property)`",
  ].join("\n");
  const now = new Date("2026-12-31T00:00:00Z");
  assert.equal(publishedPosts([{ ...source, content }, first], now)[0].content, content);
});

test("Markdown downloads resolve only live links, preserving labels, titles and code", () => {
  const content = [
    source.content,
    '[**/blog/posts**](/blog/posts "All guides") and [a section](</blog/posts#intro>)',
    "`[example](/blog/posts)` [other](https://example.com/blog/posts) [cdn](//example.com/)",
  ].join("\n");
  const [post] = publishedPosts([{ ...source, content }, first, second], new Date("2027-01-02T00:00:00Z"));
  assert.equal(absoluteMarkdownLinks(post.content, "https://lumara.id/blog/foundations/villa"), [
    "Track [**rent** and deposits](https://lumara.id/blog/tax-and-reporting/property) and job costs.",
    '[**/blog/posts**](https://lumara.id/blog/posts "All guides") and [a section](<https://lumara.id/blog/posts#intro>)',
    "`[example](/blog/posts)` [other](https://example.com/blog/posts) [cdn](//example.com/)",
  ].join("\n"));
});
