import type { Metadata } from "next";
import type { ComponentProps } from "react";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Button } from "@/components/ui/button";
import { FramedPhoto, RelatedLinks, d } from "@/components/marketing/editorial";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { HomeReveal } from "@/components/marketing/home-reveal";
import { JsonLd } from "@/components/marketing/json-ld";
import { ProductShowcase } from "@/components/marketing/product-showcase";
import { getCopy, getPageCopy } from "@/copy";
import { LeadMagnetSignup } from "@/components/marketing/lead-magnet-signup";
import { ReadingProgress } from "@/components/marketing/reading-progress";
import { getBlogPost, getBlogPosts, type BlogPost } from "@/content/blog";
import { defaultAuthor } from "@/data/authors";
import { founderConfig, siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/dates";
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { extractToc } from "@/lib/toc";
import { hasLocale, type Locale } from "@/i18n/config";
import { LocaleLink } from "@/i18n/locale-link";
import { resolveLang } from "@/i18n/params";

type BlogPostPageProps = PageProps<"/[lang]/blog/[slug]">;

function toIsoDate(value: string) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return undefined;
  }
  return parsed.toISOString();
}

/** Posts of the same kind in the same language: a studio article never sends the reader to an extension guide. */
function getRelatedPosts(current: BlogPost, count = 2): BlogPost[] {
  return getBlogPosts(current.lang)
    .filter((post) => post.slug !== current.slug && post.topic === current.topic)
    .map((post) => ({
      post,
      score: post.tags.filter((tag) => current.tags.includes(tag)).length,
    }))
    .sort((a, b) => b.score - a.score || (a.post.date > b.post.date ? -1 : 1))
    .slice(0, count)
    .map((entry) => entry.post);
}

/**
 * A photograph inside a post, with its credit under it: `<Figure src alt
 * credit href source />` in the MDX. `source` is the credit's tail in the
 * post's language ("on Pexels." / "su Pexels.").
 */
function Figure({
  src,
  alt,
  credit,
  href,
  source,
}: {
  src: string;
  alt: string;
  credit: string;
  href: string;
  source: string;
}) {
  return (
    <figure className="my-10">
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized files under /photos, as in the Photo component */}
      <img src={src} alt={alt} loading="lazy" decoding="async" className="!mt-0 block w-full" />
      <figcaption className="text-ink mt-3 text-sm">
        <a href={href} className="text-link" rel="noopener" target="_blank">
          {credit}
        </a>{" "}
        {source}
      </figcaption>
    </figure>
  );
}

const mdxComponents = {
  // GFM tables need a scroll container so wide comparison tables don't break the column.
  table: (props: ComponentProps<"table">) => (
    <div className="blog-table">
      <table {...props} />
    </div>
  ),
  Figure,
};

/**
 * Every English post, and in Italian only the translated ones: any other
 * /it/blog/<slug> is a 404 at build time (dynamicParams below), so an English
 * post is never served under an Italian URL.
 */
