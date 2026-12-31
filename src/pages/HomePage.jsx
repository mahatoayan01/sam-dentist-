import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  Instagram,
  AlertCircle,
  Accessibility,
  CreditCard,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CLINIC_IMAGES,
  CLINIC_TOUR_ITEMS,
  BRING_YOU_IN_SHORTCUTS,
  TREATMENTS,
  VISIT_STEPS,
  HYGIENE_STANDARDS,
  FAQ_ITEMS,
  INSTAGRAM_PLACEHOLDERS,
  HEALTH_ARTICLES,
  SITE_SWITCHES,
} from '../data/clinicData';
import { TreatmentDiagram } from '../components/DentalDiagrams';
import { SectionHeader, EditorialImage, ConfirmTag, DraftTag } from '../components/SharedUI';

export function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);
  const [npForm, setNpForm] = useState({ name: '', phone: '', email: '', preferredTime: 'Morning (10 AM–1 PM)', visitType: 'New patient visit' });
  const [npSubmitted, setNpSubmitted] = useState(false);
  const [npError, setNpError] = useState('');

  const featuredTreatments = TREATMENTS.slice(0, 6);

  function handleNewPatientSubmit(e) {
    e.preventDefault();
    if (!npForm.name.trim() || !npForm.phone.trim()) {
      setNpError('Please enter your name and phone number.');
      return;
    }
    setNpError('');
    setNpSubmitted(true);
  }

  return (
    <div>
      {/* HERO — Asymmetric Swiss-Editorial split */}
      <section className="bg-cream-paper hairline-b wall-groove-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 animate-rise">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brass-dark mb-4">
                Vidyavihar West · Mumbai 400086
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-navy leading-[1.08] tracking-tight">
                Unhurried dental care, clearly explained.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-stone-ink leading-relaxed max-w-xl">
                {CLINIC_INFO.name} welcomes adults and children on the 8th floor of Skyline WealthSpace for preventive, restorative, prosthodontic, and implant consultations by appointment.
              </p>
              <p className="mt-1.5 text-sm text-navy/65">{CLINIC_INFO.nameDevanagari}</p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted transition-colors shadow-card"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  Book Appointment
                </Link>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-navy text-navy text-sm font-medium rounded-sm hover:bg-navy-soft transition-colors"
                >
                  <Phone className="w-4 h-4 text-brass-dark" aria-hidden="true" />
                  Call {CLINIC_INFO.phoneDisplay}
                </a>
                {SITE_SWITCHES.showVideoConsult && (
                  <Link
                    to="/video-consultation"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-espresso hover:text-brass-dark underline underline-offset-4 transition-colors"
                  >
                    Video consultation
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              {/* Hairline Info Strip */}
              <div className="mt-10 pt-6 hairline-t grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-brass-dark mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-stone-ink">
                      Clinic Timings
                    </p>
                    <p className="text-sm font-medium text-navy mt-0.5">
                      Mon – Sat: 10:00 AM – 9:00 PM
                    </p>
                    <p className="text-sm text-stone-ink">
                      Sunday: 10:00 AM – 2:00 PM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brass-dark mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-stone-ink">
                      Location
                    </p>
                    <p className="text-sm font-medium text-navy mt-0.5">
                      811, Skyline WealthSpace, C2, Nathani Rd
                    </p>
                    <p className="text-sm text-stone-ink">
                      Near SBI Vidyavihar Branch, Mumbai
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Architectural Visual */}
            <div className="lg:col-span-5">
              <div className="p-2.5 bg-cream hairline-all rounded-t-[2.5rem] rounded-b-sm shadow-soft">
                <EditorialImage
                  image={CLINIC_IMAGES.hero}
                  aspect="aspect-[4/5]"
                  className="rounded-t-[2rem] rounded-b-sm"
                  priority
                />
                <div className="px-2.5 pt-3 pb-1 flex items-center justify-between gap-2 text-xs text-stone-ink">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em]">
                    8th Floor · Appointment Only
                  </span>
                  <Link
                    to="/location"
                    className="text-navy font-medium hover:text-brass-dark inline-flex items-center gap-1"
                  >
                    Directions <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "WHAT BRINGS YOU IN?" — Non-diagnostic shortcut grid */}
      <section className="bg-cream hairline-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-dark mb-2">
                01 / Quick Navigation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl text-navy">
                What brings you in?
              </h2>
            </div>
            <p className="text-xs text-stone-ink max-w-md leading-relaxed">
              These shortcuts simply guide you to relevant treatment information pages. They are not a symptom checker or medical diagnosis.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-stone-line">
            {BRING_YOU_IN_SHORTCUTS.map((item, idx) => (
              <Link
                key={item.id}
                to={`/treatments/${item.treatmentSlug}`}
                className="group bg-cream-paper hover:bg-cream-warm transition-colors p-6 border-r border-b border-stone-line flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[11px] text-brass-dark">
                    0{idx + 1}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-navy/40 group-hover:text-navy group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-display text-xl text-navy group-hover:text-espresso">
                    {item.label}
                  </h3>
                  <p className="mt-1 text-sm text-stone-ink">{item.note}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN TREATMENTS PREVIEW */}
      <section className="bg-cream-paper hairline-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
          <SectionHeader
            index="02"
            eyebrow="Treatments"
            title="Care across everyday and restorative needs"
            subtitle="Explore factual overviews of dental care options, typical steps, aftercare, and risks. Unconfirmed listings are transparently marked."
            actionLabel="View all 12 treatments"
            actionTo="/treatments"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTreatments.map((tx) => (
              <Link
                key={tx.slug}
                to={`/treatments/${tx.slug}`}
                className="group bg-cream hairline-all rounded-sm p-6 flex flex-col justify-between gap-5 hover:border-navy/40 hover:shadow-card transition-all"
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
                  <h3 className="font-display text-xl text-navy group-hover:text-brass-dark transition-colors">
                    {tx.name}
                  </h3>
                  <p className="mt-2 text-sm text-stone-ink leading-relaxed">
                    {tx.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-navy pt-3 hairline-t">
                  Read overview <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW A VISIT WORKS */}
      <section className="bg-cream hairline-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
          <SectionHeader
            index="03"
            eyebrow="How a Visit Works"
            title="A calm, predictable four-step visit"
            subtitle="Designed to give you time to ask questions before committing to any treatment plan."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-stone-line">
            {VISIT_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 bg-cream-paper border-r border-b border-stone-line"
              >
                <p className="font-mono text-xs text-brass-dark mb-4">STEP {item.step}</p>
                <h3 className="font-display text-xl text-navy mb-2.5">{item.title}</h3>
                <p className="text-sm text-stone-ink leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          {/* Verified Accessibility & Payments Strip */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-cream-paper hairline-all p-4 flex items-center gap-3">
              <Accessibility className="w-5 h-5 text-brass-dark shrink-0" aria-hidden="true" />
              <span className="text-navy">Wheelchair-accessible entrance &amp; restroom listed on Maps</span>
            </div>
            <div className="bg-cream-paper hairline-all p-4 flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-brass-dark shrink-0" aria-hidden="true" />
              <span className="text-navy">Cards, Google Pay &amp; NFC mobile payments accepted</span>
            </div>
            <Link
              to="/dental-emergency"
              className="bg-red-50/80 border border-red-200 p-4 flex items-center gap-3 text-red-900 hover:bg-red-50 transition-colors"
            >
              <AlertCircle className="w-5 h-5 text-red-700 shrink-0" aria-hidden="true" />
              <span className="font-medium">Urgent dental concern? See emergency guidance →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CLINIC TOUR GALLERY */}
      <section className="bg-cream-paper hairline-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
          <SectionHeader
            index="04"
            eyebrow="Clinic Tour"
            title="Inside a calm Vidyavihar setting"
            subtitle="All photos below are clearly marked sample images representing the atmosphere. The clinic's own verified Google Maps photos should replace these before publishing."
            actionLabel="View location details"
            actionTo="/location"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CLINIC_TOUR_ITEMS.map((item) => (
              <div key={item.id} className="flex flex-col">
                <EditorialImage image={item.image} aspect="aspect-[4/3]" className="rounded-sm hairline-all" />
                <h3 className="font-display text-lg text-navy mt-3.5">{item.title}</h3>
                <p className="text-xs text-stone-ink mt-1.5 leading-relaxed">
                  {item.actualDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HYGIENE & STERILISATION */}
      <section className="bg-navy text-cream hairline-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-soft mb-2.5 flex items-center gap-2">
                <span>05</span> / <span>Hygiene &amp; Sterilisation</span>
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-normal text-cream">
                Standards to be confirmed by the clinic
              </h2>
              <p className="mt-3 text-sm sm:text-base text-cream/80 leading-relaxed">
                No unverified equipment or sterilisation claims are made on this demo. Each placeholder below indicates what the clinic can confirm prior to going live.
              </p>
            </div>
            <ShieldCheck className="w-10 h-10 text-brass-soft shrink-0" aria-hidden="true" />
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HYGIENE_STANDARDS.map((item) => (
              <div
                key={item.id}
                className="bg-navy-deep/70 border border-white/15 rounded-sm p-5 flex flex-col gap-3"
              >
                <span className="self-start rounded-sm bg-brass/25 border border-brass-soft/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-amber-200">
                  {item.status}
                </span>
                <h3 className="font-display text-lg text-cream">{item.title}</h3>
                <p className="text-xs text-cream/75 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HEALTH ARTICLES PREVIEW */}
      <section className="bg-cream hairline-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
          <SectionHeader
            index="06"
            eyebrow="Dental Health Tips"
            title="Plain-language patient reading"
            subtitle="Educational articles prepared as drafts for clinical review by the dentist."
            actionLabel="All health tips"
            actionTo="/health-tips"
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HEALTH_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                to="/health-tips"
                className="group bg-cream-paper hairline-all rounded-sm overflow-hidden flex flex-col hover:border-navy/40 transition-colors"
              >
                <EditorialImage image={article.image} aspect="aspect-[16/10]" />
                <div className="p-5 flex-1 flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-brass-dark">
                      {article.category}
                    </span>
                    <span className="text-[11px] text-stone-ink">· {article.readTime}</span>
                  </div>
                  <h3 className="font-display text-lg text-navy group-hover:text-brass-dark leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-stone-ink leading-relaxed flex-1">
                    {article.summary}
                  </p>
                  <div className="pt-2">
                    <DraftTag />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW & NEW PATIENT FORM */}
      <section className="bg-cream-paper hairline-b">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* FAQ Preview */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-dark mb-2.5">
              07 / Common Questions
            </p>
            <h2 className="font-display text-3xl text-navy mb-6">
              Frequently asked questions
            </h2>
            <div className="divide-y divide-stone-line hairline-t hairline-b">
              {FAQ_ITEMS.slice(0, 5).map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left font-medium text-navy hover:text-brass-dark transition-colors"
                    >
                      <span className="text-sm sm:text-base">{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-brass-dark' : 'text-stone-ink'}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm text-stone-ink leading-relaxed pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <Link
              to="/patient-guide"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-brass-dark"
            >
              Read full patient guide &amp; FAQ <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* New Patient Contact Form (NO symptoms or medical history) */}
          <div className="lg:col-span-5">
            <div className="bg-cream hairline-all rounded-sm p-6 sm:p-8 shadow-card">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-dark mb-2">
                New Patient Enquiry
              </p>
              <h2 className="font-display text-2xl text-navy">
                Request a call back
              </h2>
              <p className="mt-2 text-xs text-stone-ink leading-relaxed">
                Contact and visit preferences only. Please do not enter symptoms or medical history here.
              </p>

              {npSubmitted ? (
                <div className="mt-6 p-4 bg-navy-soft border border-navy/20 rounded-sm text-sm text-navy">
                  <p className="font-medium">Demo request noted — thank you, {npForm.name}.</p>
                  <p className="mt-1 text-xs text-stone-ink">
                    This demo does not send data to a server. To reach the clinic directly, call{' '}
                    <a href={CLINIC_INFO.phoneHref} className="underline text-navy">
                      {CLINIC_INFO.phoneDisplay}
                    </a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setNpSubmitted(false);
                      setNpForm({ name: '', phone: '', email: '', preferredTime: 'Morning (10 AM–1 PM)', visitType: 'New patient visit' });
                    }}
                    className="mt-3 text-xs font-medium text-brass-dark underline"
                  >
                    Reset form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNewPatientSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label htmlFor="np-name" className="block text-xs font-medium text-navy mb-1">
                      Full name *
                    </label>
                    <input
                      id="np-name"
                      type="text"
                      required
                      value={npForm.name}
                      onChange={(e) => setNpForm({ ...npForm, name: e.target.value })}
                      className="w-full px-3 py-2.5 bg-cream-paper border border-stone-line rounded-sm text-sm text-navy focus:border-navy"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="np-phone" className="block text-xs font-medium text-navy mb-1">
                        Phone number *
                      </label>
                      <input
                        id="np-phone"
                        type="tel"
                        required
                        value={npForm.phone}
                        onChange={(e) => setNpForm({ ...npForm, phone: e.target.value })}
                        className="w-full px-3 py-2.5 bg-cream-paper border border-stone-line rounded-sm text-sm text-navy focus:border-navy"
                        placeholder="+91"
                      />
                    </div>
                    <div>
                      <label htmlFor="np-email" className="block text-xs font-medium text-navy mb-1">
                        Email (optional)
                      </label>
                      <input
                        id="np-email"
                        type="email"
                        value={npForm.email}
                        onChange={(e) => setNpForm({ ...npForm, email: e.target.value })}
                        className="w-full px-3 py-2.5 bg-cream-paper border border-stone-line rounded-sm text-sm text-navy focus:border-navy"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="np-type" className="block text-xs font-medium text-navy mb-1">
                        Visit type
                      </label>
                      <select
                        id="np-type"
                        value={npForm.visitType}
                        onChange={(e) => setNpForm({ ...npForm, visitType: e.target.value })}
                        className="w-full px-3 py-2.5 bg-cream-paper border border-stone-line rounded-sm text-sm text-navy focus:border-navy"
                      >
                        <option>New patient visit</option>
                        <option>Returning patient</option>
                        <option>General enquiry</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="np-time" className="block text-xs font-medium text-navy mb-1">
                        Preferred time
                      </label>
                      <select
                        id="np-time"
                        value={npForm.preferredTime}
                        onChange={(e) => setNpForm({ ...npForm, preferredTime: e.target.value })}
                        className="w-full px-3 py-2.5 bg-cream-paper border border-stone-line rounded-sm text-sm text-navy focus:border-navy"
                      >
                        <option>Morning (10 AM–1 PM)</option>
                        <option>Afternoon (1 PM–5 PM)</option>
                        <option>Evening (5 PM–9 PM)</option>
                        <option>Sunday (10 AM–2 PM)</option>
                      </select>
                    </div>
                  </div>
                  {npError && <p className="text-xs text-red-700" role="alert">{npError}</p>}
                  <button
                    type="submit"
                    className="w-full py-3 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted transition-colors"
                  >
                    Submit demo enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM EDUCATIONAL PLACEHOLDER */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-navy text-cream flex items-center justify-center">
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl text-navy">Oral Health Education Feed</h2>
                <p className="text-xs text-stone-ink">
                  No Instagram link was listed on Google Maps — editable placeholder for educational posts only.
                </p>
              </div>
            </div>
            <ConfirmTag>Handle placeholder</ConfirmTag>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INSTAGRAM_PLACEHOLDERS.map((post) => (
              <div
                key={post.id}
                className="bg-cream-paper hairline-all rounded-sm p-5 flex flex-col justify-between gap-4 min-h-[150px]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-brass-dark">
                  {post.topic}
                </span>
                <p className="font-display text-base text-navy leading-snug">{post.title}</p>
                <span className="text-[11px] font-mono text-stone-ink">{post.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
