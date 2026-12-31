import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Video, Building2, MessageCircle, Mail, ShieldAlert, CheckCircle2, CreditCard } from 'lucide-react';
import { CLINIC_INFO, DENTISTS, TREATMENTS, SITE_SWITCHES } from '../data/clinicData';
import { PageBanner, ConfirmTag } from '../components/SharedUI';

const REASON_OPTIONS = [
  'New concern / Initial check-up',
  'Follow-up visit',
  'Second opinion',
  ...TREATMENTS.map((t) => t.name),
];

export function BookPage() {
  const [searchParams] = useSearchParams();
  const initialMode =
    SITE_SWITCHES.showVideoConsult && searchParams.get('mode') === 'video' ? 'video' : 'clinic';
  const initialReason = searchParams.get('reason') || REASON_OPTIONS[0];

  const [mode, setMode] = useState(initialMode);
  const [dentist, setDentist] = useState(DENTISTS[0].name);
  const [reason, setReason] = useState(
    REASON_OPTIONS.includes(initialReason) ? initialReason : REASON_OPTIONS[0]
  );
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [patientType, setPatientType] = useState('New');

  // Video-only fields
  const [country, setCountry] = useState('India');
  const [stateRegion, setStateRegion] = useState('Maharashtra');
  const [videoConsent, setVideoConsent] = useState(false);
  const [guardianName, setGuardianName] = useState('');
  const [guardianRelation, setGuardianRelation] = useState('');

  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(false);
  const [demoPayMarked, setDemoPayMarked] = useState(false);

  const isMinor = age !== '' && Number(age) > 0 && Number(age) < 18;

  // Match verified clinic timings (Mon–Sat 10 AM–9 PM; Sun 10 AM–2 PM)
  const availableSlots = useMemo(() => {
    if (!date) return CLINIC_INFO.bookingSlotsWeekday;
    const d = new Date(`${date}T12:00:00`);
    const isSunday = d.getDay() === 0;
    return isSunday ? CLINIC_INFO.bookingSlotsSunday : CLINIC_INFO.bookingSlotsWeekday;
  }, [date]);

  function validate() {
    const next = {};
    if (!date) next.date = 'Please select a preferred date.';
    if (!timeSlot) next.timeSlot = 'Please choose a time slot.';
    if (!name.trim()) next.name = 'Full name is required.';
    const ageNum = Number(age);
    if (!age || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      next.age = 'Please enter a valid age (1–120).';
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (mode === 'video' && SITE_SWITCHES.showVideoConsult) {
      if (!country.trim()) next.country = 'Current country is required for video consultation.';
      if (!stateRegion.trim()) next.stateRegion = 'Current state is required for video consultation.';
      if (!videoConsent) next.videoConsent = 'Consent is required before requesting a video consultation.';
      if (ageNum > 0 && ageNum < 18 && !guardianName.trim()) {
        next.guardianName = 'Parent or guardian name is required for patients under 18.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildMessage() {
    const lines = [
      `Appointment Request — ${CLINIC_INFO.name}`,
      `(Note: Nothing is confirmed until the clinic replies.)`,
      ``,
      `Visit type: ${mode === 'video' ? 'Video consultation' : 'Clinic visit'}`,
      `Dentist: ${dentist}`,
      `Reason / Treatment: ${reason}`,
      `Preferred date: ${date}`,
      `Preferred time: ${timeSlot}`,
      `Patient name: ${name}`,
      `Age: ${age}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Status: ${patientType} patient`,
    ];
    if (mode === 'video') {
      lines.push(`Current location: ${stateRegion}, ${country}`);
      lines.push(`Teledentistry consent: Yes (acknowledged)`);
      if (isMinor) {
        lines.push(`Parent / Guardian: ${guardianName}${guardianRelation ? ` (${guardianRelation})` : ''}`);
      }
    }
    if (demoPayMarked) {
      lines.push(`Demo checkout preview: Clicked (₹0 real payment taken)`);
    }
    return lines.join('\n');
  }

  function handlePrepareRequest(e) {
    e.preventDefault();
    if (!validate()) return;
    setPrepared(true);
  }

  const messageText = buildMessage();
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  const mailtoUrl = `mailto:${CLINIC_INFO.email}?subject=${encodeURIComponent(
    `Appointment Request (${mode === 'video' ? 'Video' : 'Clinic'}) — ${name}`
  )}&body=${encodeURIComponent(messageText)}`;

  return (
    <div>
      <PageBanner
        index="09"
        eyebrow="Book Appointment"
        title="Request a clinic visit or video consultation"
        subtitle="Slots follow the clinic's verified opening hours (Mon–Sat 10 AM–9 PM, Sun 10 AM–2 PM). Sending a request does not confirm an appointment until the clinic replies."
      />

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form */}
        <form onSubmit={handlePrepareRequest} className="lg:col-span-8 space-y-6" noValidate>
          {/* Mode Toggle — completely hidden when showVideoConsult is OFF */}
          {SITE_SWITCHES.showVideoConsult && (
            <div className="bg-cream-paper hairline-all p-5 rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brass-dark">
                  Consultation Type
                </p>
                {mode === 'video' && SITE_SWITCHES.videoConsultRequiresConfirmation && (
                  <ConfirmTag>Clinic to confirm before going live</ConfirmTag>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3" role="group" aria-label="Choose visit type">
                <button
                  type="button"
                  onClick={() => { setMode('clinic'); setPrepared(false); }}
                  aria-pressed={mode === 'clinic'}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-sm border text-sm font-medium transition-colors ${
                    mode === 'clinic'
                      ? 'bg-navy text-cream border-navy'
                      : 'bg-cream text-stone-ink border-stone-line hover:border-navy'
                  }`}
                >
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  Clinic visit
                </button>
                <button
                  type="button"
                  onClick={() => { setMode('video'); setPrepared(false); }}
                  aria-pressed={mode === 'video'}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-sm border text-sm font-medium transition-colors ${
                    mode === 'video'
                      ? 'bg-navy text-cream border-navy'
                      : 'bg-cream text-stone-ink border-stone-line hover:border-navy'
                  }`}
                >
                  <Video className="w-4 h-4" aria-hidden="true" />
                  Video consultation
                </button>
              </div>
            </div>
          )}

          {/* Appointment details */}
          <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-5">
            <h2 className="font-display text-2xl text-navy">Visit details</h2>
            <p className="text-xs text-stone-ink">
              Do not enter symptoms or medical history in this form. Share clinical details directly with your dentist during the appointment.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-dentist" className="block text-xs font-medium text-navy mb-1">
                  Dentist *
                </label>
                <select
                  id="bk-dentist"
                  value={dentist}
                  onChange={(e) => setDentist(e.target.value)}
                  className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                >
                  {DENTISTS.map((d) => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                  <option value="First available dentist">First available dentist</option>
                </select>
              </div>
              <div>
                <label htmlFor="bk-reason" className="block text-xs font-medium text-navy mb-1">
                  Treatment or reason *
                </label>
                <select
                  id="bk-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                >
                  {REASON_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-date" className="block text-xs font-medium text-navy mb-1">
                  Preferred date *
                </label>
                <input
                  id="bk-date"
                  type="date"
                  value={date}
                  onChange={(e) => { setDate(e.target.value); setTimeSlot(''); }}
                  className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                />
                {errors.date && <p className="text-xs text-red-700 mt-1" role="alert">{errors.date}</p>}
              </div>
              <div>
                <label htmlFor="bk-slot" className="block text-xs font-medium text-navy mb-1">
                  Preferred time slot *
                </label>
                <select
                  id="bk-slot"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                >
                  <option value="">Select a slot</option>
                  {availableSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
                {errors.timeSlot && <p className="text-xs text-red-700 mt-1" role="alert">{errors.timeSlot}</p>}
              </div>
            </div>
          </div>

          {/* Patient contact details */}
          <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-5">
            <h2 className="font-display text-2xl text-navy">Patient details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="bk-name" className="block text-xs font-medium text-navy mb-1">Full name *</label>
                <input
                  id="bk-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                  placeholder="Patient full name"
                />
                {errors.name && <p className="text-xs text-red-700 mt-1" role="alert">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="bk-age" className="block text-xs font-medium text-navy mb-1">Age *</label>
                <input
                  id="bk-age"
                  type="number"
                  min="1"
                  max="120"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                  placeholder="Years"
                />
                {errors.age && <p className="text-xs text-red-700 mt-1" role="alert">{errors.age}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="bk-phone" className="block text-xs font-medium text-navy mb-1">Phone number *</label>
                <input
                  id="bk-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                  placeholder="+91 98XXXXXXXX"
                />
                {errors.phone && <p className="text-xs text-red-700 mt-1" role="alert">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="bk-email" className="block text-xs font-medium text-navy mb-1">Email *</label>
                <input
                  id="bk-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-xs text-red-700 mt-1" role="alert">{errors.email}</p>}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-navy mb-2">Are you a new or returning patient?</span>
              <div className="flex items-center gap-4 text-sm">
                {['New', 'Returning'].map((opt) => (
                  <label key={opt} className="inline-flex items-center gap-2 cursor-pointer text-navy">
                    <input
                      type="radio"
                      name="patientType"
                      value={opt}
                      checked={patientType === opt}
                      onChange={(e) => setPatientType(e.target.value)}
                      className="accent-navy"
                    />
                    {opt} patient
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Video consultation extra requirements */}
          {mode === 'video' && SITE_SWITCHES.showVideoConsult && (
            <div className="bg-navy-soft border border-navy/20 p-6 rounded-sm space-y-4">
              <h2 className="font-display text-xl text-navy">Video consultation requirements</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bk-country" className="block text-xs font-medium text-navy mb-1">Current country *</label>
                  <input
                    id="bk-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3 py-2.5 bg-cream-paper border border-stone-line rounded-sm text-sm text-navy"
                  />
                  {errors.country && <p className="text-xs text-red-700 mt-1" role="alert">{errors.country}</p>}
                </div>
                <div>
                  <label htmlFor="bk-state" className="block text-xs font-medium text-navy mb-1">Current state *</label>
                  <input
                    id="bk-state"
                    type="text"
                    value={stateRegion}
                    onChange={(e) => setStateRegion(e.target.value)}
                    className="w-full px-3 py-2.5 bg-cream-paper border border-stone-line rounded-sm text-sm text-navy"
                  />
                  {errors.stateRegion && <p className="text-xs text-red-700 mt-1" role="alert">{errors.stateRegion}</p>}
                </div>
              </div>

              {isMinor && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-cream-paper hairline-all rounded-sm">
                  <div className="sm:col-span-2 text-xs text-espresso font-medium">
                    Because the patient is under 18, a parent or legal guardian must consent and attend the video call.
                  </div>
                  <div>
                    <label htmlFor="bk-guardian" className="block text-xs font-medium text-navy mb-1">Parent / guardian name *</label>
                    <input
                      id="bk-guardian"
                      type="text"
                      value={guardianName}
                      onChange={(e) => setGuardianName(e.target.value)}
                      className="w-full px-3 py-2 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                    />
                    {errors.guardianName && <p className="text-xs text-red-700 mt-1" role="alert">{errors.guardianName}</p>}
                  </div>
                  <div>
                    <label htmlFor="bk-rel" className="block text-xs font-medium text-navy mb-1">Relationship</label>
                    <input
                      id="bk-rel"
                      type="text"
                      value={guardianRelation}
                      onChange={(e) => setGuardianRelation(e.target.value)}
                      placeholder="e.g., Mother, Father, Guardian"
                      className="w-full px-3 py-2 bg-cream border border-stone-line rounded-sm text-sm text-navy"
                    />
                  </div>
                </div>
              )}

              <label className="flex items-start gap-2.5 text-xs text-navy leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  checked={videoConsent}
                  onChange={(e) => setVideoConsent(e.target.checked)}
                  className="mt-0.5 accent-navy"
                />
                <span>
                  I understand that a video consultation is not an in-person examination, cannot perform treatment, is not for emergencies, and that the clinic sends the Meet/Zoom/WhatsApp link only after confirming my request. I consent to proceed.
                </span>
              </label>
              {errors.videoConsent && <p className="text-xs text-red-700" role="alert">{errors.videoConsent}</p>}
            </div>
          )}

          {/* Submit */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-stone-ink leading-relaxed max-w-md">
              Nothing is confirmed until the clinic replies directly.
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Send request
            </button>
          </div>

          {/* Prepared Request Panel */}
          {prepared && (
            <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-sm space-y-4">
              <div className="flex items-start gap-2.5 text-emerald-950">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl text-emerald-950">Your request is ready to send</h3>
                  <p className="text-xs text-emerald-900 mt-1">
                    Choose WhatsApp or email below to open your pre-filled message. Nothing is confirmed until the clinic replies.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Open in WhatsApp
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-navy text-navy bg-white text-sm font-medium rounded-sm hover:bg-navy-soft"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Open in Email
                </a>
              </div>
              <p className="text-[11px] font-mono text-stone-ink">
                Note: Clinic WhatsApp &amp; email are editable placeholders until confirmed by the clinic.
              </p>
            </div>
          )}
        </form>

        {/* Sidebar: Demo Payment Notice + Hours */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-brass-dark">
              <CreditCard className="w-4 h-4" aria-hidden="true" />
              Online Payment (Demo Only)
            </div>
            <p className="text-xs text-stone-ink leading-relaxed">
              This is a clearly labelled demo checkout preview. <strong>No real payment is taken</strong> and no card, UPI, or bank details are ever collected or stored on this website.
            </p>
            <button
              type="button"
              onClick={() => setDemoPayMarked((prev) => !prev)}
              className={`w-full py-2.5 px-4 text-xs font-medium rounded-sm border transition-colors ${
                demoPayMarked
                  ? 'bg-brass-soft border-brass text-espresso'
                  : 'bg-cream border-stone-line text-navy hover:border-navy'
              }`}
            >
              {demoPayMarked ? 'Demo payment step simulated (₹0 charged)' : 'Preview demo checkout step (₹0)'}
            </button>
            <p className="text-[11px] text-stone-ink">
              In person, the clinic accepts Credit cards, Debit cards, Google Pay, and NFC mobile payments (per Google Maps).
            </p>
          </div>

          <div className="bg-cream-paper hairline-all p-6 rounded-sm space-y-3 text-xs text-stone-ink">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-navy">
              <ShieldAlert className="w-4 h-4 text-brass-dark" aria-hidden="true" />
              Reminder
            </div>
            <p className="leading-relaxed">
              For an official existing booking link found on Google Maps, visit{' '}
              <a
                href={CLINIC_INFO.externalBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-navy hover:text-brass-dark"
              >
                clinicia.com (external link)
              </a>.
            </p>
            <p className="leading-relaxed">
              For urgent emergencies involving breathing, swallowing, heavy bleeding, or injury, dial <strong>112</strong> or <strong>108</strong> immediately.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
