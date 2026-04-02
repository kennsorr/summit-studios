import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { blogPosts } from "@/lib/blog-posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Digital Marketing Insights & Tips",
  description:
    "Expert insights, actionable strategies, and the latest trends in digital marketing, SEO, web development, and social media.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        label="Our Blog"
        heading={
          <>
            Insights & Strategies for{" "}
            <span className="gradient-text">Digital Growth</span>
          </>
        }
        description="We share the knowledge, frameworks, and tactics our team uses every day to help businesses thrive in the digital landscape."
      />

      <section className="section section--white animate-in">
        <div className="container">
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <article className="blog-card" key={post.slug}>
                <div className="blog-card__image">{post.emoji}</div>
                <div className="blog-card__body">
                  <div className="blog-card__tags">
                    <span className="blog-card__tag">{post.tag}</span>
                  </div>
                  <h2 className="blog-card__title">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="blog-card__excerpt">{post.excerpt}</p>
                  <div className="blog-card__meta">
                    <div className="blog-card__author">
                      <span className="blog-card__author-avatar">
                        {post.authorInitials}
                      </span>
                      {post.author}
                    </div>
                    <span>{post.date}</span>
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
            <h2>Want Digital Marketing Tips Delivered to Your Inbox?</h2>
            <p>
              Join hundreds of business owners and marketers who get our best
              insights, frameworks, and strategies every week — completely free.
            </p>
            <div
              className="hero__actions"
              style={{ justifyContent: "center" }}
            >
              <Link href="/contact" className="btn btn--primary btn--lg">
                Subscribe to Our Newsletter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
