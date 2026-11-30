import type { ReactNode } from 'react';
import { business } from '../../content/business';
import { mapDirectionsUrl } from '../../lib/maps';
import { HarbourInset } from '../artwork/nautical-motifs';
import { SiteLink } from '../site-link';
import { TideTableHours } from '../tide-table-hours';

type ContentProps = { children: ReactNode };

function OfficeFinderSection({ children }: ContentProps) {
  const { address, coordinates, email, hours, phone, phoneHref } = business;

  return (
    <section
      className="border-t border-rule bg-paper/70 py-14 sm:py-18"
      aria-labelledby="home-office-heading"
    >
      <div className="wrap">
        <div className="max-w-2xl">{children}</div>

        <div className={`mt-8 grid items-stretch gap-8 ${hours.length ? 'lg:grid-cols-2' : 'max-w-2xl'}`}>
          {hours.length > 0 && <TideTableHours hours={hours} className="h-full" />}

          <div className="chart-plate flex flex-col justify-between p-5 sm:p-7">
            {address && (
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-rule/70 pb-3 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-muted">
                  <span>Office location</span>
                  <span className="text-sea">{coordinates || address.locality}</span>
                </div>

                <div className="mt-4">
                  <HarbourInset className="h-auto w-full" />
                </div>

                <address className="mt-5 not-italic">
                  <p className="font-display text-xl text-ink">{address.streetAddress}</p>
                  <p className="mt-1 text-muted">{address.cityLine}, {address.addressCountry}</p>
                </address>
              </div>
            )}

            <div className={`flex flex-wrap items-center justify-between gap-4 ${address ? 'mt-6 border-t border-rule/70 pt-5' : ''}`}>
              <div className="min-w-0">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                  {phone ? 'Direct desk line' : 'Email'}
                </p>
                <a href={phone ? phoneHref : `mailto:${email}`} className="font-mono text-base font-medium wrap-anywhere text-ink hover:text-sea">
                  {phone || email}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {address && (
                  <a
                    href={mapDirectionsUrl(address.formatted)}
                    target="_blank"
                    rel="noreferrer"
                    className="button button-quiet text-sm"
                  >
                    Get directions <span aria-hidden="true">↗</span>
                  </a>
                )}
                <SiteLink href="/contact/" className="text-link text-sm">
                  {address ? 'Map & enquiry details' : 'Contact us'}
                </SiteLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: ContentProps) {
  return <p className="eyebrow">{children}</p>;
}

function Heading({ children }: ContentProps) {
  return (
    <h2 id="home-office-heading" className="mt-2 text-3xl text-ink sm:text-4xl">
      {children}
    </h2>
  );
}

function Introduction({ children }: ContentProps) {
  return <p className="mt-2.5 text-muted">{children}</p>;
}

export const OfficeFinder = Object.assign(OfficeFinderSection, {
  Eyebrow,
  Heading,
  Introduction,
});
