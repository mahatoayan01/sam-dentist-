import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';
import { PageBanner } from '../components/SharedUI';

export function PrivacyDisclaimerPage() {
  return (
    <div>
      <PageBanner
        index="10"
        eyebrow="Legal & Patient Notices"
        title="Privacy Policy & Disclaimer"
        subtitle="Clear boundaries on demo data, informational content, dental advertising compliance, and patient privacy."
      />

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 space-y-10 text-sm text-stone-ink leading-relaxed">
        <div className="bg-brass-soft border border-brass/30 p-6 rounded-sm text-espresso">
          <h2 className="font-display text-2xl text-espresso mb-2">Demo preview notice</h2>
          <p>
            This website is a standalone demo preview prepared for <strong>{CLINIC_INFO.name}</strong> and is <strong>not the official clinic website</strong>. It carries a <code>noindex, nofollow</code> meta tag and contains editable placeholders and clearly labelled sample images.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-2xl text-navy">Medical &amp; dental disclaimer</h2>
          <p>
            Content across this site — including treatment overviews, navigation shortcuts, and draft health articles — is general patient education only. It is not medical advice, does not provide a diagnosis or symptom check, and cannot replace an in-person clinical examination by a registered dentist.
          </p>
          <p>
            For swelling that affects breathing or swallowing, bleeding that will not stop, or serious facial or jaw injury, seek emergency medical care immediately or dial <strong>112</strong> / <strong>108</strong> in India.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-2xl text-navy">Data privacy &amp; no-backend notice</h2>
          <p>
            This demo runs purely as static client-side code with no server, database, or real payment processor. Forms do not store real patient data on any remote server, and the online payment step is strictly a ₹0 demo preview that asks for no card or bank details.
          </p>
          <p>
            Do not submit symptoms, medical history, X-rays, or sensitive personal health records through demo forms or the demo owner login.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-2xl text-navy">Advertising &amp; teledentistry compliance (India)</h2>
          <p>
            Structured with conservative settings guided by the Dental Council of India / National Dental Commission <em>Revised Dentists (Code of Ethics) Regulations, 2014</em> and the MoHFW / NITI Aayog <em>Telemedicine Practice Guidelines, 2020</em>. Patient reviews, star ratings, before-and-after galleries, promotional offers, and dentist photographs are switched OFF.
          </p>
        </div>

        <div className="space-y-2 pt-4 hairline-t text-xs">
          <p><strong>Clinic contact:</strong> {CLINIC_INFO.phoneIntl}</p>
          <p><strong>Address:</strong> {CLINIC_INFO.address.formatted}</p>
        </div>
      </section>
    </div>
  );
}
