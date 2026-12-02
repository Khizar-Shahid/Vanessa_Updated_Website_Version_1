import React from 'react';
import { Check, MapPin, Video } from 'lucide-react';
import ServiceFAQ from '@/components/services/ServiceFAQ';
import Reveal from '@/components/ui/Reveal';
import OrganicLine from '@/components/ui/OrganicLine';
import type { MiamiServicePageContent, MiamiSection } from '@/content/miami-services-content';

interface MiamiServiceSectionsProps {
  content: MiamiServicePageContent;
}

/* ───────────────────────────── layout plan ─────────────────────────────
 * Every section gets its own visual treatment so the page has rhythm:
 *   light split · numbered bento · dark feature · timeline · duo panels · ...
 * The plan is computed from the content, so it works for all four service
 * pages (and any future one) without per-page code.
 */

type Variant =
  | 'split' // light, sticky heading + ruled list
  | 'band' // soft green band, bullets in a white panel
  | 'dark' // charcoal feature section (max 2 per page, never adjacent)
  | 'bento' // one featured card + grid
  | 'tiles' // white tiles with big numerals
  | 'columns' // open ruled columns
  | 'duo' // two large panels (online / in-person)
  | 'timeline'; // numbered steps on a line

interface Plan {
  variant: Variant;
  bg: string;
  dark: boolean;
  prevDark: boolean;
}

const BG: Record<Variant, string> = {
  split: 'bg-background',
  band: 'bg-primary-soft/60',
  dark: 'bg-foreground',
  bento: 'bg-surface',
  tiles: 'bg-surface',
  columns: 'bg-background',
  duo: 'bg-background',
  timeline: 'bg-primary-soft/45',
};

function iconFor(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes('in-person')) return <MapPin size={24} />;
  if (lower.includes('online')) return <Video size={24} />;
  return null;
}

function buildPlans(sections: MiamiSection[]): Plan[] {
  let prevDark = false;
  let darkCount = 0;
  let bulletedProse = 0;
  let lastCards: Variant | null = null;

  return sections.map((section, index) => {
    let variant: Variant;

    if (section.kind === 'steps') {
      variant = 'timeline';
    } else if (section.kind === 'cards') {
      const n = section.cards.length;
      if (section.cards.some((card) => iconFor(card.title))) variant = 'duo';
      else if ((n === 4 || n === 5) && lastCards !== 'bento') variant = 'bento';
      else if (n >= 6) variant = 'tiles';
      else variant = 'columns';
      lastCards = variant;
    } else {
      const hasBullets = !!section.bullets && section.bullets.length > 0;
      const canDark = !prevDark && darkCount < 2 && index > 0;
      if (hasBullets) {
        variant = bulletedProse === 0 ? 'split' : canDark ? 'dark' : 'band';
        bulletedProse += 1;
      } else {
        variant = canDark ? 'dark' : 'split';
      }
    }

    const dark = variant === 'dark';
    if (dark) darkCount += 1;
    const plan: Plan = { variant, bg: BG[variant], dark, prevDark };
    prevDark = dark;
    return plan;
  });
}

/* ───────────────────────────── shared bits ───────────────────────────── */

const CONTAINER = 'w-full max-w-[1160px] mx-auto px-6';
const H2 =
  'font-serif font-normal text-balance leading-[1.08] m-0 text-4xl md:text-5xl lg:text-[52px]';

function Rule() {
  return <span className="block w-12 h-0.5 bg-primary mb-6" aria-hidden="true" />;
}

