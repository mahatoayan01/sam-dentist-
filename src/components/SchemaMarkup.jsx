import React from 'react';
import { CLINIC_INFO, SITE_SWITCHES } from '../data/clinicData';

/**
 * Outputs schema.org Dentist JSON-LD markup using VERIFIED facts only.
 * Strictly omits rating/reviews/offers/dentist photos when their switches are OFF.
 */
export function SchemaMarkup() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: CLINIC_INFO.name,
    alternateName: CLINIC_INFO.nameDevanagari,
    telephone: CLINIC_INFO.phoneIntl,
    hasMap: CLINIC_INFO.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC_INFO.address.line1,
      addressLocality: 'Mumbai',
      addressRegion: CLINIC_INFO.address.region,
      postalCode: CLINIC_INFO.address.postalCode,
      addressCountry: CLINIC_INFO.address.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CLINIC_INFO.coordinates.lat,
      longitude: CLINIC_INFO.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '21:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday'],
        opens: '10:00',
        closes: '14:00',
      },
    ],
    paymentAccepted: 'Credit Card, Debit Card, Google Pay, NFC mobile payments',
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Wheelchair-accessible entrance',
        value: true,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Restroom',
        value: true,
      },
    ],
  };

  // Strict compliance: never emit aggregateRating or review when switches are OFF
  if (SITE_SWITCHES.showRating || SITE_SWITCHES.showReviews) {
    // Intentionally empty while switched off for India
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
