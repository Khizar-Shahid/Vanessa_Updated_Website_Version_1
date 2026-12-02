import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import OrganicLine from '@/components/ui/OrganicLine';
import Reveal from '@/components/ui/Reveal';
import ServiceSessionOverview from '@/components/services/ServiceSessionOverview';
import ServiceFAQ from '@/components/services/ServiceFAQ';
import MiamiServiceSections from '@/components/services/MiamiServiceSections';

import { getLocation } from '@/content/locations';
import {
  getServiceDetail,
  getAllLocationServiceParams,
} from '@/content/services';
import { MIAMI_SERVICE_CONTENT } from '@/content/miami-services-content';
import { parseServiceSlug, serviceUrl, locationUrl } from '@/content/seo-urls';

import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseServiceSlug(slug);

  if (!parsed) return {};

  const data = getServiceDetail(parsed.location, parsed.service);

  if (!data) return {};

  return {
    title: data.seoTitle,
    description: data.seoDescription,
    keywords: [data.seoKeyword],
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  return getAllLocationServiceParams().map(({ location, service }) => ({
    slug: `${service}-${location}`,
  }));
}

const BTN_BASE =
  'inline-flex items-center justify-center gap-2 font-sans text-[15px] font-semibold tracking-[0.02em] rounded-full min-h-[48px] px-7 border-[1.5px] hover:-translate-y-0.5 transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

/* Hero buttons (unchanged look) */
const PRIMARY_BUTTON = `${BTN_BASE} bg-primary text-white border-primary hover:bg-[#3D6F40] hover:border-[#3D6F40] hover:shadow-[0_12px_24px_-12px_rgba(71,128,74,0.6)] focus-visible:ring-primary`;
const SECONDARY_BUTTON = `${BTN_BASE} bg-transparent text-foreground border-foreground hover:bg-foreground hover:text-white focus-visible:ring-foreground`;