function Paragraphs({
  items,
  dark = false,
  className = '',
}: {
  items?: string[];
  dark?: boolean;
  className?: string;
}) {
  if (!items || items.length === 0) return null;
  return (
    <div className={`flex flex-col gap-4 max-w-[65ch] ${className}`}>
      {items.map((paragraph, i) => (
        <p
          key={i}
          className={`text-[16px] md:text-[17px] leading-[1.8] m-0 ${dark ? 'text-white/80' : 'text-muted'
            }`}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function Outro({ items, dark = false }: { items?: string[]; dark?: boolean }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-12 border-l-2 border-primary pl-6 md:pl-8 flex flex-col gap-3 max-w-[60ch]">
      {items.map((paragraph, i) => (
        <p
          key={i}
          className={`font-serif text-xl md:text-2xl leading-snug m-0 text-pretty ${dark ? 'text-white' : 'text-foreground'
            }`}
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function CheckIcon({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${dark ? 'bg-primary text-white' : 'bg-primary-soft text-primary'
        }`}
      aria-hidden="true"
    >
      <Check size={14} strokeWidth={2.5} />
    </span>
  );
}

function BulletList({
  items,
  dark = false,
  twoCol = true,
}: {
  items: string[];
  dark?: boolean;
  twoCol?: boolean;
}) {
  return (
    <ul
      className={`list-none p-0 m-0 grid grid-cols-1 ${twoCol ? 'sm:grid-cols-2 sm:gap-x-10' : ''
        }`}
    >
      {items.map((item, i) => (
        <li
          key={i}
          className={`flex items-start gap-3.5 py-4 border-t text-[15px] leading-relaxed ${dark ? 'border-white/15 text-white' : 'border-border text-foreground'
            }`}
        >
          <CheckIcon dark={dark} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Heading left, intro right (desktop); stacked on mobile. */
function SectionHeader({
  heading,
  intro,
  listLead,
}: {
  heading: string;
  intro?: string[];
  listLead?: string;
}) {
  const hasSide = (intro && intro.length > 0) || listLead;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 mb-12 md:mb-16 items-end">
      <div className="lg:col-span-6">
        <Rule />
        <h2 className={`${H2} text-foreground`}>{heading}</h2>
      </div>
      {hasSide && (
        <div className="lg:col-span-5 lg:col-start-8">
          <Paragraphs items={intro} />
          {listLead && (
            <p className="text-[16px] leading-relaxed text-foreground font-semibold mt-4 mb-0 max-w-[65ch]">
              {listLead}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/* ───────────────────────────── section renderers ───────────────────────────── */

function renderProse(section: Extract<MiamiSection, { kind: 'prose' }>, plan: Plan) {
  const bullets = section.bullets && section.bullets.length > 0 ? section.bullets : null;

  // ── DARK FEATURE ──
  if (plan.variant === 'dark') {
    const [lead, ...rest] = section.introParagraphs;
    return (
      <div className="relative">
        <div
          className="absolute -right-24 -top-32 w-[360px] md:w-[520px] pointer-events-none"
          aria-hidden="true"
        >
          <OrganicLine variant="curve-right" stroke="rgba(255,255,255,0.10)" />
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 lg:items-start gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Rule />
            <h2 className={`${H2} text-white`}>{section.heading}</h2>
            {bullets && <Paragraphs items={section.introParagraphs} dark className="mt-8" />}
          </div>

          <div className="lg:col-span-7 min-w-0">
            {bullets ? (
              <>
                {section.listLead && (
                  <p className="text-[16px] leading-relaxed text-white font-semibold mb-5 mt-0 max-w-[65ch]">
                    {section.listLead}
                  </p>
                )}
                <BulletList items={bullets} dark />
              </>
            ) : (
              <>
                {lead && (
                  <p className="font-serif text-2xl md:text-[30px] leading-snug text-white m-0 mb-8 text-pretty">
                    {lead}
                  </p>
                )}
                <Paragraphs items={rest} dark />
              </>
            )}
            <Outro items={section.outroParagraphs} dark />
          </div>
        </div>
      </div>
    );
  }

  // ── BAND: bullets inside a white panel ──
  if (plan.variant === 'band') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <Rule />
          <h2 className={`${H2} text-foreground`}>{section.heading}</h2>
          <Paragraphs items={section.introParagraphs} className="mt-8" />
        </div>

        <div className="lg:col-span-7 min-w-0">
          <div className="rounded-3xl bg-white border border-border p-7 md:p-10 shadow-sm">
            {section.listLead && (
              <p className="text-[16px] leading-relaxed text-foreground font-semibold mt-0 mb-3 max-w-[65ch]">
                {section.listLead}
              </p>
            )}
            {bullets && <BulletList items={bullets} twoCol={false} />}
          </div>
          <Outro items={section.outroParagraphs} />
        </div>
      </div>
    );
  }

  // ── SPLIT: sticky heading, ruled list ──
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <Rule />
          <h2 className={`${H2} text-foreground`}>{section.heading}</h2>
        </div>
      </div>

      <div className="lg:col-span-7 min-w-0">
        <Paragraphs items={section.introParagraphs} />

        {section.listLead && (
          <p className="text-[16px] leading-relaxed text-foreground font-semibold mt-10 mb-5 max-w-[65ch]">
            {section.listLead}
          </p>
        )}

        {bullets && (
          <div className={section.listLead ? '' : 'mt-10'}>
            <BulletList items={bullets} />
          </div>
        )}

        <Outro items={section.outroParagraphs} />
      </div>
    </div>
  );
}

function renderCards(section: Extract<MiamiSection, { kind: 'cards' }>, plan: Plan) {
  const cards = section.cards;
  const n = cards.length;

  const header = (
    <SectionHeader
      heading={section.heading}
      intro={section.introParagraphs}
      listLead={section.listLead}
    />
  );
  const outro =
    section.outroParagraphs && section.outroParagraphs.length > 0 ? (
      <Paragraphs items={section.outroParagraphs} className="mt-12" />
    ) : null;

  // ── DUO: two large panels, first one solid green ──
  if (plan.variant === 'duo') {
    return (
      <>
        {header}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {cards.map((card, i) => {
            const solid = i === 0;
            return (
              <div
                key={i}
                className={`group relative overflow-hidden rounded-3xl p-8 md:p-12 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${solid
                    ? 'bg-primary text-white'
                    : 'bg-white border border-border hover:border-primary/40 hover:shadow-md'
                  }`}
              >
                {solid && (
                  <div
                    className="absolute -right-16 -bottom-20 w-[300px] pointer-events-none"
                    aria-hidden="true"
                  >
                    <OrganicLine variant="curve-left" stroke="rgba(255,255,255,0.22)" />
                  </div>
                )}
                <span
                  className={`relative inline-flex h-14 w-14 items-center justify-center rounded-full mb-8 ${solid ? 'bg-white/15 text-white' : 'bg-primary-soft text-primary'
                    }`}
                  aria-hidden="true"
                >
                  {iconFor(card.title)}
                </span>
                <h3
                  className={`relative font-serif text-2xl md:text-[30px] mb-3 font-normal leading-tight ${solid ? 'text-white' : 'text-foreground'
                    }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`relative text-[15.5px] leading-[1.75] m-0 max-w-[48ch] ${solid ? 'text-white' : 'text-muted'
                    }`}
                >
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>
        {outro}
      </>
    );
  }

  // ── BENTO: one featured card + grid ──
  if (plan.variant === 'bento') {
    const lastIsOdd = (n - 1) % 2 === 1;
    return (
      <>
        {header}
        <ul className="list-none p-0 m-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, i) => {
            const num = String(i + 1).padStart(2, '0');
            if (i === 0) {
              return (
                <li
                  key={i}
                  className="md:col-span-2 lg:col-span-1 lg:row-span-2 rounded-3xl bg-primary-soft border border-primary/20 p-8 md:p-10 flex flex-col justify-between gap-10 min-h-[240px]"
                >
                  <span className="font-serif text-[64px] leading-none text-primary/40" aria-hidden="true">
                    {num}
                  </span>
                  <div>
                    <h3 className="font-serif text-3xl text-foreground font-normal leading-tight mb-3">
                      {card.title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.75] text-foreground/80 m-0 max-w-[40ch]">
                      {card.body}
                    </p>
                  </div>
                </li>
              );
            }
            const span = i === n - 1 && lastIsOdd ? 'md:col-span-2' : '';
            return (
              <li
                key={i}
                className={`group rounded-3xl bg-white border border-border p-7 md:p-8 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-primary/40 hover:shadow-md ${span}`}
              >
                <span className="block text-[13px] font-semibold tracking-[0.18em] text-primary mb-5">
                  {num}
                </span>
                <h3 className="font-serif text-[22px] text-foreground font-normal leading-snug mb-2.5 transition-colors duration-300 group-hover:text-primary">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-[1.75] text-muted m-0 max-w-[48ch]">{card.body}</p>
              </li>
            );
          })}
        </ul>
        {outro}
      </>
    );
  }

  // ── TILES: white tiles with big numerals ──
  if (plan.variant === 'tiles') {
    return (
      <>
        {header}
        <ul className="list-none p-0 m-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <li
              key={i}
              className="group relative overflow-hidden rounded-3xl bg-white border border-border p-7 md:p-8 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:border-primary/40 hover:shadow-md"
            >
              <span
                className="absolute right-6 top-2 font-serif text-[88px] leading-none text-primary/10 select-none transition-colors duration-300 group-hover:text-primary/20"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="relative mt-16 font-serif text-[22px] text-foreground font-normal leading-snug mb-2.5">
                {card.title}
              </h3>
              <p className="relative text-[15px] leading-[1.75] text-muted m-0 max-w-[48ch]">
                {card.body}
              </p>
            </li>
          ))}
        </ul>
        {outro}
      </>
    );
  }

  // ── COLUMNS: open editorial columns ──
  const gridCols =
    section.columns === 3 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2';
  return (
    <>
      {header}
      <ul className={`list-none p-0 m-0 grid ${gridCols} gap-x-10 lg:gap-x-14 gap-y-12`}>
        {cards.map((card, i) => (
          <li
            key={i}
            className="group border-t-2 border-foreground/15 pt-6 transition-colors duration-300 hover:border-primary motion-reduce:transition-none"
          >
            <span className="block text-[13px] font-semibold tracking-[0.18em] text-primary mb-5">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-serif text-2xl text-foreground font-normal leading-snug mb-3 transition-colors duration-300 group-hover:text-primary">
              {card.title}
            </h3>
            <p className="text-[15.5px] leading-[1.75] text-muted m-0 max-w-[48ch]">{card.body}</p>
          </li>
        ))}
      </ul>
      {outro}
    </>
  );
}

function renderSteps(section: Extract<MiamiSection, { kind: 'steps' }>) {
  const count = section.steps.length;
  const lgCols =
    count <= 2 ? 'lg:grid-cols-2' : count === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4';

  return (
    <>
      <SectionHeader heading={section.heading} intro={section.introParagraphs} />

      <ol className={`list-none p-0 m-0 grid grid-cols-1 sm:grid-cols-2 ${lgCols} gap-x-8 gap-y-12`}>
        {section.steps.map((step, i) => (
          <li key={i} className="relative border-t-2 border-primary/30 pt-8">
            <span
              className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-primary ring-4 ring-primary-soft"
              aria-hidden="true"
            />
            <span
              className="block font-serif text-[64px] leading-none text-primary/30 mb-5"
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-serif text-xl md:text-[22px] text-foreground font-normal leading-snug mb-2.5">
              {step.title}
            </h3>
            <p className="text-muted text-[15px] leading-[1.75] m-0 max-w-[40ch]">{step.body}</p>
          </li>
        ))}
      </ol>

      <Outro items={section.outroParagraphs} />
    </>
  );
}

/* ───────────────────────────── main component ───────────────────────────── */

export default function MiamiServiceSections({ content }: MiamiServiceSectionsProps) {
  const plans = buildPlans(content.sections);
  const lastBg = plans.length ? plans[plans.length - 1].bg : '';
  const faqBg = lastBg === 'bg-surface' ? 'bg-background' : 'bg-surface';

  return (
    <>
      {content.sections.map((section, index) => {
        const plan = plans[index];
        const border = index === 0 || plan.dark || plan.prevDark ? '' : 'border-t border-border';

        return (
          <section
            key={index}
            className={`relative overflow-clip py-20 md:py-28 ${plan.bg} ${border}`}
          >
            <div className={CONTAINER}>
              <Reveal>
                {section.kind === 'prose' && renderProse(section, plan)}
                {section.kind === 'cards' && renderCards(section, plan)}
                {section.kind === 'steps' && renderSteps(section)}
              </Reveal>
            </div>
          </section>
        );
      })}

      <section
        className={`py-20 md:py-28 ${faqBg} ${plans.length && plans[plans.length - 1].dark ? '' : 'border-t border-border'
          }`}
      >
        <div className={CONTAINER}>
          <Reveal>
            <ServiceFAQ faq={content.faq} heading={content.faqHeading} />
          </Reveal>
        </div>
      </section>
    </>
  );
}