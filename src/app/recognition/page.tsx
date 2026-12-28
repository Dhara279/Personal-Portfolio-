import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, Mic, Newspaper } from "lucide-react";
import { siteConfig } from "@/content/site";
import { caseStudies } from "@/content/case-studies";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { BackToTop } from "@/components/ui/BackToTop";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ReadingProgress } from "@/components/motion/ReadingProgress";

export const metadata = {
  title: "Publications & professional recognition · Dhara Patadia",
  description: "Technical publications, academic research, books, media coverage and public speaking by Dhara Patadia.",
};

const h2 = "font-display font-extrabold text-[1.5rem] md:text-[1.75rem] text-[var(--ink)] mb-6";
const h3 = "font-display font-bold text-[1.1875rem] md:text-[1.3125rem] text-[var(--ink)] leading-snug text-balance";
const meta = "font-body font-semibold text-[length:var(--fs-sm)] text-[var(--terracotta-strong)] leading-[1.6]";
const body = "font-body text-[length:var(--fs-base)] text-[var(--muted)] leading-[1.7]";
const wrap = "max-w-[960px] mx-auto mb-14 md:mb-16 scroll-mt-24";

export default function RecognitionPage() {
  const r = siteConfig.recognition;
  const msc = caseStudies.find((c) => c.slug === "msc-research")!;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--cream)] text-[var(--ink)]">
      <Header />
      <ReadingProgress />
      <main id="main-content" className="cs-page-fade flex-1 w-full max-w-[var(--container)] mx-auto px-[var(--gutter)] pt-8 pb-20">
        <div className="max-w-[960px] mx-auto mb-8">
          <Link
            href="/#publications"
            className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[var(--ink-soft)] hover:text-[var(--terracotta-strong)] transition-colors duration-200 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to home</span>
          </Link>
        </div>

        <header className="max-w-[960px] mx-auto mb-12 md:mb-14">
          <Eyebrow>{r.eyebrow}</Eyebrow>
          <h1 className="font-display font-extrabold text-[2.25rem] sm:text-[3rem] md:text-[3.5rem] text-[var(--ink)] tracking-tight leading-[1.1] mt-3">
            {r.heading}
          </h1>
        </header>

        <section id="articles" className={wrap}>
          <h2 className={h2}>{r.articlesHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {r.articles.map((a) => (
              <Card key={a.href} variant="bordered" tone="cream-2" className="flex flex-col items-start">
                <h3 className={`${h3} mb-1.5`}>{a.title}</h3>
                <p className={`${meta} mb-3`}>{a.meta}</p>
                <p className={`${body} mb-4`}>{a.summary}</p>
                <div className="mt-auto">
                  <ExternalLink href={a.href} label={r.readLabel} about={a.title} />
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="research" className={wrap}>
          <h2 className={h2}>{r.researchHeading}</h2>
          <Card variant="bordered" tone="sage">
            <h3 className={`${h3} mb-1.5`}>{r.research.title}</h3>
            <p className={`${meta} mb-6`}>
              {r.research.meta} · {r.research.institution}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7 mb-6">
              {msc.overview.map((o) => (
                <div key={o.label}>
                  <h4 className="font-display font-bold text-[1.0625rem] text-[var(--ink)] mb-1.5">{o.label}</h4>
                  <p className="font-body text-[0.9375rem] text-[var(--muted)] leading-relaxed">{o.text}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {r.research.pdf && (
                <Button href={r.research.pdf} variant="primary" className="!py-2.5 !px-4 text-[length:var(--fs-sm)] whitespace-nowrap">
                  Read dissertation (PDF)
                </Button>
              )}
              <Button href="/work/msc-research" variant="outline" className="!py-2.5 !px-4 text-[length:var(--fs-sm)] whitespace-nowrap">
                View case study
              </Button>
              <ExternalLink href={r.research.href} label={r.readLabel} about={r.research.title} />
            </div>
          </Card>
        </section>

        <section id="books" className={wrap}>
          <h2 className={h2}>{r.booksHeading}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {r.books.map((b) => (
              <Card key={b.href} variant="bordered" tone="sand" className="flex items-start gap-4">
                <BookOpen className="w-7 h-7 shrink-0 text-[var(--rust)]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3 className={h3}>{b.title}</h3>
                  <p className={`${meta} mb-3`}>{b.role}</p>
                  <ExternalLink href={b.href} label={b.linkLabel} about={b.title} />
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="media" className={wrap}>
          <h2 className={h2}>{r.mediaHeading}</h2>
          <Card variant="bordered" tone="cream-2">
            <a
              href={r.media.full}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${r.media.linkLabel} (opens in a new tab)`}
              className="block overflow-hidden rounded-[10px] border-2 border-[var(--ink)] bg-white mb-6"
            >
              <Image src={r.media.full} alt={r.media.alt} width={1600} height={1131} unoptimized className="w-full h-auto" />
            </a>
            <div className="flex items-start gap-3 mb-1.5">
              <Newspaper className="w-6 h-6 mt-0.5 shrink-0 text-[var(--rust)]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className={h3}>{r.media.title}</h3>
            </div>
            <p className={`${meta} mb-3`}>{r.media.meta}</p>
            <p className={`${body} mb-5 max-w-[68ch]`}>{r.media.text}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={r.media.full}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center justify-center px-4 py-2.5 tracking-tight text-[length:var(--fs-sm)] whitespace-nowrap"
              >
                {r.media.linkLabel}
              </a>
              <ExternalLink href={r.media.platformHref} label={r.media.platformLabel} about="featured platform" />
            </div>
          </Card>
        </section>

        <section id="speaking" className={`${wrap} !mb-0`}>
          <h2 className={h2}>{r.speakingHeading}</h2>
          <Card variant="bordered" tone="blush">
            <div className="flex items-start gap-3 mb-1.5">
              <Mic className="w-6 h-6 mt-0.5 shrink-0 text-[var(--rust)]" strokeWidth={1.75} aria-hidden="true" />
              <h3 className={h3}>{r.speaking.title}</h3>
            </div>
            <p className={meta}>{r.speaking.organiser}</p>
            <p className={`${meta} mb-4`}>{r.speaking.dateVenue}</p>
            <p className={body}>
              <strong className="text-[var(--ink)]">Panel:</strong> {r.speaking.panel}
            </p>
            <p className={`${body} mb-4`}>
              <strong className="text-[var(--ink)]">Topic:</strong> {r.speaking.topic}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {r.speaking.focus.map((f) => (
                <Chip key={f} tone="white" className="!px-3 !py-1">
                  {f}
                </Chip>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[1.28fr_0.8fr] gap-3 mb-3">
              {r.speaking.photos.map((p, i) => (
                <div
                  key={p.src}
                  className={`relative overflow-hidden rounded-[10px] border-2 border-[var(--ink)] ${
                    i === 0 ? "aspect-[1.28]" : "aspect-[0.8]"
                  }`}
                >
                  <Image src={p.src} alt={p.alt} fill unoptimized sizes="560px" className="object-cover" />
                </div>
              ))}
            </div>
            <p className="font-body text-[length:var(--fs-sm)] text-[var(--muted)] leading-[1.55] mb-4">{r.speaking.photoNote}</p>
            <ExternalLink href={r.speaking.href} label={r.speaking.linkLabel} about="AICRA" />
          </Card>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
