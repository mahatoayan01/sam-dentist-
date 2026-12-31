import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, AlertTriangle } from 'lucide-react';
import { DEMO_OWNER_AUTH } from '../data/clinicData';
import { PageBanner } from '../components/SharedUI';

export function OwnerLoginPage() {
  const [email, setEmail] = useState(DEMO_OWNER_AUTH.email);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    if (email.trim().toLowerCase() === DEMO_OWNER_AUTH.email.toLowerCase() && passcode.trim() === DEMO_OWNER_AUTH.passcode) {
      sessionStorage.setItem('ds_demo_owner_auth', '1');
      navigate('/owner-dashboard');
    } else {
      setError('Invalid demo credentials. Use the sample login shown on this page.');
    }
  }

  return (
    <div>
      <PageBanner
        index="11"
        eyebrow="Owner Portal (Demo)"
        title="Demo owner login"
        subtitle="Preview of the clinic appointment dashboard using fictional demo records only."
      />

      <section className="max-w-lg mx-auto px-5 sm:px-8 py-14 space-y-6">
        {/* Mandatory Security Warning */}
        <div
          role="alert"
          className="bg-amber-50 border-2 border-amber-300 rounded-sm p-5 flex items-start gap-3 text-amber-950"
        >
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs leading-relaxed">
            <strong>Security Notice:</strong> This demo login is <strong>not secure</strong> (client-side only, no real authentication or server) and <strong>must not hold real patient data</strong>. It exists solely to preview the dashboard layout with fictional entries.
          </p>
        </div>

        <form onSubmit={handleLogin} className="bg-cream-paper hairline-all p-6 sm:p-8 rounded-sm shadow-card space-y-5">
          <div className="flex items-center gap-2 text-navy font-display text-2xl">
            <Lock className="w-5 h-5 text-brass-dark" aria-hidden="true" />
            Sign in to demo view
          </div>

          <div className="bg-navy-soft border border-navy/15 rounded-sm p-3 text-xs font-mono text-navy space-y-1">
            <p>Email: {DEMO_OWNER_AUTH.email}</p>
            <p>Passcode: {DEMO_OWNER_AUTH.passcode}</p>
          </div>

          <div>
            <label htmlFor="owner-email" className="block text-xs font-medium text-navy mb-1">Email</label>
            <input
              id="owner-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
            />
          </div>
          <div>
            <label htmlFor="owner-pass" className="block text-xs font-medium text-navy mb-1">Demo passcode</label>
            <input
              id="owner-pass"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter DEMO-2026"
              className="w-full px-3 py-2.5 bg-cream border border-stone-line rounded-sm text-sm text-navy"
            />
          </div>

          {error && <p className="text-xs text-red-700" role="alert">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 bg-navy text-cream text-sm font-medium rounded-sm hover:bg-navy-muted transition-colors"
          >
            Enter demo dashboard
          </button>
        </form>
      </section>
    </div>
  );
}
