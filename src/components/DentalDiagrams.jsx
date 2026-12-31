import React from 'react';

/**
 * Neutral architectural line-art SVG diagrams rendered in code.
 * Zero patients, zero dentists, zero before/after results, zero external stock needed.
 * Echoes the clinic's deep navy (#142642), warm brass (#9E6E32), and cream (#F6F2EC) identity.
 */
export function TreatmentDiagram({ type = 'preventive', className = 'w-12 h-12' }) {
  if (type === 'crown') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="26" stroke="#DCD5CA" strokeWidth="1" />
        <path
          d="M21 26c0-5 4.2-8.5 11-8.5S43 21 43 26c0 4.5-1.7 9-2.8 14.5-.6 3-1.4 6-3.2 6-2 0-2.6-4.8-5-4.8s-3 4.8-5 4.8c-1.8 0-2.6-3-3.2-6C22.7 35 21 30.5 21 26Z"
          stroke="#142642"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M24 24.5c2.2 2.2 5.2 3 8 3s5.8-.8 8-3" stroke="#9E6E32" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="16" y1="31" x2="48" y2="31" stroke="#9E6E32" strokeWidth="1" strokeDasharray="2 3" />
      </svg>
    );
  }

  if (type === 'implant') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="26" stroke="#DCD5CA" strokeWidth="1" />
        <path
          d="M23 23c0-4.2 3.8-7 9-7s9 2.8 9 7c0 3-1.5 6-3.2 7.5H26.2C24.5 29 23 26 23 23Z"
          stroke="#142642"
          strokeWidth="1.5"
        />
        <rect x="28" y="30.5" width="8" height="4" stroke="#9E6E32" strokeWidth="1.3" />
        <path d="M27 37h10l-1.5 13h-7L27 37Z" stroke="#142642" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="25.5" y1="40.5" x2="38.5" y2="39.5" stroke="#9E6E32" strokeWidth="1.2" />
        <line x1="26" y1="44.5" x2="38" y2="43.5" stroke="#9E6E32" strokeWidth="1.2" />
        <line x1="27" y1="48" x2="37" y2="47.2" stroke="#9E6E32" strokeWidth="1.2" />
      </svg>
    );
  }

  if (type === 'aligners') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="26" stroke="#DCD5CA" strokeWidth="1" />
        <path
          d="M16 36c0-10.5 7-17 16-17s16 6.5 16 17"
          stroke="#142642"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M21 38c0-6.8 4.8-11.5 11-11.5S43 31.2 43 38"
          stroke="#9E6E32"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="21" cy="27.5" r="1.8" fill="#142642" />
        <circle cx="26.5" cy="22.5" r="1.8" fill="#142642" />
        <circle cx="32" cy="20.5" r="1.8" fill="#9E6E32" />
        <circle cx="37.5" cy="22.5" r="1.8" fill="#142642" />
        <circle cx="43" cy="27.5" r="1.8" fill="#142642" />
        <line x1="16" y1="43" x2="48" y2="43" stroke="#DCD5CA" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="26" stroke="#DCD5CA" strokeWidth="1" />
      <circle cx="32" cy="32" r="14" stroke="#142642" strokeWidth="1.4" strokeDasharray="3 3" />
      <path d="M23 33l5.5 5.5L41 26" stroke="#9E6E32" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="32" y1="13" x2="32" y2="17" stroke="#142642" strokeWidth="1.3" />
      <line x1="32" y1="47" x2="32" y2="51" stroke="#142642" strokeWidth="1.3" />
    </svg>
  );
}

/**
 * Clinic monogram emblem inspired by the actual Google Maps signboard:
 * Deep navy blue stylized arch/crown with clean warm brass line.
 */
export function ClinicMonogram({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="4" fill="#142642" />
      <path
        d="M12.5 16.5c0-4 3-6.5 7.5-6.5s7.5 2.5 7.5 6.5c0 3.2-1.2 6.5-2.1 10.5-.5 2-1.1 3.8-2.4 3.8-1.4 0-1.8-3.4-3-3.4s-1.6 3.4-3 3.4c-1.3 0-1.9-1.8-2.4-3.8-.9-4-2.1-7.3-2.1-10.5Z"
        stroke="#F6F2EC"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M14.5 16c2 1.8 4 2.3 5.5 2.3s3.5-.5 5.5-2.3" stroke="#D4A96A" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
