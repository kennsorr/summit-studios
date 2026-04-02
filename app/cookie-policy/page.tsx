import { PageHero } from "@/components/PageHero";
import { getLegacyPolicyInnerHtml } from "@/lib/legacyPolicy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How Summit Studios uses cookies and similar technologies on summitstudios.ae.",
};

export default function CookiePolicyPage() {
  const html = getLegacyPolicyInnerHtml("cookie-policy.html");

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cookie Policy" }]}
        label="Legal"
        heading={
          <>
            Cookie <span className="gradient-text">Policy</span>
          </>
        }
        description="Transparency about cookies and tracking technologies we use on our website."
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
