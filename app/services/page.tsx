import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — Digital Marketing, Web Development & Consulting",
  description:
    "Explore Summit Studios' full range of digital services — from Meta Ads and SEO to custom web apps, mobile development, and WhatsApp automation.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        label="Our Services"
        heading={
          <>
            Comprehensive Digital Solutions for{" "}
            <span className="gradient-text">Every Stage of Growth</span>
          </>
        }
        description="From first impressions to long-term loyalty, we provide the strategy, creativity, and technology your business needs to thrive in the digital landscape."
      />

      <section className="service-category" id="digital-marketing">
        <div className="container">
          <div className="service-category__header animate-in">
            <div className="service-category__icon">📈</div>
            <h2>Digital Marketing</h2>
            <p>
              Data-driven campaigns and strategies that connect your brand with
              the right audience at the right time — turning clicks into
              customers.
            </p>
          </div>
          <div className="service-cards">
            <ServiceCard
              name="Meta Ads (Facebook & Instagram)"
              desc="Targeted campaigns across Meta platforms to drive leads, sales, and brand awareness."
              price="from AED 2,000"
              suffix="/mo"
            />
            <ServiceCard
              name="Google Ads / SEM"
              desc="Search and display campaigns that put your business in front of high-intent buyers."
              price="from AED 3,000"
              suffix="/mo"
            />
            <ServiceCard
              name="TikTok Ads"
              desc="Reach younger demographics with creative, scroll-stopping ad campaigns."
              price="from AED 2,000"
              suffix="/mo"
            />
            <ServiceCard
              name="Social Media Management"
              desc="End-to-end management of your social channels including content creation, scheduling, and community engagement."
              price="from AED 2,000"
              suffix="/mo"
            />
            <ServiceCard
              name="Marketing Strategy & Consulting"
              desc="Custom digital marketing roadmaps tailored to your business goals and budget."
              price="Quote-based"
            />
            <ServiceCard
              name="Keyword Research"
              desc="In-depth keyword analysis to identify high-value search opportunities for your niche."
              price="Included with SEO packages"
            />
            <ServiceCard
              name="SEO Fixes & Optimization"
              desc="Technical and on-page SEO improvements to boost your organic rankings and traffic."
              price="Quote-based"
            />
            <ServiceCard
              name="Digital Audits"
              desc="Comprehensive audit of your digital presence with actionable recommendations."
              price="from AED 3,000"
            />
          </div>
        </div>
      </section>

      <section className="service-category" id="messaging">
        <div className="container">
          <div className="service-category__header animate-in">
            <div className="service-category__icon">💬</div>
            <h2>Messaging & Automation</h2>
            <p>
              Streamline customer conversations and automate repetitive tasks with
              intelligent messaging solutions that work around the clock.
            </p>
          </div>
          <div className="service-cards">
            <div className="service-card animate-in">
              <h3 className="service-card__name">
                WhatsApp Business Messaging & Chatbots
              </h3>
              <p className="service-card__desc">
                Automate customer communication, order updates, and support with
                WhatsApp Business API integration and custom chatbot flows.
              </p>
              <div className="service-card__price">from AED 2,000</div>
            </div>
          </div>
        </div>
      </section>

      <section className="service-category" id="web-development">
        <div className="container">
          <div className="service-category__header animate-in">
            <div className="service-category__icon">💻</div>
            <h2>Web & App Development</h2>
            <p>
              Beautiful, high-performance websites and applications engineered to
              convert visitors into customers and scale with your business.
            </p>
          </div>

          <div className="pricing-grid animate-in" style={{ marginBottom: 48 }}>
            <div className="pricing-card">
              <div className="pricing-card__name">Landing Page</div>
              <div className="pricing-card__price">AED 5,000</div>
              <p className="pricing-card__desc">Perfect for launching fast</p>
              <ul className="pricing-card__features">
                <li>1-page WordPress site</li>
                <li>Fully responsive design</li>
                <li>Domain registration</li>
                <li>Hosting setup</li>
                <li>SSL certificate</li>
                <li>Social media integration</li>
                <li>4-week delivery</li>
                <li>7 days post-launch support</li>
                <li>1 revision round</li>
              </ul>
              <Link href="/contact" className="btn btn--outline">
                Get Started
              </Link>
            </div>
            <div className="pricing-card pricing-card--featured">
              <div className="pricing-card__name">Essential</div>
              <div className="pricing-card__price">AED 15,000</div>
              <p className="pricing-card__desc">For growing businesses</p>
              <ul className="pricing-card__features">
                <li>Up to 5 pages</li>
                <li>SEO copywriting (3 pages / 2,000 words)</li>
                <li>Lead capture forms</li>
                <li>10 stock photos</li>
                <li>4-week delivery</li>
                <li>WordPress training videos</li>
                <li>30-day post-launch support</li>
                <li>2 revision rounds</li>
              </ul>
              <Link href="/contact" className="btn btn--primary">
                Get Started
              </Link>
            </div>
          </div>

          <div className="service-cards">
            <div className="service-card animate-in">
              <h3 className="service-card__name">Custom Web Applications</h3>
              <p className="service-card__desc">
                Bespoke web applications built from the ground up for your
                specific business requirements. From e-commerce platforms to SaaS
                dashboards.
              </p>
              <div className="service-card__price">Quote-based</div>
            </div>
            <div className="service-card animate-in">
              <h3 className="service-card__name">Mobile App Development</h3>
              <p className="service-card__desc">
                Native and cross-platform mobile apps designed for performance
                and exceptional user experience.
              </p>
              <div className="service-card__price">Quote-based</div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-section__inner animate-in">
            <h2>Not Sure Which Service You Need?</h2>
            <p>
              Book a free 30-minute consultation and we&apos;ll create a custom
              plan tailored to your business goals.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Book a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ServiceCard({
  name,
  desc,
  price,
  suffix,
}: {
  name: string;
  desc: string;
  price: string;
  suffix?: string;
}) {
  return (
    <div className="service-card animate-in">
      <h3 className="service-card__name">{name}</h3>
      <p className="service-card__desc">{desc}</p>
      <div className="service-card__price">
        {price}
        {suffix ? <span>{suffix}</span> : null}
      </div>
    </div>
  );
}