export function generateStaticParams({ params }: { params: { lang: string } }) {
  const lang: Locale = hasLocale(params.lang) ? params.lang : "en";
  return getBlogPosts(lang).map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const lang = await resolveLang(params);
  const { slug } = await params;
  const post = getBlogPost(slug, lang);
  const copy = getPageCopy(lang).blog.post;

  if (!post) {
    return createMetadata({ ...copy.notFound, path: `/blog/${slug}`, lang });
  }

  const pageMetadata = createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    lang,
  });

  const publishedTime = toIsoDate(post.date);
  const modifiedTime = toIsoDate(post.updated) ?? publishedTime;
  const coverImages = post.featuredImage
    ? [
        {
          url: `${siteConfig.url}${post.featuredImage}`,
          width: 1600,
          height: 900,
          alt: post.featuredImageAlt ?? post.title,
        },
      ]
    : undefined;

  return {
    ...pageMetadata,
    keywords: post.tags,
    category: "Blog",
    authors: [{ name: defaultAuthor.name, url: defaultAuthor.url }],
    openGraph: {
      ...pageMetadata.openGraph,
      type: "article",
      publishedTime,
      modifiedTime,
      tags: post.tags,
      authors: [defaultAuthor.name],
      ...(coverImages ? { images: coverImages } : {}),
    },
    ...(coverImages
      ? { twitter: { ...pageMetadata.twitter, images: [coverImages[0].url] } }
      : {}),
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const lang = await resolveLang(params);
  const { slug } = await params;
  const post = getBlogPost(slug, lang);

  if (!post) {
    notFound();
  }

  const copy = getPageCopy(lang).blog.post;
  const topic = copy.topics[post.topic];
  const author = copy.author;
  const toc = extractToc(post.body);
  const related = getRelatedPosts(post);
  const wasUpdated = post.updated !== post.date;

  return (
    <article data-exit-intent={post.topic === "studio" ? "off" : undefined}>
      <ReadingProgress />
      <HomeReveal />
      <JsonLd data={buildArticleSchema(post)} />
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: siteConfig.name, href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title, href: `/blog/${post.slug}` },
          ],
          lang,
        )}
      />
      {post.faq.length > 0 ? <JsonLd data={buildFaqSchema(post.faq, lang)} /> : null}

      {/* The title on the column line, the byline and dates to its left, the cover
          across the page below them */}
      <header className="bg-background">
        <div className="page-x axis gap-x-0 gap-y-8 pt-12 pb-16 md:pt-20 md:pb-24">
          <h1 className="t-article text-ink lg:col-start-2 lg:row-start-1">{post.title}</h1>
          <div data-reveal style={d(2)} className="t-body text-ink space-y-4 lg:col-start-1 lg:row-start-1 lg:self-start lg:pr-12">
            <LocaleLink href="/blog" className="text-link block w-fit font-medium">
              {copy.allArticles}
            </LocaleLink>
            <p className="t-lead">{post.description}</p>
            <p>
              {copy.by}{" "}
              <LocaleLink href={founderConfig.href} className="text-link font-medium">
                {defaultAuthor.name}
              </LocaleLink>
              , {post.readingTime}.
              <br />
              {copy.published} <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
              {wasUpdated ? (
                <>
                  , {copy.updated} <time dateTime={post.updated}>{formatDate(post.updated, lang)}</time>
                </>
              ) : null}
              .
            </p>
          </div>
          {post.featuredImage ? (
            <figure data-reveal style={d(3)} className="lg:col-span-2 lg:row-start-2">
              <FramedPhoto
                src={post.featuredImage}
                alt={post.featuredImageAlt ?? `Cover image for "${post.title}"`}
                frame="aspect-[3/2] lg:aspect-[21/9]"
                eager
              />
              {post.featuredImageCredit ? (
                <figcaption className="text-ink mt-3 text-sm">
                  {copy.coverCredit.label}{" "}
                  <a href={post.featuredImageCredit.href} className="text-link" rel="noopener" target="_blank">
                    {post.featuredImageCredit.name}
                  </a>{" "}
                  {copy.coverCredit.source}
                </figcaption>
              ) : null}
            </figure>
          ) : null}
        </div>
      </header>

      {/* The text on the column line, its contents and the product beside it */}
      <div className="bg-background">
        <div className="page-x axis gap-y-10 pb-20 md:pb-32">
          <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start lg:pr-12">
            {toc.length > 1 ? (
              <nav aria-label={copy.tocLabel} className="space-y-3">
                <h2 className="t-lead text-ink font-semibold">{copy.tocTitle}</h2>
                <ul className="t-body text-ink space-y-2">
                  {toc.map((entry) => (
                    <li key={entry.id}>
                      <a href={`#${entry.id}`} className="text-link">
                        {entry.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
            <div className="bg-surface-muted text-ink hidden space-y-4 p-6 lg:block">
              <p className="t-lead font-semibold">{topic.cta.title}</p>
              <Button asChild size="lg">
                <LocaleLink href={topic.cta.href}>{topic.cta.label}</LocaleLink>
              </Button>
            </div>
          </aside>

          <div className="max-w-[44rem] min-w-0">
            <div className="blog-article">
              <MDXRemote
                source={post.body}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [rehypeSlug],
                  },
                }}
              />
            </div>

            {/* The answers under the article, the same items as the FAQPage above. */}
            {post.faq.length > 0 ? (
              <section aria-labelledby="post-faq" className="mt-16 space-y-6">
                <h2 id="post-faq" className="t-3 text-ink">
                  {copy.faqTitle}
                </h2>
                <div className="space-y-1.5 lg:space-y-2">
                  <FaqAccordion items={post.faq} name="post-faq" />
                </div>
              </section>
            ) : null}

            {/* Top-of-funnel email capture: the EmailMagnet guides offer the lead magnet. */}
            {post.topic === "emailmagnet" ? <LeadMagnetSignup /> : null}

            {/* On a phone the side card is hidden: the same call to action under the text. */}
            {post.topic === "studio" ? (
              <div className="bg-surface-muted text-ink mt-14 space-y-4 p-6 lg:hidden">
                <p className="t-lead font-semibold">{topic.cta.title}</p>
                <Button asChild size="lg">
                  <LocaleLink href={topic.cta.href}>{topic.cta.label}</LocaleLink>
                </Button>
              </div>
            ) : null}

            {post.tags.some((tag) => ["Compliance", "GDPR", "CAN-SPAM"].includes(tag)) ? (
              <aside className="mt-14 space-y-3">
                <h2 className="t-lead text-ink font-semibold">Official references</h2>
                <ul className="t-body text-ink space-y-2">
                  <li>
                    <a
                      className="text-link"
                      href="https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      FTC CAN-SPAM Act compliance guide
                    </a>
                  </li>
                  <li>
                    <a
                      className="text-link"
                      href="https://commission.europa.eu/law/law-topic/data-protection/rules-business-and-organisations/legal-grounds-processing-data_en"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      European Commission GDPR legal grounds for processing data
                    </a>
                  </li>
                </ul>
              </aside>
            ) : null}

            <aside className="mt-14 space-y-3">
              <h2 className="t-3 text-ink">
                {author.writtenBy} {defaultAuthor.name}
              </h2>
              <p className="t-body text-ink">{author.role}</p>
              <p className="t-body text-ink">{author.bio}</p>
              <LocaleLink href={founderConfig.href} className="text-link text-ink inline-block text-base font-medium">
                {author.link}
              </LocaleLink>
            </aside>

            {/* With no related posts, the related pages close the article instead of a band of their own. */}
            {related.length === 0 ? (
              <div className="mt-14">
                <RelatedLinks title={copy.resourcesTitle} ariaLabel={copy.resourcesLabel} links={topic.resources} level={2} />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="bg-surface-muted" aria-labelledby="continue-reading">
          <div className="page-x axis gap-y-6 pt-20 md:pt-28">
            <h2 id="continue-reading" data-reveal className="t-2 text-ink lg:col-start-2">
              {copy.continueReading}
            </h2>
          </div>
          <ul className="page-x mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {related.map((item, i) => (
              <li key={item.slug} data-reveal style={d(i)} className="group">
                <LocaleLink href={`/blog/${item.slug}`} className="block">
                  {item.featuredImage ? (
                    <FramedPhoto src={item.featuredImage} alt="" ground="bg-background" />
                  ) : null}
                  <span className="t-3 text-ink mt-5 block underline-offset-[0.15em] group-hover:underline">
                    {item.title}
                  </span>
                  <span className="t-body text-ink mt-2 block max-w-[52ch]">{item.description}</span>
                  <span className="t-body text-ink mt-3 block">
                    {item.readingTime}, <time dateTime={item.date}>{formatDate(item.date, lang)}</time>
                  </span>
                </LocaleLink>
              </li>
            ))}
          </ul>
          <div className="page-x axis pt-14 pb-20 md:pb-28">
            <div className="lg:col-start-2">
              <RelatedLinks title={copy.resourcesTitle} ariaLabel={copy.resourcesLabel} links={topic.resources} />
            </div>
          </div>
        </section>
      ) : null}

      <ProductShowcase
        products={getCopy(lang).site.products}
        lang={lang}
        title={copy.showcase.title}
        caption={copy.showcase.caption}
        overviewLink={getPageCopy(lang).home.products.overviewLink}
        exclude={post.topic === "emailmagnet" ? "/emailmagnet" : undefined}
        limit={2}
      />
    </article>
  );
}
