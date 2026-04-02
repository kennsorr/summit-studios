import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { blogPosts } from "@/lib/blog-posts";
import { getLegacyBlogArticleInnerHtml } from "@/lib/legacyBlog";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const fullArticle = slug === "meta-ads-strategies-2026";
  let articleHtml = "";
  if (fullArticle) {
    articleHtml = getLegacyBlogArticleInnerHtml();
  }

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
        label={post.tag}
        heading={post.title}
        description={
          slug === "meta-ads-strategies-2026"
            ? "By Ahmad Al-Rashid · March 28, 2026 · 8 min read"
            : `By ${post.author} · ${post.date} · 5 min read`
        }
      />

      <article className="blog-post">
        <div className="blog-post__featured-image">{post.emoji}</div>

        {fullArticle ? (
          <div
            className="blog-post__content"
            dangerouslySetInnerHTML={{ __html: articleHtml }}
          />
        ) : (
          <div className="blog-post__content">
            <p>{post.excerpt}</p>
            <p>
              The full version of this article is coming soon. In the meantime,{" "}
              <Link href="/contact">get in touch</Link> — we&apos;d love to chat
              about your goals.
            </p>
          </div>
        )}

        <div className="blog-post__tags">
          <span className="blog-card__tag">{post.tag}</span>
          <span className="blog-card__tag">Summit Studios</span>
        </div>

        <div className="blog-post__share">
          <span>Share this article</span>
          <a href="#" aria-label="Share on X (Twitter)">
            ✕
          </a>
          <a href="#" aria-label="Share on LinkedIn">
            in
          </a>
          <a href="#" aria-label="Share on Facebook">
            f
          </a>
          <a href="#" aria-label="Copy link">
            🔗
          </a>
        </div>

        {fullArticle && (
          <>
            <div className="author-bio">
              <div className="author-bio__avatar">AA</div>
              <div>
                <h4>Ahmad Al-Rashid</h4>
                <p
                  style={{
                    color: "var(--color-teal)",
                    fontSize: "0.8125rem",
                    fontWeight: 500,
                    marginBottom: 8,
                  }}
                >
                  Founder & CEO at Summit Studios
                </p>
                <p>
                  Ahmad has spent over a decade building and scaling digital
                  marketing campaigns for businesses across the Middle East. He
                  founded Summit Studios to bridge the gap between data-driven
                  strategy and creative execution.
                </p>
              </div>
            </div>

            <div className="references">
              <h3>Sources & References</h3>
              <ol>
                <li>
                  Meta for Business. &quot;Advantage+ Shopping Campaigns: Best
                  Practices Guide.&quot;{" "}
                  <a
                    href="https://www.facebook.com/business/help"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    facebook.com/business/help
                  </a>
                </li>
                <li>
                  Meta. &quot;Conversions API Documentation.&quot;{" "}
                  <a
                    href="https://developers.facebook.com/docs/marketing-api/conversions-api"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    developers.facebook.com
                  </a>
                </li>
              </ol>
            </div>
          </>
        )}
      </article>

      <section className="section section--gray animate-in">
        <div className="container related-posts">
          <h3>You Might Also Like</h3>
          <div className="blog-grid">
            {blogPosts
              .filter((p) => p.slug !== slug)
              .slice(0, 3)
              .map((p) => (
                <article className="blog-card" key={p.slug}>
                  <div className="blog-card__image">{p.emoji}</div>
                  <div className="blog-card__body">
                    <div className="blog-card__tags">
                      <span className="blog-card__tag">{p.tag}</span>
                    </div>
                    <h2 className="blog-card__title">
                      <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                    </h2>
                    <p className="blog-card__excerpt">{p.excerpt}</p>
                    <div className="blog-card__meta">
                      <div className="blog-card__author">
                        <span className="blog-card__author-avatar">
                          {p.authorInitials}
                        </span>
                        {p.author}
                      </div>
                      <span>{p.date}</span>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      <section className="cta-section animate-in">
        <div className="container">
          <div className="cta-section__inner">
            <h2>Ready to Transform Your Meta Ads Performance?</h2>
            <p>
              Get a free audit and a clear action plan to improve your results.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Get a Free Audit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
