import React from 'react';
import { Phone, AlertTriangle, Clock, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicData';
import { PageBanner } from '../components/SharedUI';

export function DentalEmergencyPage() {
  return (
    <div>
      <PageBanner
        index="03"
        eyebrow="Dental Emergency"
        title="Urgent dental guidance & emergency numbers"
        subtitle="If you are experiencing a severe dental or facial issue, call the clinic or seek immediate emergency medical care."
      >
        <a
          href={CLINIC_INFO.phoneHref}
          className="inline-flex items-center gap-2 px-6 py-3.5 bg-red-700 text-white text-sm font-semibold rounded-sm hover:bg-red-800 transition-colors shadow-card"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call Clinic Now: {CLINIC_INFO.phoneDisplay}
        </a>
        <a
          href="tel:112"
          className="inline-flex items-center gap-2 px-6 py-3.5 border border-red-700 text-red-800 text-sm font-semibold rounded-sm hover:bg-red-50 transition-colors"
        >
          Dial 112 (India Emergency)
        </a>
      </PageBanner>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-14 space-y-10">
        {/* Critical medical emergency warning */}
        <div
          role="alert"
          className="bg-red-50 border-2 border-red-300 rounded-sm p-6 sm:p-8"
        >
          <div className="flex items-start gap-3.5">
            <AlertTriangle className="w-6 h-6 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-display text-2xl text-red-900">
                Seek emergency medical care right away
              </h2>
              <p className="mt-2 text-sm text-red-900/90 leading-relaxed">
                Go immediately to the nearest hospital emergency department or call an ambulance if you have any of the following:
              </p>
              <ul className="mt-4 space-y-2 text-sm font-medium text-red-950 list-disc pl-5">
                <li>Swelling in the face, neck, floor of mouth, or jaw that affects breathing or swallowing</li>
                <li>Bleeding from the mouth or gums that will not stop with gentle firm pressure</li>
                <li>A serious injury or trauma to the face, jaw, or teeth</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Verified India emergency numbers */}
        <div>
          <h2 className="font-display text-2xl text-navy mb-4">
            Official emergency numbers — India
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CLINIC_INFO.emergencyNumbers.map((em) => (
              <div
                key={em.number}
                className="bg-cream-paper hairline-all p-6 rounded-sm flex items-start justify-between gap-4"
              >
                <div>
                  <p className="font-display text-4xl text-navy">{em.number}</p>
                  <p className="mt-2 text-xs text-stone-ink leading-relaxed">{em.label}</p>
                </div>
                <a
                  href={`tel:${em.number}`}
                  className="px-4 py-2 bg-navy text-cream text-xs font-medium rounded-sm hover:bg-navy-muted shrink-0"
                >
                  Call {em.number}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Clinic hours & location for urgent dental calls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brass-dark">
              <Clock className="w-4 h-4" aria-hidden="true" />
              Clinic Hours
            </div>
            <p className="text-sm font-medium text-navy">Mon – Sat: 10:00 AM – 9:00 PM</p>
            <p className="text-sm text-stone-ink">Sunday: 10:00 AM – 2:00 PM</p>
            <p className="text-xs text-stone-ink pt-1">
              Outside clinic hours, do not wait for a reply to an online message if you have severe swelling, fever, bleeding, or trauma.
            </p>
          </div>
          <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brass-dark">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Clinic Address
            </div>
            <p className="text-sm text-navy leading-relaxed">{CLINIC_INFO.address.formatted}</p>
            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-navy underline underline-offset-4 hover:text-brass-dark"
            >
              Open directions on Google Maps
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="text-xs text-stone-ink">
          Note: Video consultations are not suitable for dental emergencies. For non-emergency urgent advice, please call{' '}
          <a href={CLINIC_INFO.phoneHref} className="underline text-navy">{CLINIC_INFO.phoneDisplay}</a>{' '}
          or request a <Link to="/book" className="underline text-navy">clinic visit</Link>.
        </p>
      </section>
    </div>
  );
}
