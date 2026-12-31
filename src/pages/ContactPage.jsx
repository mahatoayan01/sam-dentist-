import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { PageBanner, ConfirmTag } from '../components/SharedUI';

export function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', patientStatus: 'New patient', preferredSlot: 'Morning (10 AM–1 PM)' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    setError('');
    setSent(true);
  }

  return (
    <div>
      <PageBanner
        index="08"
        eyebrow="Contact"
        title="Reach the clinic reception"
        subtitle="Call directly for appointments or send a simple contact enquiry below. Please do not enter symptoms or medical history in online forms."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-4">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-brass-dark mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-ink">Phone</p>
                <a href={CLINIC_INFO.phoneHref} className="text-lg font-medium text-navy hover:text-brass-dark">
                  {CLINIC_INFO.phoneIntl}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 pt-4 hairline-t">
              <MessageCircle className="w-5 h-5 text-brass-dark mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-ink">WhatsApp</p>
                <p className="text-sm text-navy">+{CLINIC_INFO.whatsappNumber}</p>
                {!CLINIC_INFO.whatsappConfirmed && (
                  <div className="mt-1.5"><ConfirmTag>Confirm WhatsApp number</ConfirmTag></div>
                )}
              </div>
            </div>
            <div className="flex items-start gap-3 pt-4 hairline-t">
              <Mail className="w-5 h-5 text-brass-dark mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-ink">Email</p>
                <p className="text-sm text-stone-ink">{CLINIC_INFO.email}</p>
                {!CLINIC_INFO.emailConfirmed && (
                  <div className="mt-1.5"><ConfirmTag>Editable placeholder</ConfirmTag></div>
                )}
              </div>
            </div>
            <div className="flex items-start gap-3 pt-4 hairline-t">
              <MapPin className="w-5 h-5 text-brass-dark mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone-ink">Address</p>
                <p className="text-sm text-navy leading-relaxed">{CLINIC_INFO.address.formatted}</p>
                <a
                  href={CLINIC_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-navy underline underline-offset-4 mt-1.5 hover:text-brass-dark"
                >
                  Google Maps <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 pt-4 hairline-t">
              <Clock className="w-5 h-5 text-brass-dark mt-0.5 shrink-0" aria-hidden="true" />
              <div className="text-sm text-navy">
                <p>Mon – Sat: 10:00 AM – 9:00 PM</p>
                <p className="text-stone-ink">Sunday: 10:00 AM – 2:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-cream-paper hairline-all p-6 sm:p-8 rounded-sm shadow-card">
            <h2 className="font-display text-2xl sm:text-3xl text-navy">
              New patient / general contact form
            </h2>
            <p className="mt-2 text-xs text-stone-ink leading-relaxed">
              Collects contact and visit details only — no symptoms or medical history fields.
            </p>

            {sent ? (
              <div className="mt-6 p-5 bg-navy-soft border border-navy/20 rounded-sm text-sm text-navy space-y-2">
                <p className="font-medium">Demo enquiry received locally for {form.name}.</p>
                <p className="text-xs text-stone-ink">
                  No backend or server is connected on this demo preview. Please call{' '}
                  <a href={CLINIC_INFO.phoneHref} className="underline text-navy">{CLINIC_INFO.phoneDisplay}</a>{' '}
                  directly to speak with reception.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-xs font-medium text-brass-dark underline"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-medium text-navy mb-1">Full name *</label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-medium text-navy mb-1">Phone number *</label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-medium text-navy mb-1">Email (optional)</label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-status" className="block text-xs font-medium text-navy mb-1">Patient status</label>
                    <select
                      id="c-status"
                      value={form.patientStatus}
                      onChange={(e) => setForm({ ...form, patientStatus: e.target.value })}
                      className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                    >
                      <option>New patient</option>
                      <option>Returning patient</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="c-slot" className="block text-xs font-medium text-navy mb-1">Preferred time of day</label>
                  <select
                    id="c-slot"
                    value={form.preferredSlot}
                    onChange={(e) => setForm({ ...form, preferredSlot: e.target.value })}
                    className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                  >
                    <option>Morning (10 AM–1 PM)</option>
                    <option>Afternoon (1 PM–5 PM)</option>
                    <option>Evening (5 PM–9 PM)</option>
                    <option>Sunday (10 AM–2 PM)</option>
                  </select>
                </div>
                {error && <p className="text-xs text-red-700" role="alert">{error}</p>}
                <button
                  type="submit"
                  className="px-6 py-3 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted transition-colors"
                >
                  Submit demo enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
