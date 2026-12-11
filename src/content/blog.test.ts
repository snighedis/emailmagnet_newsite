import { describe, expect, it } from "vitest";
import { blogPosts, getBlogPost, italianBlogPosts } from "@/content/blog";
import { hasItalianTwin, italianSlugs } from "@/i18n/slugs";

describe("Italian blog posts and the slug map", () => {
  it("publishes every Italian post with a slug-map row", () => {
    for (const post of italianBlogPosts) {
      expect(hasItalianTwin(`/blog/${post.slug}`), post.slug).toBe(true);
    }
  });

  it("has an Italian post behind every blog row of the slug map", () => {
    const rows = Object.keys(italianSlugs).filter((path) => path.startsWith("/blog/"));
    for (const row of rows) {
      expect(getBlogPost(row.slice("/blog/".length), "it"), row).toBeDefined();
    }
  });

  it("translates only posts that exist in English, with the same kind and the same questions", () => {
    for (const post of italianBlogPosts) {
      const english = blogPosts.find((candidate) => candidate.slug === post.slug);
      expect(english, post.slug).toBeDefined();
      expect(post.topic).toBe(english?.topic);
      expect(post.date).toBe(english?.date);
      expect(post.faq).toHaveLength(english?.faq.length ?? -1);
    }
  });

  it("states the same price ranges in both languages", () => {
    const it = getBlogPost("how-much-does-custom-software-cost", "it");
    const en = getBlogPost("how-much-does-custom-software-cost", "en");
    const answers = (post: typeof it) => post?.faq.map((item) => item.answer).join(" ") ?? "";
    for (const [figureIt, figureEn] of [
      ["1.200", "1,200"],
      ["6.500", "6,500"],
      ["16.000", "16,000"],
      ["250 €", "€250"],
    ]) {
      expect(answers(it)).toContain(figureIt);
      expect(answers(en)).toContain(figureEn);
    }
  });
});
