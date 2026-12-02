import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import OrganicLine from '@/components/ui/OrganicLine';
import { getLocation } from '@/content/locations';
import type { LocationSlug } from '@/content/locations';
import { serviceUrl } from '@/content/seo-urls';
import type { ServiceSummary } from '@/content/services';

interface ServiceCardRowProps {
  service: ServiceSummary;
  locationSlug: LocationSlug;
}

/**
 * One service on the location page.
 * Cards alternate between a light and a dark treatment (by service number)
 * so the list has rhythm instead of four identical boxes.
 * The whole card is clickable through the "stretched link" below.
 */
export default function ServiceCardRow({ service, locationSlug }: ServiceCardRowProps) {
  const locationName = getLocation(locationSlug)?.name ?? '';
  const href = serviceUrl(locationSlug, service.slug);
  const index = Number.parseInt(service.num, 10);
  const dark = Number.isFinite(index) && index % 2 === 0;
  const paragraphs = service.description.split('\n\n').filter(Boolean);

  return (
    <Reveal>
      <article
        className={`group relative overflow-hidden rounded-3xl p-8 md:p-12 lg:p-14 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${dark
            ? 'bg-foreground text-white hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.5)]'
            : 'bg-white border border-border hover:border-primary/40 hover:shadow-md'
          }`}
      >
        <div
          className="absolute -right-24 -top-28 w-[320px] md:w-[440px] pointer-events-none"
          aria-hidden="true"
        >
          <OrganicLine
            variant="curve-right"
            stroke={dark ? 'rgba(255,255,255,0.08)' : 'rgba(71,128,74,0.12)'}
          />
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          {/* left: number, eyebrow, title */}
          <div className="lg:col-span-4">
            <span
              className={`block font-serif text-[88px] md:text-[112px] leading-none mb-4 transition-colors duration-300 ${dark ? 'text-white/15 group-hover:text-primary' : 'text-primary/25 group-hover:text-primary'
                }`}
              aria-hidden="true"
            >
              {service.num}
            </span>

            <span
              className={`block font-sans text-[11px] font-bold tracking-[0.14em] uppercase mb-3 ${dark ? 'text-white/70' : 'text-accent'
                }`}
            >
              {service.eyebrow}
            </span>

            <h3
              className={`font-serif text-3xl md:text-4xl font-normal leading-[1.1] m-0 text-balance ${dark ? 'text-white' : 'text-foreground'
                }`}
            >
              {service.title}
            </h3>
          </div>

          {/* right: intro, description, focus, link */}
          <div className="lg:col-span-8 min-w-0">
            <p
              className={`font-serif text-xl md:text-2xl leading-snug m-0 mb-6 border-l-2 border-primary pl-5 max-w-[48ch] text-pretty ${dark ? 'text-white' : 'text-foreground'
                }`}
            >
              {service.intro}
            </p>

            <div className="flex flex-col gap-4 max-w-[65ch]">
              {paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={`text-[15.5px] md:text-[16px] leading-[1.8] m-0 ${dark ? 'text-white/80' : 'text-muted'
                    }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {service.focus.length > 0 && (
              <ul className="list-none p-0 mt-8 mb-0 flex flex-wrap gap-2.5">
                {service.focus.map((item, i) => (
                  <li
                    key={i}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] leading-snug ${dark
                        ? 'border-white/20 text-white'
                        : 'border-border bg-surface text-foreground'
                      }`}
                  >
                    <Check size={14} strokeWidth={2.5} className="text-primary shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )}

            <Link
              href={href}
              className={`mt-9 inline-flex items-center gap-3 min-h-[44px] font-sans text-[15px] font-semibold rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 after:absolute after:inset-0 after:content-[''] ${dark ? 'text-white focus-visible:ring-offset-foreground' : 'text-primary'
                }`}
            >
              <span className="underline underline-offset-4 decoration-1 group-hover:decoration-2">
                Learn more about {service.title}
                {locationName ? ` in ${locationName}` : ''}
              </span>
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                aria-hidden="true"
              >
                <ArrowRight size={18} />
              </span>
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}