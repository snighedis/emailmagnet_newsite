import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Locale } from "@/i18n/config";

/**
 * What a post sells after it is read: the studio's consulting (the Italian
 * funnel) or EmailMagnet (the product guides). It picks the post's call to
 * action, its related posts and whether the EmailMagnet lead magnet shows.
 */
export type BlogTopic = "studio" | "emailmagnet";

export type BlogPost = {
  /** ALWAYS the English slug: the file name, and the key of the slug map row. */
  slug: string;
  lang: Locale;
  topic: BlogTopic;
  title: string;
  description: string;
  date: string;
  updated: string;
  author: string;
  tags: string[];
  featuredImage?: string;
  featuredImageAlt?: string;
  featuredImageCredit?: { name: string; href: string };
  /** Questions answered under the article, also declared as FAQPage. */
  faq: Array<{ question: string; answer: string }>;
  readingTime: string;
  body: string;
};

/**
 * English posts are `src/content/blog/<slug>.mdx`. An Italian translation is
 * `src/content/blog/it/<english slug>.mdx`, and is published only with its row
 * in src/i18n/slugs.ts (`/blog/<english slug>` -> `/blog/<italian slug>`), the
 * single source of truth for which pages exist in Italian. A test keeps the
 * files and the rows in step.
 */
// Two literal paths, not a lookup by locale: the build traces the files these
// reads touch, and a path it cannot resolve makes it trace the whole project.
const englishDirectory = path.join(process.cwd(), "src/content/blog");
const italianDirectory = path.join(process.cwd(), "src/content/blog/it");

function directoryFor(lang: Locale) {
  return lang === "it" ? italianDirectory : englishDirectory;
}

function getPostSlugs(lang: Locale) {
  const directory = directoryFor(lang);
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

function formatReadingTime(minutes: number, lang: Locale) {
  const rounded = Math.max(1, Math.ceil(minutes));
  return lang === "it" ? `${rounded} min di lettura` : `${rounded} min read`;
}

function readFaq(value: unknown): BlogPost["faq"] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => ({ question: String(item.question), answer: String(item.answer) }));
}

function readBlogPost(slug: string, lang: Locale): BlogPost {
  const fullPath = path.join(directoryFor(lang), `${slug}.mdx`);
  const file = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(file);

  return {
    slug,
    lang,
    topic: data.topic === "studio" ? "studio" : "emailmagnet",
    title: String(data.title),
    description: String(data.description),
    date: String(data.date),
    updated: String(data.updated ?? data.date),
    author: String(data.author ?? "Nicola Orlandi"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featuredImage: data.featuredImage ? String(data.featuredImage) : undefined,
    featuredImageAlt: data.featuredImageAlt ? String(data.featuredImageAlt) : undefined,
    featuredImageCredit: data.featuredImageCredit
      ? { name: String(data.featuredImageCredit.name), href: String(data.featuredImageCredit.href) }
      : undefined,
    faq: readFaq(data.faq),
    readingTime: formatReadingTime(readingTime(content).minutes, lang),
    body: content,
  };
}

function readPosts(lang: Locale): BlogPost[] {
  return getPostSlugs(lang)
    .map((slug) => readBlogPost(slug, lang))
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

/** The English posts: the whole blog. */
export const blogPosts: BlogPost[] = readPosts("en");

/** The Italian translations, each the twin of an English post with the same slug. */
export const italianBlogPosts: BlogPost[] = readPosts("it");

for (const post of italianBlogPosts) {
  if (!blogPosts.some((english) => english.slug === post.slug)) {
    throw new Error(`Italian blog post "${post.slug}" has no English post with the same file name.`);
  }
}

export function getBlogPosts(lang: Locale = "en"): BlogPost[] {
  return lang === "it" ? italianBlogPosts : blogPosts;
}

export function getBlogPost(slug: string, lang: Locale = "en") {
  return getBlogPosts(lang).find((post) => post.slug === slug);
}
