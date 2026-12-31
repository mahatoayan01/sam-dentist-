import React, { useState, useMemo } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LogOut, Send, Calendar, Video, Building2, IndianRupee, AlertTriangle } from 'lucide-react';
import { DEMO_BOOKINGS } from '../data/clinicData';

const STATUS_OPTIONS = ['Pending', 'Confirmed', 'Completed', 'Cancelled', 'No-show'];
const STATUS_COLORS = {
  Pending: 'bg-amber-100 text-amber-900 border-amber-300',
  Confirmed: 'bg-blue-100 text-blue-900 border-blue-300',
  Completed: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  Cancelled: 'bg-stone-200 text-stone-700 border-stone-300',
  'No-show': 'bg-red-100 text-red-900 border-red-300',
};

export function OwnerDashboardPage() {
  const navigate = useNavigate();
  const isAuthed = sessionStorage.getItem('ds_demo_owner_auth') === '1';

  const [bookings, setBookings] = useState(DEMO_BOOKINGS);
  const [filterType, setFilterType] = useState('All');
  const [sentNotice, setSentNotice] = useState('');

  if (!isAuthed) {
    return <Navigate to="/owner-login" replace />;
  }

  const today = '2026-12-31';
  const todaysCount = bookings.filter((b) => b.date === today).length;
  const demoRevenue = bookings
    .filter((b) => b.status === 'Confirmed' || b.status === 'Completed')
    .reduce((sum, b) => sum + b.amountDemo, 0);

  const filtered = useMemo(() => {
    if (filterType === 'All') return bookings;
    return bookings.filter((b) => b.visitType === filterType);
  }, [bookings, filterType]);

  function updateStatus(id, nextStatus) {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: nextStatus } : b))
    );
  }

  function updateMeetingLink(id, link) {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, meetingLink: link } : b))
    );
  }

  function handleSendLink(b) {
    if (!b.meetingLink.trim()) {
      setSentNotice(`Add a Meet, Zoom, or WhatsApp link for ${b.patientName} first.`);
      return;
    }
    setSentNotice(`Demo only: prepared meeting link "${b.meetingLink}" for ${b.patientName}. No real message was sent.`);
  }

  function handleLogout() {
    sessionStorage.removeItem('ds_demo_owner_auth');
    navigate('/owner-login');
  }

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 hairline-b">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-dark mb-1">
            Demo Owner Dashboard · Fake Data Only
          </p>
          <h1 className="font-display text-3xl text-navy">Appointments &amp; Demo Overview</h1>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 border border-stone-line text-sm text-navy rounded-sm hover:border-navy self-start"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          Sign out
        </button>
      </div>

      {/* Warning banner */}
      <div className="bg-amber-50 border border-amber-300 rounded-sm p-4 flex items-center gap-3 text-xs text-amber-950">
        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
        <span>
          <strong>DEMO DATA ONLY:</strong> All patients, bookings, links, and payment numbers below are fictional placeholders. Do not store real patient data in this front-end demo.
        </span>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-cream-paper hairline-all p-5 rounded-sm">
          <div className="flex items-center justify-between text-stone-ink text-xs font-mono uppercase tracking-[0.08em] mb-2">
            <span>Today&apos;s Appointments</span>
            <Calendar className="w-4 h-4 text-brass-dark" aria-hidden="true" />
          </div>
          <p className="font-display text-4xl text-navy">{todaysCount}</p>
          <p className="text-[11px] text-stone-ink mt-1">Demo date: {today}</p>
        </div>
        <div className="bg-cream-paper hairline-all p-5 rounded-sm">
          <div className="flex items-center justify-between text-stone-ink text-xs font-mono uppercase tracking-[0.08em] mb-2">
            <span>Demo Revenue</span>
            <IndianRupee className="w-4 h-4 text-brass-dark" aria-hidden="true" />
          </div>
          <p className="font-display text-4xl text-navy">₹{demoRevenue.toLocaleString('en-IN')}</p>
          <p className="text-[11px] text-stone-ink mt-1">Fictional demo figure (₹0 real)</p>
        </div>
        <div className="bg-cream-paper hairline-all p-5 rounded-sm">
          <div className="flex items-center justify-between text-stone-ink text-xs font-mono uppercase tracking-[0.08em] mb-2">
            <span>Clinic Visits</span>
            <Building2 className="w-4 h-4 text-brass-dark" aria-hidden="true" />
          </div>
          <p className="font-display text-4xl text-navy">
            {bookings.filter((b) => b.visitType === 'Clinic visit').length}
          </p>
        </div>
        <div className="bg-cream-paper hairline-all p-5 rounded-sm">
          <div className="flex items-center justify-between text-stone-ink text-xs font-mono uppercase tracking-[0.08em] mb-2">
            <span>Video Consults</span>
            <Video className="w-4 h-4 text-brass-dark" aria-hidden="true" />
          </div>
          <p className="font-display text-4xl text-navy">
            {bookings.filter((b) => b.visitType === 'Video consultation').length}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="group" aria-label="Filter by visit type">
          {['All', 'Clinic visit', 'Video consultation'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              aria-pressed={filterType === t}
              className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors ${
                filterType === t
                  ? 'bg-navy text-cream border-navy'
                  : 'bg-cream-paper text-stone-ink border-stone-line hover:border-navy'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        {sentNotice && (
          <p className="text-xs font-medium text-navy bg-navy-soft border border-navy/20 px-3 py-1.5 rounded-sm" role="status">
            {sentNotice}
          </p>
        )}
      </div>

      {/* Bookings Table */}
      <div className="bg-cream-paper hairline-all rounded-sm overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="hairline-b bg-cream font-mono text-[10.5px] uppercase tracking-[0.08em] text-stone-ink">
              <th className="py-3 px-4">Booking / Patient (Fake)</th>
              <th className="py-3 px-4">Type &amp; Reason</th>
              <th className="py-3 px-4">Schedule</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Payment (Demo)</th>
              <th className="py-3 px-4">Video Meeting Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-line text-sm">
            {filtered.map((b) => (
              <tr key={b.id} className="align-top">
                <td className="py-4 px-4">
                  <p className="font-mono text-[10px] text-stone-ink">{b.id}</p>
                  <p className="font-medium text-navy">{b.patientName}</p>
                  <p className="text-xs text-stone-ink">Age {b.age} · {b.patientStatus}</p>
                </td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-navy">
                    {b.visitType === 'Video consultation' ? (
                      <Video className="w-3.5 h-3.5 text-brass-dark" aria-hidden="true" />
                    ) : (
                      <Building2 className="w-3.5 h-3.5 text-brass-dark" aria-hidden="true" />
                    )}
                    {b.visitType}
                  </span>
                  <p className="text-xs text-stone-ink mt-1">{b.reason}</p>
                </td>
                <td className="py-4 px-4 font-mono text-xs text-navy">
                  <p>{b.date}</p>
                  <p className="text-stone-ink">{b.time}</p>
                </td>
                <td className="py-4 px-4">
                  <select
                    aria-label={`Update status for ${b.patientName}`}
                    value={b.status}
                    onChange={(e) => updateStatus(b.id, e.target.value)}
                    className={`px-2 py-1 text-xs font-medium rounded-sm border ${STATUS_COLORS[b.status] || ''}`}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </td>
                <td className="py-4 px-4 text-xs text-stone-ink">
                  <p className="font-medium text-navy">{b.paymentStatus}</p>
                  <p>₹{b.amountDemo}</p>
                </td>
                <td className="py-4 px-4">
                  {b.visitType === 'Video consultation' ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="url"
                        value={b.meetingLink}
                        onChange={(e) => updateMeetingLink(b.id, e.target.value)}
                        placeholder="https://meet.google.com/..."
                        aria-label={`Meeting link for ${b.patientName}`}
                        className="w-44 px-2 py-1.5 bg-cream border border-stone-line rounded-sm text-xs text-navy"
                      />
                      <button
                        type="button"
                        onClick={() => handleSendLink(b)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-navy text-cream text-xs rounded-sm hover:bg-navy-muted shrink-0"
                      >
                        <Send className="w-3 h-3" aria-hidden="true" />
                        Send
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-stone-ink">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
