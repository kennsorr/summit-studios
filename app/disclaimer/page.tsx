import { PageHero } from "@/components/PageHero";
import { getLegacyPolicyInnerHtml } from "@/lib/legacyPolicy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important limitations and disclaimers regarding Summit Studios website content and services.",
};

export default function DisclaimerPage() {
  const html = getLegacyPolicyInnerHtml("disclaimer.html");

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Disclaimer" }]}
        label="Legal"
        heading={<span className="gradient-text">Disclaimer</span>}
        description="Please read this disclaimer carefully before using the Summit Studios website or engaging our services."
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
