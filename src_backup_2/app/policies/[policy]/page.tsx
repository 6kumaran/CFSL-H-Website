import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { policies } from "../../../data/policies";
import { siteConfig } from "../../../lib/site-config";

type Props = { params: Promise<{ policy: string }> };

export function generateStaticParams() {
  return policies.map((p) => ({ policy: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { policy } = await params;
  const p = policies.find((x) => x.slug === policy);
  return p ? { title: p.title, description: p.intro } : {};
}

export default async function PolicyPage({ params }: Props) {
  const { policy } = await params;
  const p = policies.find((x) => x.slug === policy);
  if (!p) notFound();

  return (
    <section className="section page-content">
      <div className="site-container">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link href="/">Home</Link> / <span aria-current="page">{p.title}</span>
        </nav>
        <article className="page-article">
          <h1>{p.title}</h1>
          <p>{p.intro}</p>
          {p.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((t, i) => <p key={i}>{t}</p>)}
            </section>
          ))}
          <p><small>Last reviewed: {siteConfig.lastReviewed}</small></p>
        </article>
      </div>
    </section>
  );
}
