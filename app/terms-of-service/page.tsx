import { PageHero } from "@/components/PageHero";
import { getLegacyPolicyInnerHtml } from "@/lib/legacyPolicy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions for using Summit Studios websites and engaging our digital services.",
};

export default function TermsOfServicePage() {
  const html = getLegacyPolicyInnerHtml("terms-of-service.html");

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms of Service" },
        ]}
        label="Legal"
        heading={
          <>
            Terms of <span className="gradient-text">Service</span>
          </>
        }
        description="Please read these terms carefully before using our website or engaging our services."
      />
      <section className="section section--white">
        <div className="container">
          <div
            className="policy-content"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </section>
    </>
  );
}
