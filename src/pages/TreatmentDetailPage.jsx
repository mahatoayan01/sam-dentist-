import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { TREATMENTS, CLINIC_INFO } from '../data/clinicData';
import { TreatmentDiagram } from '../components/DentalDiagrams';
import { ConfirmTag } from '../components/SharedUI';

export function TreatmentDetailPage() {
  const { slug } = useParams();
  const tx = TREATMENTS.find((t) => t.slug === slug);

  if (!tx) {
    return <Navigate to="/treatments" replace />;
  }

  const bookingUrl = `/book?reason=${encodeURIComponent(tx.name)}`;

  return (
    <div>
      <section className="bg-cream-paper hairline-b wall-groove-bg">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 md:py-16">
          <Link
            to="/treatments"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.1em] text-stone-ink hover:text-navy mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All Treatments
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-dark">
                  {tx.index} / {tx.category}
                </span>
                {!tx.confirmed && <ConfirmTag />}
              </div>
              <h1 className="font-display text-4xl md:text-5xl text-navy leading-tight">
                {tx.name}
              </h1>
              <p className="mt-4 text-lg text-stone-ink leading-relaxed max-w-2xl">
                {tx.shortDesc}
              </p>
            </div>
            <TreatmentDiagram type={tx.diagramKey} className="w-16 h-16 shrink-0" />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={bookingUrl}
              className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Book this
            </Link>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 border border-navy text-navy text-sm font-medium rounded-sm hover:bg-navy-soft transition-colors"
            >
              <Phone className="w-4 h-4 text-brass-dark" aria-hidden="true" />
              Ask clinic: {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-cream-paper hairline-all p-6 rounded-sm">
            <h2 className="font-display text-2xl text-navy mb-3">What it is</h2>
            <p className="text-sm text-stone-ink leading-relaxed">{tx.whatItIs}</p>
          </div>
          <div className="bg-cream-paper hairline-all p-6 rounded-sm">
            <h2 className="font-display text-2xl text-navy mb-3">Who it&apos;s for</h2>
            <p className="text-sm text-stone-ink leading-relaxed">{tx.whoItsFor}</p>
          </div>
        </div>

        {/* Steps */}
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-navy mb-5">Typical steps</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tx.steps.map((step, i) => (
              <li key={i} className="bg-cream-paper hairline-all p-5 rounded-sm flex items-start gap-3.5">
                <span className="font-mono text-xs text-brass-dark pt-0.5 shrink-0">
                  0{i + 1}
                </span>
                <p className="text-sm text-navy leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Visits, Aftercare, Risks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-cream-paper hairline-all p-6 rounded-sm">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-brass-dark mb-2.5">
              Visits Needed
            </h3>
            <p className="text-sm text-stone-ink leading-relaxed">{tx.visitsNeeded}</p>
          </div>
          <div className="bg-cream-paper hairline-all p-6 rounded-sm">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-navy mb-2.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brass-dark" aria-hidden="true" />
              Aftercare
            </div>
            <p className="text-sm text-stone-ink leading-relaxed">{tx.aftercare}</p>
          </div>
          <div className="bg-amber-50/60 border border-brass/30 p-6 rounded-sm">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-espresso mb-2.5">
              <AlertCircle className="w-3.5 h-3.5 text-brass-dark" aria-hidden="true" />
              Possible Risks
            </div>
            <p className="text-sm text-espresso/90 leading-relaxed">{tx.risks}</p>
          </div>
        </div>

        {/* Fee note */}
        <div className="bg-cream-paper hairline-all p-6 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl text-navy">Fees &amp; Estimate</h3>
            <p className="text-sm text-stone-ink mt-1">
              {tx.fee
                ? tx.fee
                : 'No fee schedule is published online. Please call the clinic or ask during your consultation for an individual estimate.'}
            </p>
          </div>
          <Link
            to={bookingUrl}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted shrink-0"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            Book this
          </Link>
        </div>

        <p className="text-xs text-stone-ink leading-relaxed">
          General patient information only — not a substitute for an in-person clinical examination and individual advice from a registered dentist.
        </p>
      </section>
    </div>
  );
}
