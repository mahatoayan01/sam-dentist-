import React from 'react';
import { MapPin, Clock, Phone, ExternalLink, Accessibility, CreditCard } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { PageBanner } from '../components/SharedUI';

export function LocationPage() {
  const embedUrl = `https://www.google.com/maps?q=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}&z=16&output=embed`;

  return (
    <div>
      <PageBanner
        index="07"
        eyebrow="Location"
        title="Finding us in Vidyavihar West"
        subtitle="8th Floor, Office No. 811, Skyline WealthSpace, C2, Nathani Road — near SBI Vidyavihar Branch, Mumbai 400086."
      >
        <a
          href={CLINIC_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted transition-colors"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
        <a
          href={CLINIC_INFO.phoneHref}
          className="inline-flex items-center gap-2 px-5 py-3 border border-navy text-navy text-sm font-medium rounded-sm hover:bg-navy-soft transition-colors"
        >
          <Phone className="w-4 h-4 text-brass-dark" aria-hidden="true" />
          {CLINIC_INFO.phoneDisplay}
        </a>
      </PageBanner>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Map Embed */}
        <div className="lg:col-span-7">
          <div className="bg-cream-paper hairline-all p-2 rounded-sm shadow-card">
            <iframe
              title="Dr. Sampat's Multispeciality Dental Clinic location map"
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[380px] sm:h-[440px] border-0 rounded-sm bg-stone-panel"
            />
          </div>
          <p className="mt-3 text-xs text-stone-ink">
            Coordinates: {CLINIC_INFO.coordinates.lat}, {CLINIC_INFO.coordinates.lng} · Plus code: {CLINIC_INFO.address.plusCode}
          </p>
        </div>

        {/* Details Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brass-dark">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Full Address
            </div>
            <p className="text-base font-medium text-navy leading-relaxed">
              {CLINIC_INFO.name}
            </p>
            <p className="text-sm text-stone-ink leading-relaxed">
              {CLINIC_INFO.address.formatted}
            </p>
            <p className="text-xs text-brass-dark font-medium">
              {CLINIC_INFO.address.floorNote}
            </p>
          </div>

          <div className="bg-cream-paper hairline-all p-6 rounded-sm">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brass-dark mb-4">
              <Clock className="w-4 h-4" aria-hidden="true" />
              Weekly Timings
            </div>
            <dl className="divide-y divide-stone-line text-sm">
              {CLINIC_INFO.timings.map((t) => (
                <div key={t.day} className="py-2 flex items-center justify-between gap-4">
                  <dt className="text-navy font-medium">{t.day}</dt>
                  <dd className="text-stone-ink font-mono text-xs">{t.hours}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-2.5 text-xs text-stone-ink">
            <p className="flex items-center gap-2 text-navy font-medium">
              <Accessibility className="w-4 h-4 text-brass-dark" aria-hidden="true" />
              Wheelchair-accessible entrance &amp; restroom
            </p>
            <p className="flex items-center gap-2 text-navy font-medium">
              <CreditCard className="w-4 h-4 text-brass-dark" aria-hidden="true" />
              Credit/debit cards, Google Pay &amp; NFC payments
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
