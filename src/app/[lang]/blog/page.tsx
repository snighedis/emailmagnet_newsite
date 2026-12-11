import type { Metadata } from "next";
import { ContactMailtoForm } from "@/components/marketing/contact-mailto-form";
import { HomeReveal } from "@/components/marketing/home-reveal";
import { JsonLd } from "@/components/marketing/json-ld";
import { FramedPhoto, PageOpening, RelatedLinks, SideSection, d } from "@/components/marketing/editorial";
import { siteConfig } from "@/data/site";
import { defaultAuthor } from "@/data/authors";
import { getBlogPosts, type BlogPost } from "@/content/blog";
import { getPageCopy } from "@/copy";
import type { Locale } from "@/i18n/config";
import { LocaleLink } from "@/i18n/locale-link";
import { resolveLang } from "@/i18n/params";
import { createMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";
import { formatDate } from "@/lib/dates";

const path = "/blog";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const lang = await resolveLang(params);
  const { meta } = getPageCopy(lang).blog.index;
  return createMetadata({ title: meta.title, description: meta.description, path, lang });
}

function Byline({ post, lang }: { post: BlogPost; lang: Locale }) {
  return (
    <span className="t-body text-ink block">
      {defaultAuthor.name}, {post.readingTime}, <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
    </span>
  );
}

/**
 * Blog (redesign: inner pages in the homepage's system). The title on the
 * column line, the latest article large with its cover whole, the others two to
 * a row like the product grid, then the free form for questions after reading.
 * In Italian it lists only the posts translated so far.
 */
export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const lang = await resolveLang(params);
  const copy = getPageCopy(lang).blog.index;
  const [featured, ...rest] = getBlogPosts(lang);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: "Home", href: "/" },
            { name: copy.breadcrumb, href: path },
          ],
          lang,
        )}
      />
      <JsonLd
        data={buildWebPageSchema({
          type: "CollectionPage",
          name: copy.meta.title,
          description: copy.meta.description,
          href: path,
          lang,
        })}
      />
      <HomeReveal />

      <PageOpening
        title={copy.title}
        standfirst={copy.standfirst}
        primary={{ label: copy.primaryCta, href: `/blog/${featured.slug}` }}
        secondary={copy.secondaryCta}
      />

      <section className="bg-surface-muted">
        <div className="page-x axis gap-y-8 py-20 md:py-28">
          <div className="space-y-5 lg:col-start-2 lg:row-start-1">
            <h2 data-reveal className="t-article text-ink">
              <LocaleLink href={`/blog/${featured.slug}`} className="underline-offset-[0.15em] hover:underline">
                {featured.title}
              </LocaleLink>
            </h2>
            <p data-reveal style={d(1)} className="t-lead text-ink max-w-[52ch]">
              {featured.description}
            </p>
            <div data-reveal style={d(2)}>
              <Byline post={featured} lang={lang} />
            </div>
          </div>
          {featured.featuredImage ? (
            <LocaleLink
              href={`/blog/${featured.slug}`}
              data-reveal
              style={d(1)}
              className="group block self-start overflow-hidden lg:col-start-1 lg:row-start-1 lg:mr-12"
              tabIndex={-1}
              aria-hidden="true"
            >
              <FramedPhoto src={featured.featuredImage} alt="" ground="bg-background" eager />
            </LocaleLink>
          ) : null}
        </div>
      </section>

      {rest.length > 0 ? (
      <section className="bg-background">
        <div className="page-x axis gap-y-6 pt-20 md:pt-32">
          <h2 data-reveal className="t-2 text-ink lg:col-start-2">
            {copy.allArticles}
          </h2>
        </div>
        <ul className="page-x mt-12 grid gap-x-8 gap-y-14 pb-20 md:mt-16 md:grid-cols-2 md:pb-32">
          {rest.map((post, i) => (
            <li key={post.slug} data-reveal style={d(i % 2)} className="group">
              <LocaleLink href={`/blog/${post.slug}`} className="block">
                {post.featuredImage ? (
                  <FramedPhoto src={post.featuredImage} alt="" />
                ) : null}
                <span className="t-3 text-ink mt-5 block underline-offset-[0.15em] group-hover:underline">
                  {post.title}
                </span>
                <span className="t-body text-ink mt-2 block max-w-[52ch]">{post.description}</span>
                <span className="mt-3 block">
                  <Byline post={post} lang={lang} />
                </span>
              </LocaleLink>
            </li>
          ))}
        </ul>
      </section>
      ) : null}

      <SideSection
        tone="muted"
        title={copy.help.title}
        lead={copy.help.lead}
        aside={<RelatedLinks title={copy.help.linksTitle} ariaLabel={copy.help.linksLabel} links={copy.help.links} />}
      >
        <div className="max-w-[44rem]">
          <ContactMailtoForm supportEmail={siteConfig.supportEmail} className="bg-background p-6 md:p-10" />
        </div>
      </SideSection>
    </>
  );
}
