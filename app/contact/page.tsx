import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Get a Free Consultation",
  description:
    "Get in touch with Summit Studios for digital marketing, web development, app development, and consulting services in Dubai, UAE.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        label="Get in Touch"
        heading={
          <>
            Let&apos;s Start a <span className="gradient-text">Conversation</span>
          </>
        }
        description="Whether you have a project in mind or just want to explore possibilities, we would love to hear from you."
      />

      <section className="section section--white animate-in">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h2>Reach Out to Us</h2>
              <p style={{ marginTop: 16 }}>
                We typically respond within 24 hours during business days.
              </p>
              <div className="contact-info-card">
                <div className="contact-info-card__icon">📧</div>
                <div>
                  <h4>Email Us</h4>
                  <p>hello@summitstudios.ae</p>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-card__icon">📞</div>
                <div>
                  <h4>Call Us</h4>
                  <p>+971 50 123 4567</p>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-card__icon">📍</div>
                <div>
                  <h4>Visit Us</h4>
                  <p>Dubai, United Arab Emirates</p>
                </div>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-card__icon">🕐</div>
                <div>
                  <h4>Business Hours</h4>
                  <p>Sun–Thu: 9:00 AM – 6:00 PM GST</p>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section section--gray animate-in">
        <div className="container">
          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462560.68279595625!2d54.89782149609375!3d25.076280448622845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai!5e0!3m2!1sen!2sae!4v1711900000000!5m2!1sen!2sae"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Summit Studios location — Dubai, UAE"
            />
          </div>
        </div>
      </section>

      <section className="cta-section animate-in">
        <div className="container">
          <div className="cta-section__inner">
            <h2>Prefer a Quick Chat?</h2>
            <p>
              Book a free 30-minute discovery call and let&apos;s discuss how we
              can help grow your business.
            </p>
            <Link href="/contact" className="btn btn--primary btn--lg">
              Schedule a Call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
