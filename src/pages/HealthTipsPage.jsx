import React from 'react';
import { HEALTH_ARTICLES } from '../data/clinicData';
import { PageBanner, EditorialImage, DraftTag } from '../components/SharedUI';

export function HealthTipsPage() {
  return (
    <div>
      <PageBanner
        index="06"
        eyebrow="Dental Health Tips"
        title="Educational reading drafts"
        subtitle="Plain-language notes written as drafts for review and approval by the dentist before public release. General information only — not personal medical advice."
      />

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14 space-y-12">
        {HEALTH_ARTICLES.map((article, idx) => (
          <article
            key={article.slug}
            id={article.slug}
            className="bg-cream-paper hairline-all rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <EditorialImage
                image={article.image}
                aspect="aspect-[4/3] lg:aspect-auto lg:h-full"
                className="min-h-[240px]"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-brass-dark">
                  0{idx + 1} / {article.category}
                </span>
                <span className="text-xs text-stone-ink">· {article.readTime}</span>
              </div>
              <DraftTag>{article.draftLabel}</DraftTag>
              <h2 className="font-display text-2xl sm:text-3xl text-navy leading-snug">
                {article.title}
              </h2>
              <p className="text-sm text-stone-ink leading-relaxed font-medium">
                {article.summary}
              </p>
              <div className="pt-3 space-y-4 hairline-t">
                {article.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="font-display text-lg text-navy mb-1">{sec.heading}</h3>
                    <p className="text-sm text-stone-ink leading-relaxed">{sec.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
