import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours, validateHours } from '../lib/hours.ts';

export const headline: string = "Cover that fits. A broker who picks up when it doesn't go to plan.";
export const introduction = "We compare a panel of insurers for your home, car, boat or business, explain the small print in plain English, and stay on your side of the table when you claim.";
export const publicEmail = "hello@lighthousecover.example";
export const publicPhone: string = "(207) 555-0142";
export const serviceArea: string = "Greater Portland, Cape Elizabeth, South Portland, Falmouth, the southern Maine coast";
export const officeCoordinates: string = "43°39′N 70°15′W";
// Street, city, region, postcode and country on separate lines. Keep blank lines for optional parts.
export const postalAddress = "Custom House Wharf, Commercial Street\nPortland\nME\n04101\nUS";
export const openingSchedule = "Mo-Th 08:30–17:30; Fr 08:30–16:00; Sa 09:00–12:00";

const [streetAddress, addressLocality, addressRegion, postalCode, addressCountry] = postalAddress.split('\n');
const locality = [addressLocality, addressRegion].filter(Boolean).join(', ');
const cityLine = [locality, postalCode].filter(Boolean).join(' ');
const address = postalAddress ? {
  streetAddress,
  addressLocality,
  addressRegion,
  postalCode,
  addressCountry,
  locality,
  cityLine,
  formatted: [streetAddress, cityLine, addressCountry].filter(Boolean).join(', '),
} : null;

export const business = {
  name: config.name,
  description: config.description,
  email: publicEmail,
  phone: publicPhone,
  phoneHref: publicPhone ? `tel:${publicPhone.replace(/[^\d+]/g, '')}` : '',
  coordinates: officeCoordinates,
  address,
  serviceArea: serviceArea.split(',').map(area => area.trim()).filter(Boolean),
  hours: parseOpeningHours(openingSchedule),
  enquiries: {
    title: 'Ask for a cover review',
    introduction:
      'Send an enquiry for a cover review, a quote comparison, a question about an existing policy, or to keep us in the loop on a claim you have reported to your insurer.',
    usefulToInclude: [
      'What you want to insure or ask about (home, car, boat or business)',
      'Your town or mooring harbour',
      'When your current cover renews',
      ...(publicPhone ? ['The best time of day to call you back'] : []),
    ],
    sensitiveCaution:
      "Please don't send policy numbers, government ID numbers, dates of birth or bank or card details through this form — we'll tell you how to share anything we need securely.",
    bindingNotice:
      "Cover starts only when an insurer confirms it in writing. Sending this form doesn't create or change a policy.",
    claimsNotice:
      'Report a claim to your insurer first; this form is for keeping us in the loop.',
  },
  legal: {
    sampleNotice: "Sample website for the Jamstacks gallery. The example business and its insurers are fictitious.",
    wordingNotice: 'Cover summaries are general descriptions; your policy wording governs.',
  },
};

export function validateBusinessData(data: typeof business = business): void {
  if (!data.name.trim()) throw new Error('business.name: required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error('business.email: valid public email required');
  }
  if (data.address) {
    for (const key of ['streetAddress', 'addressLocality', 'addressCountry'] as const) {
      if (!data.address[key]?.trim()) throw new Error(`business.address.${key}: required`);
    }
  }
  if (data.hours.length) validateHours(data.hours);
  for (const key of ['title', 'introduction', 'sensitiveCaution', 'bindingNotice', 'claimsNotice'] as const) {
    if (!data.enquiries[key].trim()) throw new Error(`business.enquiries.${key}: required`);
  }
  if (!data.enquiries.usefulToInclude.length || data.enquiries.usefulToInclude.some(tip => !tip.trim())) {
    throw new Error('business.enquiries.usefulToInclude: include message guidance');
  }
  if (!data.legal.wordingNotice.trim()) throw new Error('business.legal.wordingNotice: required');
}
