import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import { TreatmentDiagram } from '../components/DentalDiagrams';
import { PageBanner, ConfirmTag } from '../components/SharedUI';

const CATEGORIES = ['All', 'Preventive', 'Restorative', 'Prosthodontics', 'Orthodontics', 'Surgical', 'Cosmetic', 'Paediatric'];

export function TreatmentsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === selectedCategory);

  return (
    <div>
      <PageBanner
        index="02"
        eyebrow="Treatments"
        title="Dental care options, plainly described"
        subtitle="Filter by area of care. Treatments not explicitly confirmed on the clinic's listings are visibly tagged 'Sample: confirm with clinic'."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
        {/* Filter bar */}
        <div
          className="flex flex-wrap items-center gap-2 pb-8 hairline-b"
          role="group"
          aria-label="Filter treatments by category"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors ${
                  active
                    ? 'bg-navy text-cream border-navy'
                    : 'bg-cream-paper text-stone-ink border-stone-line hover:border-navy hover:text-navy'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-xs font-mono uppercase tracking-[0.1em] text-stone-ink">
          Showing {filtered.length} treatment{filtered.length === 1 ? '' : 's'}
        </p>

        {/* Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((tx) => (
            <Link
              key={tx.slug}
              to={`/treatments/${tx.slug}`}
              className="group bg-cream-paper hairline-all rounded-sm p-6 flex flex-col justify-between gap-5 hover:border-navy/50 hover:shadow-card transition-all"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <TreatmentDiagram type={tx.diagramKey} className="w-11 h-11" />
                  <span className="font-mono text-[11px] text-stone-ink">{tx.index}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-brass-dark">
                    {tx.category}
                  </span>
                  {!tx.confirmed && <ConfirmTag />}
                </div>
                <h2 className="font-display text-2xl text-navy group-hover:text-brass-dark transition-colors">
                  {tx.name}
                </h2>
                <p className="mt-2 text-sm text-stone-ink leading-relaxed">{tx.shortDesc}</p>
              </div>
              <div className="pt-4 hairline-t flex items-center justify-between text-xs font-medium text-navy">
                <span>View steps, aftercare &amp; risks</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
