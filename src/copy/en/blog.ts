import { defaultAuthor } from "@/data/authors";

/**
 * The blog's own words: the index and the chrome around every post (byline,
 * contents, author, calls to action). The posts themselves are MDX files in
 * src/content/blog, the Italian ones in src/content/blog/it.
 *
 * The blog holds two kinds of post (BlogTopic): the studio's articles for small
 * businesses, which end on the hours count, and the EmailMagnet guides, which
 * end on the extension. Only the studio's articles are translated so far.
 */
export const blog = {
  index: {
    meta: {
      title: "Blog: custom software and EmailMagnet guides",
      description:
        "Articles from Dentoku Dev on custom software for small businesses, and guides to EmailMagnet, email extraction workflows and responsible outreach.",
    },
    breadcrumb: "Blog",
    title: ["Guides and", "articles."],
    standfirst:
      "Practical articles on custom software for small businesses, and on EmailMagnet, email extraction and responsible outreach, written by the studio that builds them.",
    primaryCta: "Read the latest article",
    secondaryCta: { label: "EmailMagnet docs", href: "/docs" },
    allArticles: "All articles",
    help: {
      title: "Need help after reading?",
      lead: "Ask us about EmailMagnet workflows, billing, integrations or support.",
      linksTitle: "Start with the main resources",
      linksLabel: "Blog related resources",
      links: [
        { label: "EmailMagnet product page", href: "/emailmagnet" },
        { label: "EmailMagnet docs", href: "/docs" },
        { label: "FAQ", href: "/faq" },
        { label: "Dentoku Dev overview", href: "/overview" },
      ],
    },
  },

  post: {
    notFound: {
      title: "Blog post not found",
      description: "The requested blog post could not be found.",
    },
    allArticles: "All articles",
    by: "By",
    published: "Published",
    updated: "updated",
    tocLabel: "Table of contents",
    tocTitle: "On this page",
    faqTitle: "Frequently asked questions",
    coverCredit: { label: "Photo:", source: "on Pexels." },
    author: {
      writtenBy: "Written by",
      role: defaultAuthor.role,
      bio: defaultAuthor.bio,
      link: "More about the founder",
    },
    continueReading: "Continue reading",
    resourcesTitle: "Related resources",
    resourcesLabel: "Related Dentoku Dev pages",
    showcase: {
      title: "More from the studio",
      caption: "We build, publish and maintain our products ourselves.",
    },
    // What each kind of post offers at its side and under it.
    topics: {
      studio: {
        cta: {
          title: "How many hours a month does this job cost you?",
          label: "Count your hours",
          href: "/#brief",
        },
        resources: [
          { label: "AI consulting for small businesses", href: "/ai-consulting" },
          { label: "Custom quote software", href: "/quote-software" },
          { label: "A software house in Milan", href: "/software-house-milan" },
          { label: "Write to us", href: "/contact" },
        ],
      },
      emailmagnet: {
        cta: {
          title: "Build your next lead list while you browse.",
          label: "Try EmailMagnet free",
          href: "/emailmagnet",
        },
        resources: [
          { label: "EmailMagnet Chrome email extractor", href: "/emailmagnet" },
          { label: "EmailMagnet Free vs PRO pricing", href: "/pricing" },
          { label: "How to extract emails with EmailMagnet", href: "/docs/getting-started" },
          { label: "Responsible email extraction guide", href: "/docs/responsible-use" },
        ],
      },
    },
  },
};

export type BlogCopy = typeof blog;
