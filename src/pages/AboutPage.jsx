import React from 'react';
import { Link } from 'react-router-dom';
import { User, Calendar, ShieldCheck, Building2, Globe, FileCheck } from 'lucide-react';
import { CLINIC_INFO, DENTISTS, SITE_SWITCHES } from '../data/clinicData';
import { PageBanner, ConfirmTag } from '../components/SharedUI';

export function AboutPage() {
  return (
    <div>
      <PageBanner
        index="01"
        eyebrow="About & Dentists"
        title="Thoughtful care led with clarity and restraint"
        subtitle="Factual clinic overview and practitioner profiles. Credentials pulled from public listings carry a reminder for the clinic to confirm before publishing."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl text-navy">About the clinic</h2>
            <p className="text-base text-stone-ink leading-relaxed">
              {CLINIC_INFO.name} ({CLINIC_INFO.nameDevanagari}) is a multispeciality dental practice situated on the 8th floor of Skyline WealthSpace on Nathani Road, near SBI Vidyavihar Branch, Mumbai.
            </p>
            <p className="text-base text-stone-ink leading-relaxed">
              Appointments are recommended and required so each consultation allows calm discussion of options, timelines, and aftercare. As seen on Google Maps, the clinic offers a wheelchair-accessible entrance, restroom facilities, and accepts credit cards, debit cards, Google Pay, and NFC mobile payments.
            </p>
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-cream-paper hairline-all p-5 rounded-sm">
                <div className="flex items-center gap-2 text-navy font-medium mb-1.5">
                  <Globe className="w-4 h-4 text-brass-dark" aria-hidden="true" />
                  Languages Spoken
                </div>
                <p className="text-xs text-stone-ink leading-relaxed">{CLINIC_INFO.languages}</p>
              </div>
              <div className="bg-cream-paper hairline-all p-5 rounded-sm">
                <div className="flex items-center gap-2 text-navy font-medium mb-1.5">
                  <FileCheck className="w-4 h-4 text-brass-dark" aria-hidden="true" />
                  Insurance / Reimbursement
                </div>
                <p className="text-xs text-stone-ink leading-relaxed">{CLINIC_INFO.insuranceAccepted}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brass-dark">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                Equipment &amp; Premises Note
              </div>
              <p className="text-sm text-stone-ink leading-relaxed">
                {CLINIC_INFO.equipmentNote}
              </p>
              <div className="pt-3 hairline-t">
                <div className="flex items-center gap-2 text-sm font-medium text-navy mb-2">
                  <ShieldCheck className="w-4 h-4 text-brass-dark" aria-hidden="true" />
                  India Regulatory Compliance
                </div>
                <p className="text-xs text-stone-ink leading-relaxed">
                  Under the Dental Council of India / National Dental Commission Code of Ethics Regulations, 2014, patient reviews, star ratings, before-and-after smile galleries, promotional offers, and dentist photos are switched OFF on this demo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dentists Grid */}
      <section className="bg-cream-paper hairline-t hairline-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-dark mb-2">
                Practitioners
              </p>
              <h2 className="font-display text-3xl text-navy">Dental team</h2>
            </div>
            {!SITE_SWITCHES.showDentistPhotos && (
              <ConfirmTag>Dentist photos OFF (India compliance)</ConfirmTag>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DENTISTS.map((doc) => (
              <article
                key={doc.id}
                className="bg-cream hairline-all rounded-sm p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  {/* Placeholder shown for all dentists while showDentistPhotos is false */}
                  <div className="w-16 h-16 rounded-sm bg-navy-soft border border-stone-line flex items-center justify-center mb-5">
                    <User className="w-7 h-7 text-navy/60" aria-hidden="true" />
                  </div>
                  <div className="mb-2">
                    <ConfirmTag>{doc.isConfirmedName ? 'Verify credentials' : 'Editable placeholder'}</ConfirmTag>
                  </div>
                  <h3 className="font-display text-xl text-navy leading-snug">{doc.name}</h3>
                  <p className="text-xs font-mono uppercase tracking-[0.08em] text-brass-dark mt-1">
                    {doc.role}
                  </p>
                  <dl className="mt-4 space-y-2 text-xs text-stone-ink leading-relaxed">
                    <div>
                      <dt className="font-semibold text-navy">Qualifications</dt>
                      <dd>{doc.qualifications}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-navy">Registration</dt>
                      <dd>{doc.registration}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-navy">Memberships</dt>
                      <dd>{doc.memberships}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-xs text-stone-ink leading-relaxed">{doc.bio}</p>
                </div>

                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 border border-navy text-navy text-xs font-medium rounded-sm hover:bg-navy hover:text-cream transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  Request consultation
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
