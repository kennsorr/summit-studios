import { PageHero } from "@/components/PageHero";
import { getLegacyPolicyInnerHtml } from "@/lib/legacyPolicy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Summit Studios collects, uses, and protects your personal data. GDPR-aligned practices.",
};

export default function PrivacyPolicyPage() {
  const html = getLegacyPolicyInnerHtml("privacy-policy.html");

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        label="Legal"
        heading={
          <>
            Privacy <span className="gradient-text">Policy</span>
          </>
        }
        description="Your privacy matters to us. This policy explains how Summit Studios collects, uses, and protects your personal information."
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
