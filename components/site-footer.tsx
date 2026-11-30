import { business } from '../content/business';
import { BeaconShield } from './artwork/beacon-shield';
import { CompassRose } from './artwork/nautical-motifs';
import { SiteLink } from './site-link';
import { TimeZoneNote } from './time-zone-note';

export function SiteFooter() {
  const officeHours: { first: string; last: string; time: string }[] = [];
  for (const { day, opens, closes } of business.hours) {
    const time = opens && closes ? `${opens}–${closes}` : 'Closed';
    const previous = officeHours.at(-1);
    if (previous?.time === time) previous.last = day;
    else officeHours.push({ first: day, last: day, time });
  }

  return (
    <footer className="deep-band border-t-2 border-ink text-deep-ink">
      <div className="daymark-hairline" aria-hidden="true" />
      <div className="wrap py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Crest, wordmark and office location */}
          <div className="md:col-span-5">
            <div className="flex items-start gap-3.5">
              <BeaconShield className="h-12 w-11 shrink-0" />
              <div>
                <p className="font-display text-xl text-deep-ink">{business.name}</p>
                {business.address && (
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-deep-muted">
                    {[business.coordinates, business.address.locality].filter(Boolean).join(' · ')}
                  </p>
                )}
              </div>
            </div>
            <address className="mt-5 not-italic text-sm leading-relaxed text-deep-muted">
              {business.address && <p className="text-deep-ink">{business.address.formatted}</p>}
              <p className="mt-1.5 wrap-anywhere">
                {business.phone && (
                  <>
                    <a href={business.phoneHref} className="font-mono text-deep-ink hover:text-beam">
                      {business.phone}
                    </a>
                    {' · '}
                  </>
                )}
                <a href={`mailto:${business.email}`} className="text-deep-ink underline decoration-beam/60 hover:text-beam">
                  {business.email}
                </a>
              </p>
              {business.serviceArea.length > 0 && (
                <p className="mt-2 text-xs text-deep-muted">
                  Serving {business.serviceArea.join(', ')}.
                </p>
              )}
            </address>
          </div>

          {officeHours.length > 0 && (
            <div className="md:col-span-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-beam">Office hours</p>
              <dl className="mt-3 space-y-1.5 font-mono text-xs text-deep-muted">
                {officeHours.map(({ first, last, time }) => (
                  <div key={first} className="flex justify-between gap-4 border-b border-deep-rule/70 pb-1 last:border-b-0">
                    <dt>{first === last ? first : `${first.slice(0, 3)}–${last.slice(0, 3)}`}</dt>
                    <dd className="text-deep-ink">{time}</dd>
                  </div>
                ))}
              </dl>
              <TimeZoneNote className="text-deep-muted" />
            </div>
          )}

          <div className={`flex items-start justify-between gap-6 md:justify-end ${officeHours.length ? 'md:col-span-4' : 'md:col-span-7'}`}>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <SiteLink href="/" className="text-deep-ink hover:text-beam">Home</SiteLink>
              <SiteLink href="/cover/" className="text-deep-ink hover:text-beam">Cover</SiteLink>
              <SiteLink href="/claims/" className="text-deep-ink hover:text-beam">Claims help</SiteLink>
              <SiteLink href="/why-a-broker/" className="text-deep-ink hover:text-beam">Why a broker</SiteLink>
              <SiteLink href="/contact/" className="text-deep-ink hover:text-beam">Contact</SiteLink>
            </nav>
            <CompassRose className="h-14 w-14 shrink-0 text-deep-muted opacity-80" />
          </div>
        </div>

        {/* Legal disclaimers and Jamstacks credit */}
        <div className="mt-10 border-t border-deep-rule pt-6 text-xs leading-relaxed text-deep-muted">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl space-y-1.5">
              {business.legal.sampleNotice && <p>{business.legal.sampleNotice}</p>}
              <p>{business.legal.wordingNotice}</p>
            </div>
            <p className="shrink-0 text-deep-muted">
              <span title="Made with love by jamstacks.net">
                with <span role="img" aria-label="love">❤️</span>{' '}
                <a className="text-deep-ink no-underline hover:text-beam hover:underline" href="https://jamstacks.net">
                  jamstacks.net
                </a>
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
