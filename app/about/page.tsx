import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Our Story, Team & Mission",
  description:
    "Meet the team behind Summit Studios — a UAE-based digital marketing, web development, and consulting agency helping businesses thrive online since 2024.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        label="About Us"
        heading={
          <>
            The Team Behind Your{" "}
            <span className="gradient-text">Digital Growth</span>
          </>
        }
        description="We're a passionate crew of marketers, designers, and developers on a mission to help businesses dominate the digital landscape."
      />

      <section className="section section--white animate-in">
        <div className="container">
          <div className="about-grid">
            <div>
              <h2 className="gradient-border">Our Story</h2>
              <p style={{ marginTop: 24 }}>
                Summit Studios was born from a simple belief: every business
                deserves a digital presence that actually drives results. Founded
                in 2024 in the UAE, we started as a small consultancy with big
                ambitions — a tight-knit team of marketers, designers, and
                developers who were tired of seeing brands waste budgets on
                strategies that didn&apos;t move the needle.
              </p>
              <p>
                What began as a handful of passionate professionals working out
                of a shared workspace has grown into a full-service digital
                agency trusted by startups and enterprises alike. We&apos;ve
                scaled from local projects to multi-market campaigns, but our
                core has stayed the same: treat every client&apos;s business
                like our own.
              </p>
              <p>
                Today, Summit Studios offers end-to-end digital marketing,
                custom web and app development, and strategic consulting — all
                under one roof. We combine creative thinking with data-driven
                execution to help our clients not just compete, but lead.
              </p>
            </div>
            <div className="about-image">🚀</div>
          </div>
        </div>
      </section>

      <section className="section section--gray animate-in">
        <div className="container">
          <div className="section__header">
            <span className="section__label">Our Foundation</span>
            <h2 className="section__title">Mission & Values</h2>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-card__icon">📊</div>
              <h3>Results-Driven</h3>
              <p>
                We measure everything. Every strategy is backed by data and
                optimized for ROI.
              </p>
            </div>
            <div className="value-card">
              <div className="value-card__icon">🤝</div>
              <h3>Transparent Partnership</h3>
              <p>
                No black boxes. You&apos;ll always know what we&apos;re doing,
                why, and what it&apos;s delivering.
              </p>
            </div>
            <div className="value-card">
              <div className="value-card__icon">💡</div>
              <h3>Innovation First</h3>
              <p>
                We stay ahead of digital trends so your brand is always one step
                ahead of the competition.
              </p>
            </div>
            <div className="value-card">
              <div className="value-card__icon">🎯</div>
              <h3>Client-Centric</h3>
              <p>
                Your goals become our goals. We succeed when you succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white animate-in">
        <div className="container">
          <div className="section__header">
            <span className="section__label">The Team</span>
            <h2 className="section__title">Meet the Minds Behind Summit</h2>
          </div>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-card__avatar">AA</div>
              <h3>Ahmad Al-Rashid</h3>
              <p className="team-card__role">Founder & CEO</p>
              <p>
                Brings 10+ years of digital marketing expertise and a passion
                for helping brands scale.
              </p>
            </div>
            <div className="team-card">
              <div className="team-card__avatar">SC</div>
              <h3>Sarah Chen</h3>
              <p className="team-card__role">Head of Development</p>
              <p>
                Full-stack engineer with a knack for building fast, beautiful
                web experiences.
              </p>
            </div>
            <div className="team-card">
              <div className="team-card__avatar">OH</div>
              <h3>Omar Hassan</h3>
              <p className="team-card__role">Creative Director</p>
              <p>
                From brand identity to ad creatives, Omar ensures every pixel
                has purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--gray animate-in">
        <div className="container">
          <div className="section__header">
            <span className="section__label">Why Summit</span>
            <h2 className="section__title">What Sets Us Apart</h2>
          </div>
          <div className="services-grid">
            <div className="card">
              <div className="card__icon">⚡</div>
              <h3 className="card__title">Full-Funnel Expertise</h3>
              <p className="card__text">
                We handle everything from awareness to conversion, so there are
                no gaps in your digital strategy.
              </p>
            </div>
            <div className="card">
              <div className="card__icon">🌍</div>
              <h3 className="card__title">UAE Market Specialists</h3>
              <p className="card__text">
                Deep understanding of the Gulf market, Arabic-English bilingual
                campaigns, and local consumer behavior.
              </p>
            </div>
            <div className="card">
              <div className="card__icon">🚀</div>
              <h3 className="card__title">Speed & Agility</h3>
              <p className="card__text">
                Small enough to be agile, experienced enough to deliver
                enterprise-quality results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section animate-in">
        <div className="container">
          <div className="cta-section__inner">
            <h2>Let&apos;s Build Something Great Together</h2>
            <p>
              Ready to take your digital presence to the next level? We&apos;d
              love to hear about your project and explore how Summit Studios can
              help you grow.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
