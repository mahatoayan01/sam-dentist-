import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { FAQ_ITEMS, HYGIENE_STANDARDS, VISIT_STEPS, CLINIC_TOUR_ITEMS, CLINIC_INFO } from '../data/clinicData';
import { PageBanner, EditorialImage } from '../components/SharedUI';

export function PatientGuidePage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div>
      <PageBanner
        index="05"
        eyebrow="Patient Guide"
        title="Preparing for your visit & clinic standards"
        subtitle="Practical notes on appointments, accessibility, payment methods, hygiene placeholders, and common questions."
      />

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 space-y-16">
        {/* Visit Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl text-navy mb-5">How a visit works</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VISIT_STEPS.map((s) => (
                <div key={s.step} className="bg-cream-paper hairline-all p-5 rounded-sm">
                  <p className="font-mono text-[11px] text-brass-dark mb-2">STEP {s.step}</p>
                  <h3 className="font-display text-lg text-navy mb-1.5">{s.title}</h3>
                  <p className="text-xs text-stone-ink leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-cream-paper hairline-all p-6 rounded-sm h-full">
              <h3 className="font-display text-2xl text-navy mb-4">Verified clinic amenities</h3>
              <ul className="space-y-3 text-sm text-stone-ink">
                {CLINIC_INFO.amenities.map((a) => (
                  <li key={a} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 pt-4 hairline-t text-xs text-stone-ink leading-relaxed">
                Languages: {CLINIC_INFO.languages}
              </p>
            </div>
          </div>
        </div>

        {/* Hygiene & Sterilisation */}
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <ShieldCheck className="w-6 h-6 text-brass-dark" aria-hidden="true" />
            <h2 className="font-display text-3xl text-navy">Hygiene &amp; sterilisation</h2>
          </div>
          <p className="text-sm text-stone-ink mb-6 max-w-2xl">
            Every protocol below is marked &ldquo;Sample: confirm with clinic&rdquo; because specific equipment and sterilisation logs were not independently verified on the public listing.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HYGIENE_STANDARDS.map((item) => (
              <div key={item.id} className="bg-cream-paper hairline-all p-5 rounded-sm space-y-2.5">
                <span className="inline-block rounded-sm bg-brass-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-brass-dark border border-brass/30">
                  {item.status}
                </span>
                <h3 className="font-display text-lg text-navy">{item.title}</h3>
                <p className="text-xs text-stone-ink leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Tour Gallery */}
        <div>
          <h2 className="font-display text-3xl text-navy mb-2">Clinic tour gallery</h2>
          <p className="text-sm text-stone-ink mb-6">
            Sample images are clearly labelled and should be replaced with the clinic&apos;s own verified photographs.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLINIC_TOUR_ITEMS.map((item) => (
              <div key={item.id}>
                <EditorialImage image={item.image} aspect="aspect-[4/3]" className="rounded-sm hairline-all" />
                <h3 className="font-display text-base text-navy mt-3">{item.title}</h3>
                <p className="text-xs text-stone-ink mt-1 leading-relaxed">{item.actualDescription}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Full FAQ */}
        <div>
          <h2 className="font-display text-3xl text-navy mb-6">Frequently asked questions</h2>
          <div className="divide-y divide-stone-line hairline-t hairline-b">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left font-medium text-navy hover:text-brass-dark"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-brass-dark' : 'text-stone-ink'}`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 text-sm text-stone-ink leading-relaxed max-w-3xl">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
