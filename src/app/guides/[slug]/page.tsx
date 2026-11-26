import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GuideCard from "@/components/GuideCard";
import { notFound } from "next/navigation";
import Icon, { ArrowCircle } from "@/components/Icon";
import { CtaBand } from "@/components/PageParts";
import { getGuide, guides, type Block } from "@/lib/guides";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  return g ? { title: g.title, description: g.summary } : {};
}

function Render({ b }: { b: Block }) {
  switch (b.type) {
    case "h2":
      return <h2>{b.text}</h2>;
    case "p":
      return <p>{b.text}</p>;
    case "ul":
      return (
        <ul>
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {b.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      );
    case "tip":
      return (
        <aside className="gd-tip">
          <b>Tip</b>
          <p>{b.text}</p>
        </aside>
      );
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const more = guides.filter((x) => x.slug !== g.slug).slice(0, 3);

  return (
    <main id="main">
      <section className="page-hero gd-hero" id="top">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="wrap" data-enter>
          <Link href="/guides" className="gd-back">
            <Icon name="left" size={14} /> All guides
          </Link>
          <p className="eyebrow">
            <span className="eyebrow-n">{g.category}</span>
            {g.minutes} min read
          </p>
          <h1>{g.title}</h1>
          <p className="lede page-hero-lede">{g.summary}</p>
        </div>
      </section>

      <section className="section gd-body-wrap">
        {g.cover && (
          <div className="wrap">
            <div className="gd-banner">
              <Image src={g.cover} alt="" fill priority sizes="(max-width: 1300px) 100vw, 1240px" />
            </div>
          </div>
        )}
        <div className="wrap gd-layout">
          <article className="gd-prose">
            {g.body.map((b, i) => (
              <Render key={i} b={b} />
            ))}
          </article>
          <aside className="gd-aside">
            <div className="gd-aside-card">
              <p className="gd-aside-title">Taking delivery soon?</p>
              <p>We check 150+ points at the showroom and send a photo report in about two hours.</p>
              <Link href="/contact" className="btn btn-white btn-block">
                Book Your PDI
                <ArrowCircle />
              </Link>
              <Link href="/sample-report" className="gd-aside-link">
                See a sample report <Icon name="arrow" size={14} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="gd-more-title">More guides</h2>
          <ul className="gd-grid">
            {more.map((m) => (
              <li key={m.slug}>
                <GuideCard g={m} summary={false} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
