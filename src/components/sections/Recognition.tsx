import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, Mic, Newspaper } from "lucide-react";
import { siteConfig } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";

const groupHeading =
  "font-display font-bold text-[length:var(--fs-lg)] text-[var(--ink)] tracking-tight";
const itemTitle =
  "font-body font-bold text-[length:var(--fs-body)] text-[var(--ink)] leading-snug text-balance";
const itemMeta = "font-body text-[length:var(--fs-sm)] text-[var(--muted)] leading-[1.55]";

/** Home page summary: text only. Photos, the magazine article and details are on /recognition. */
export function Recognition() {
  const r = siteConfig.recognition;

  return (
    <section id="publications" className="w-full pb-[var(--section-space)]">
      <div className="max-w-[var(--container)] mx-auto px-[var(--gutter)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
          <div className="flex flex-col gap-3 min-w-0">
            <Eyebrow sectionId="publications">{r.eyebrow}</Eyebrow>
            <SectionHeading>{r.heading}</SectionHeading>
          </div>
          <Link
            href={r.detailsCta.href}
            className="link-highlight inline-flex items-center gap-1.5 font-body font-bold text-[1.0625rem] text-[var(--ink)] hover:text-[var(--rust)] transition-colors select-none group w-fit shrink-0 whitespace-nowrap pb-0.5"
          >
            <span>{r.detailsCta.label}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2.25} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-8 lg:mb-10">
          <div className="lg:col-span-7 flex flex-col gap-4 min-w-0 reveal">
            <h3 className={groupHeading}>{r.articlesHeading}</h3>
            <Card variant="bordered" tone="cream-2" className="!p-0 flex-1 flex flex-col overflow-hidden">
              <ul className="flex-1 flex flex-col divide-y divide-[var(--ink)]/15">
                {r.articles.map((a) => (
                  <li key={a.href} className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 px-5 md:px-6 py-4">
                    <div className="min-w-0">
                      <h4 className={`${itemTitle} mb-1`}>{a.title}</h4>
                      <p className={itemMeta}>{a.meta}</p>
                    </div>
                    <ExternalLink href={a.href} label={r.readLabel} about={a.title} />
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8 min-w-0">
            <div className="flex flex-col gap-4 reveal">
              <h3 className={groupHeading}>{r.researchHeading}</h3>
              <Card variant="bordered" tone="sage" className="flex items-start gap-4">
                <FileText className="w-7 h-7 shrink-0 text-[var(--rust)]" strokeWidth={1.75} aria-hidden="true" />
                <div className="min-w-0">
                  <h4 className={`${itemTitle} mb-1`}>{r.research.title}</h4>
                  <p className={itemMeta}>{r.research.meta}</p>
                  <p className={`${itemMeta} mb-2.5`}>{r.research.institution}</p>
                  <ExternalLink href={r.research.href} label={r.readLabel} about={r.research.title} />
                </div>
              </Card>
            </div>

            <div className="flex flex-col gap-4 flex-1 reveal">
              <h3 className={groupHeading}>{r.booksHeading}</h3>
              <Card variant="bordered" tone="sand" className="!py-1 flex-1 flex flex-col">
                <ul className="flex-1 flex flex-col divide-y divide-[var(--ink)]/15">
                  {r.books.map((b) => (
                    <li key={b.href} className="flex-1 flex items-center gap-3 py-3.5">
                      <BookOpen className="w-5 h-5 shrink-0 text-[var(--rust)]" strokeWidth={1.75} aria-hidden="true" />
                      <div className="flex-1 min-w-0 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <div>
                          <h4 className={itemTitle}>{b.title}</h4>
                          <p className={itemMeta}>{b.role}</p>
                        </div>
                        <ExternalLink href={b.href} label={b.linkLabel} about={b.title} />
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-7 flex flex-col gap-4 min-w-0 reveal">
            <h3 className={groupHeading}>{r.speakingHeading}</h3>
            <Card variant="bordered" tone="blush" className="flex-1 flex items-start gap-4">
              <Mic className="w-7 h-7 shrink-0 text-[var(--rust)]" strokeWidth={1.75} aria-hidden="true" />
              <div className="min-w-0 h-full flex flex-col items-start">
                <h4 className={`${itemTitle} mb-1`}>{r.speaking.title}</h4>
                <p className={itemMeta}>{r.speaking.organiser}</p>
                <p className={`${itemMeta} mb-3`}>{r.speaking.dateVenue}</p>
                <p className={`${itemMeta} mb-5`}>
                  <strong className="text-[var(--ink)]">Panel:</strong> {r.speaking.panel}
                </p>
                <Button href="/recognition#speaking" variant="outline" showArrow className="mt-auto !py-2 !px-4 text-[length:var(--fs-sm)] whitespace-nowrap">
                  View details
                </Button>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 min-w-0 reveal">
            <h3 className={groupHeading}>{r.mediaHeading}</h3>
            <Card variant="bordered" tone="cream-2" className="flex-1 flex items-start gap-4">
              <Newspaper className="w-7 h-7 shrink-0 text-[var(--rust)]" strokeWidth={1.75} aria-hidden="true" />
              <div className="min-w-0 h-full flex flex-col items-start">
                <h4 className={`${itemTitle} mb-1`}>{r.media.title}</h4>
                <p className={`${itemMeta} mb-3`}>{r.media.meta}</p>
                <p className={`${itemMeta} mb-5`}>{r.media.short}</p>
                <Button href="/recognition#media" variant="outline" showArrow className="mt-auto !py-2 !px-4 text-[length:var(--fs-sm)] whitespace-nowrap">
                  View details
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
