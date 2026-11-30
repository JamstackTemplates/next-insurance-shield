import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/** InsuranceAgency structured data derived from content/business.ts. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const image = site.url ? `${site.url}/og.png` : undefined;
  const { name, description, email, phone, address, serviceArea, hours } = business;
  const openingHoursSpecification = hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));
  return {
    '@context': 'https://schema.org',
    '@type': 'InsuranceAgency',
    name,
    description,
    email,
    ...(phone ? { telephone: phone } : {}),
    ...(url ? { url } : {}),
    ...(image ? { image } : {}),
    ...(address ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: address.streetAddress,
        addressLocality: address.addressLocality,
        ...(address.addressRegion ? { addressRegion: address.addressRegion } : {}),
        ...(address.postalCode ? { postalCode: address.postalCode } : {}),
        addressCountry: address.addressCountry,
      },
    } : {}),
    ...(serviceArea.length ? {
      areaServed: serviceArea.map(name => ({ '@type': 'AdministrativeArea', name })),
    } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
