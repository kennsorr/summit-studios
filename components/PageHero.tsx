import Link from "next/link";

type Crumb = { label: string; href?: string };

export function PageHero({
  breadcrumbs,
  label,
  heading,
  description,
}: {
  breadcrumbs: Crumb[];
  label: string;
  heading: React.ReactNode;
  description: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          <div className="breadcrumbs">
            {breadcrumbs.map((c, i) => (
              <span key={`${c.label}-${i}`}>
                {i > 0 && <span>›</span>}
                {c.href ? (
                  <Link href={c.href}>{c.label}</Link>
                ) : (
                  <span>{c.label}</span>
                )}
              </span>
            ))}
          </div>
          <span className="section__label">{label}</span>
          <h1>{heading}</h1>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}
