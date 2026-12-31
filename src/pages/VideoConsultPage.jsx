import React from 'react';
import { Link } from 'react-router-dom';
import { Video, Calendar, Check, X, AlertCircle, ShieldCheck } from 'lucide-react';
import { SITE_SWITCHES } from '../data/clinicData';
import { PageBanner, ConfirmTag } from '../components/SharedUI';

export function VideoConsultPage() {
  return (
    <div>
      <PageBanner
        index="04"
        eyebrow="Video Consultation"
        title="Speak with a dentist remotely before visiting"
        subtitle="A calm first discussion, second opinion, braces check-in, or follow-up — conducted via Google Meet, Zoom, or WhatsApp link sent after clinic confirmation."
      >
        {SITE_SWITCHES.videoConsultRequiresConfirmation && (
          <ConfirmTag>Clinic to confirm before going live</ConfirmTag>
        )}
        <Link
          to="/book?mode=video"
          className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted transition-colors"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          Request video consultation
        </Link>
      </PageBanner>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 space-y-12">
        {/* Suitable vs Not suitable */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-cream-paper hairline-all p-6 sm:p-8 rounded-sm">
            <div className="flex items-center gap-2 text-navy font-display text-2xl mb-4">
              <Video className="w-5 h-5 text-brass-dark" aria-hidden="true" />
              Suitable for
            </div>
            <ul className="space-y-3 text-sm text-stone-ink">
              {[
                'Initial discussion before planning a clinic visit',
                'Second opinion on an existing dental plan',
                'Routine braces or aligner check-in',
                'Post-visit follow-up questions',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-cream-paper hairline-all p-6 sm:p-8 rounded-sm">
            <div className="flex items-center gap-2 text-navy font-display text-2xl mb-4">
              <AlertCircle className="w-5 h-5 text-red-700" aria-hidden="true" />
              Not suitable for
            </div>
            <ul className="space-y-3 text-sm text-stone-ink">
              {[
                'Replacing an in-person clinical examination or X-ray',
                'Performing any dental procedure or treatment',
                'Dental emergencies, severe swelling, bleeding, or injury',
                'Urgent care affecting breathing or swallowing (dial 112 / 108)',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <X className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* How it works */}
        <div className="bg-cream-paper hairline-all p-6 sm:p-8 rounded-sm">
          <h2 className="font-display text-2xl sm:text-3xl text-navy mb-5">
            How video requests work
          </h2>
          <p className="text-sm text-stone-ink leading-relaxed mb-6 max-w-2xl">
            This website does not include built-in video calling. After you submit a booking request, the clinic reviews availability and replies with a Google Meet, Zoom, or WhatsApp call link once confirmed.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { n: '01', t: 'Send request', d: 'Choose Video consultation on the booking form, enter your current country and state, and confirm consent.' },
              { n: '02', t: 'Clinic confirms', d: 'Nothing is confirmed until the clinic replies with an approved slot and payment instructions (if applicable).' },
              { n: '03', t: 'Join via link', d: 'The clinic sends your Google Meet, Zoom, or WhatsApp link directly. A parent or guardian must join for anyone under 18.' },
            ].map((s) => (
              <div key={s.n} className="bg-cream hairline-all p-5 rounded-sm">
                <p className="font-mono text-xs text-brass-dark mb-2">{s.n}</p>
                <h3 className="font-display text-lg text-navy mb-1.5">{s.t}</h3>
                <p className="text-xs text-stone-ink leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Teledentistry regulatory note */}
        <div className="bg-navy-soft border border-navy/15 rounded-sm p-6 flex items-start gap-3.5">
          <ShieldCheck className="w-5 h-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs text-navy/90 leading-relaxed space-y-1.5">
            <p className="font-semibold text-navy">
              India Teledentistry Guidance (Telemedicine Practice Guidelines, 2020)
            </p>
            <p>
              In India, remote dental consultations follow the MoHFW / NITI Aayog Telemedicine Practice Guidelines (2020) alongside Dental Council of India / National Dental Commission ethics regulations. Explicit patient consent is required, a parent or guardian must consent and participate for patients under 18, and remote consultations cannot replace physical examination or prescribe restricted medications without in-person evaluation. Because standalone NDC teledentistry wording evolves, this feature is tagged <strong>Clinic to confirm before going live</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
