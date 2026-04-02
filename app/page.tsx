import Link from "next/link";
import { HeroCanvas } from "@/components/home/HeroCanvas";
import { StatsCounter } from "@/components/home/StatsCounter";
import { TestimonialsCarousel } from "@/components/home/TestimonialsCarousel";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Digital Marketing, Web Development & Consulting Agency`,
  description: `${SITE_TAGLINE} We build brands that dominate digital through marketing, web development, and consulting.`,
};

const logos = [
  "Acme Corp",
  "Helios Inc",
  "NovaTech",
  "Zenith Group",
  "Pulse Media",
  "Vertex Labs",
];

const services = [
  {
    icon: "📈",
    title: "Digital Marketing",
    text: "Data-driven campaigns across search, social, and display that maximize ROI and drive qualified traffic to your business.",
  },
  {
    icon: "📱",
    title: "Social Media Management",
    text: "Strategic content creation, community management, and paid social campaigns that grow your brand presence and engagement.",
  },
  {
    icon: "💻",
    title: "Web Development",
    text: "High-performance, responsive websites built with modern technologies that convert visitors into customers.",
  },
  {
    icon: "📲",
    title: "App Development",
    text: "Native and cross-platform mobile applications designed for seamless user experiences and business impact.",
  },
  {
    icon: "💬",
    title: "WhatsApp Automation",
    text: "Automated messaging flows, chatbots, and CRM integrations that streamline customer communication at scale.",
  },
  {
    icon: "🎯",
    title: "Strategy Consulting",
    text: "Expert guidance on digital transformation, market positioning, and growth strategy tailored to your business goals.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" id="home">
        <HeroCanvas />
        <div className="hero__overlay" aria-hidden />
        <div className="container hero__container">
          <div className="hero__inner">
            <span className="hero__label">
              Digital Marketing · Web Development · Consulting
            </span>
            <h1 className="hero__title">
              We Build Brands That{" "}
              <span className="gradient-text">Dominate Digital</span>
            </h1>
            <p className="hero__desc">
              {SITE_NAME} partners with ambitious businesses to craft data-driven
              marketing strategies, build high-converting websites, and deliver
              measurable growth across every digital channel.
            </p>
            <div className="hero__actions">
              <Link href="/contact" className="btn btn--primary btn--lg">
                Start Your Project
              </Link>
              <Link href="/services" className="btn btn--outline btn--lg">
                View Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--gray animate-in">
        <div className="container">
          <div className="section__header">
            <p className="section__label">Trusted By</p>
          </div>
          <div
            className="logo-carousel"
            aria-label="Companies that trust Summit Studios"
          >
            <div className="logo-carousel__viewport">
              <div className="logo-carousel__track">
                <div className="logo-carousel__group">
                  {logos.map((name) => (
                    <span key={name} className="logo-strip__item">
                      {name}
                    </span>
                  ))}
                </div>
                <div className="logo-carousel__group" aria-hidden>
                  {logos.map((name) => (
                    <span key={`dup-${name}`} className="logo-strip__item">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--white animate-in" id="services">
        <div className="container">
          <div className="section__header">
            <p className="section__label">What We Do</p>
            <h2 className="section__title">Services Built for Growth</h2>
            <p className="section__desc">
              From strategy to execution, we deliver end-to-end digital solutions
              that help businesses scale faster and smarter.
            </p>
          </div>
          <div className="services-grid">
            {services.map((s) => (
              <div className="card" key={s.title}>
                <div className="card__icon">{s.icon}</div>
                <h3 className="card__title">{s.title}</h3>
                <p className="card__text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsCounter />

      <section className="section section--white animate-in">
        <div className="container">
          <div className="section__header">
            <p className="section__label">Client Love</p>
            <h2 className="section__title">What Our Clients Say</h2>
          </div>
          <TestimonialsCarousel />
        </div>
      </section>

      <section className="cta-section animate-in">
        <div className="container">
          <div className="cta-section__inner">
            <h2>Ready to Elevate Your Digital Presence?</h2>
            <p>
              Let&apos;s build something extraordinary together. Get a free
              consultation and discover how {SITE_NAME} can accelerate your
              growth.
            </p>
            <div
              className="hero__actions"
              style={{ justifyContent: "center" }}
            >
              <Link href="/contact" className="btn btn--primary btn--lg">
                Get a Free Consultation
              </Link>
              <Link href="/services" className="btn btn--white btn--lg">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