/* Buttons for the solid green call-to-action block */
const LIGHT_BUTTON = `${BTN_BASE} bg-white text-primary border-white hover:bg-primary-soft hover:border-primary-soft hover:shadow-[0_12px_24px_-12px_rgba(0,0,0,0.35)] focus-visible:ring-white focus-visible:ring-offset-primary`;
const GHOST_LIGHT_BUTTON = `${BTN_BASE} bg-transparent text-white border-white hover:bg-white hover:text-primary focus-visible:ring-white focus-visible:ring-offset-primary`;

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseServiceSlug(slug);

  if (!parsed) {
    notFound();
  }

  const { location, service } = parsed;

  const locationData = getLocation(location);
  const data = getServiceDetail(location, service);

  if (!locationData || !data) {
    notFound();
  }

  const otherLocationSlug =
    location === 'coral-gables' ? 'miami' : 'coral-gables';

  const otherLocation = getLocation(otherLocationSlug);
  const otherServiceDetail = getServiceDetail(otherLocationSlug, service);

  const isMiami = location === 'miami';
  const miamiContent = isMiami ? MIAMI_SERVICE_CONTENT[service] : null;
  const heroTitle = miamiContent ? miamiContent.h1 : data.seoH1;
  const heroLead = miamiContent ? (
    miamiContent.heroParagraphs[0]
  ) : (
    <em>&ldquo;{data.forWhen}&rdquo;</em>
  );
  const heroButtonLabel = isMiami
    ? 'Schedule a Consultation'
    : 'Book a Consultation';

  return (
    <div className="relative w-full overflow-x-clip">
      <PageHero
        eyebrow={`${data.subtitle} • ${locationData.fullName}`}
        title={heroTitle}
        lead={heroLead}
      >
        {miamiContent &&
          miamiContent.heroParagraphs.slice(1).map((paragraph, idx) => (
            <p
              key={idx}
              className="text-[18px] leading-[1.7] text-muted max-w-[62ch] mx-auto mt-4"
            >
              {paragraph}
            </p>
          ))}

        <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-4 items-center justify-center">
          <Link href="/consultation" className={PRIMARY_BUTTON}>
            {heroButtonLabel}
          </Link>

          <Link href={locationUrl(location)} className={SECONDARY_BUTTON}>
            Back to {locationData.name} Services
          </Link>
        </div>
      </PageHero>

      {miamiContent ? (
        <MiamiServiceSections content={miamiContent} />
      ) : (
        <>
          {/* Who it's for (white card) + What sessions look like (dark card) */}
          <section className="py-20 md:py-28 bg-background">
            <div className="w-full max-w-[1160px] mx-auto px-6">
              <Reveal>
                <ServiceSessionOverview
                  whoItsFor={data.whoItsFor}
                  whatSessionsLookLike={data.whatSessionsLookLike}
                />
              </Reveal>
            </div>
          </section>

          {/* Focus areas */}
          <section className="py-20 md:py-28 bg-surface border-t border-border">
            <div className="w-full max-w-[1160px] mx-auto px-6">
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                  <div className="lg:col-span-4">
                    <div className="lg:sticky lg:top-28">
                      <span className="block w-12 h-0.5 bg-primary mb-6" aria-hidden="true" />
                      <h3 className="font-serif text-4xl md:text-5xl font-normal text-foreground text-balance leading-[1.08] m-0">
                        Key Clinical Focus Areas
                      </h3>
                    </div>
                  </div>

                  <ul className="lg:col-span-8 list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
                    {data.focusAreas.map((area, idx) => (
                      <li
                        key={idx}
                        className="group flex items-start gap-4 rounded-2xl bg-white border border-border p-5 md:p-6 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:border-primary/40 hover:shadow-md"
                      >
                        <span
                          className="font-serif text-2xl leading-none text-primary/40 transition-colors duration-300 group-hover:text-primary"
                          aria-hidden="true"
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[15.5px] font-medium text-foreground leading-snug pt-0.5">
                          {area}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="py-20 md:py-28 bg-background border-t border-border">
            <div className="w-full max-w-[1160px] mx-auto px-6">
              <Reveal>
                <ServiceFAQ faq={data.faq} />
              </Reveal>
            </div>
          </section>
        </>
      )}

      {/* Closing call to action: solid brand green for strong contrast */}
      <section
        className={`py-20 md:py-28 border-t border-border ${miamiContent ? 'bg-background' : 'bg-surface'
          }`}
      >
        <div className="w-full max-w-[1160px] mx-auto px-6">
          {otherLocation && otherServiceDetail && (
            <div className="mb-10 py-5 border-y border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="block font-sans text-[11px] font-bold tracking-[0.14em] uppercase text-accent mb-1">
                  Alternative Location
                </span>

                <p className="text-[14.5px] text-muted m-0 max-w-[65ch]">
                  Also available in our {otherLocation.name} practice.
                </p>
              </div>

              <Link
                href={serviceUrl(otherLocationSlug, service)}
                className="inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[14px] text-primary hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1"
              >
                <span>
                  View {data.title} in {otherLocation.name}
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}

          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-primary p-8 sm:p-12 lg:p-16">
              <div
                className="absolute w-[240px] md:w-[400px] pointer-events-none -left-20 -bottom-24"
                aria-hidden="true"
              >
                <OrganicLine variant="curve-left" stroke="rgba(255,255,255,0.22)" />
              </div>
              <div
                className="absolute w-[240px] md:w-[400px] pointer-events-none -right-24 -top-24"
                aria-hidden="true"
              >
                <OrganicLine variant="curve-right" stroke="rgba(255,255,255,0.22)" />
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-14 lg:items-center text-center lg:text-left">
                <div>
                  <h3 className="font-serif text-4xl md:text-5xl font-normal mb-4 text-white text-balance leading-[1.08]">
                    Take the Next Step in {locationData.name}
                  </h3>

                  <p className="text-white m-0 text-[17px] leading-[1.7] max-w-[56ch] mx-auto lg:mx-0">
                    Schedule a consultation with Vanessa to discuss how{' '}
                    {data.title.toLowerCase()} in {locationData.name} can
                    support your personal goals.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row flex-wrap gap-4 items-center justify-center lg:items-stretch xl:items-center lg:justify-start">
                  <Link href="/consultation" className={LIGHT_BUTTON}>
                    {heroButtonLabel}
                  </Link>

                  <Link href={locationUrl(location)} className={GHOST_LIGHT_BUTTON}>
                    Back to {locationData.name} Services
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}