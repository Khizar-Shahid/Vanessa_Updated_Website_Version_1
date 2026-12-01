import React from 'react';
import ServiceFAQ from '@/components/services/ServiceFAQ';
import type { MiamiServicePageContent, MiamiSection } from '@/content/miami-services-content';

interface MiamiServiceSectionsProps {
  content: MiamiServicePageContent;
}

function renderSection(section: MiamiSection, index: number) {
  const isWarm = section.variant === 'warm';
  const containerClass = isWarm
    ? 'bg-[#FAF5EE] rounded-2xl p-8 md:p-10 border border-border mb-14'
    : 'bg-white rounded-2xl p-8 md:p-10 border border-border shadow-sm mb-14';

  if (section.kind === 'prose') {
    return (
      <div key={index} className={containerClass}>
        <h2 className="font-serif text-[26px] md:text-[28px] mb-5 text-foreground font-medium leading-snug">
          {section.heading}
        </h2>

        <div className="flex flex-col gap-4">
          {section.introParagraphs.map((paragraph, pIdx) => (
            <p key={pIdx} className="text-[15.5px] leading-relaxed text-muted m-0">
              {paragraph}
            </p>
          ))}
        </div>

        {section.listLead && (
          <p className="text-[15.5px] leading-relaxed text-foreground font-medium mt-6 mb-3.5">
            {section.listLead}
          </p>
        )}

        {section.bullets && section.bullets.length > 0 && (
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            {section.bullets.map((item, bIdx) => (
              <li
                key={bIdx}
                className="text-[15px] leading-relaxed text-foreground flex items-start gap-2.5"
              >
                <span className="text-primary font-bold leading-none mt-1">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {section.outroParagraphs && section.outroParagraphs.length > 0 && (
          <div className="flex flex-col gap-4 mt-6">
            {section.outroParagraphs.map((paragraph, oIdx) => (
              <p key={oIdx} className="text-[15.5px] leading-relaxed text-muted m-0">
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (section.kind === 'cards') {
    const gridCols =
      section.columns === 3
        ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1 md:grid-cols-2';
    const cardBg = isWarm ? 'bg-white' : 'bg-[#FAF6F1]';

    return (
      <div key={index} className={containerClass}>
        <h2 className="font-serif text-[26px] md:text-[28px] mb-4 text-foreground font-medium leading-snug">
          {section.heading}
        </h2>

        {section.introParagraphs && section.introParagraphs.length > 0 && (
          <div className="flex flex-col gap-3 mb-5">
            {section.introParagraphs.map((paragraph, pIdx) => (
              <p key={pIdx} className="text-[15.5px] leading-relaxed text-muted m-0">
                {paragraph}
              </p>
            ))}
          </div>
        )}

        {section.listLead && (
          <p className="text-[15.5px] leading-relaxed text-foreground font-medium mb-4">
            {section.listLead}
          </p>
        )}

        <div className={`grid ${gridCols} gap-5`}>
          {section.cards.map((card, cIdx) => (
            <div
              key={cIdx}
              className={`${cardBg} rounded-xl p-6 border border-border shadow-sm`}
            >
              <h3 className="font-serif text-[19px] mb-2 text-primary font-medium leading-snug">
                {card.title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-muted m-0">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        {section.outroParagraphs && section.outroParagraphs.length > 0 && (
          <div className="flex flex-col gap-3 mt-6">
            {section.outroParagraphs.map((paragraph, oIdx) => (
              <p key={oIdx} className="text-[15.5px] leading-relaxed text-muted m-0">
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </div>
    );
  }

  // steps
  const stepCardBg = isWarm ? 'bg-white' : 'bg-[#FAF6F1]';
  return (
    <div key={index} className={containerClass}>
      <h2 className="font-serif text-[26px] md:text-[28px] mb-4 text-foreground font-medium leading-snug">
        {section.heading}
      </h2>

      {section.introParagraphs && section.introParagraphs.length > 0 && (
        <div className="flex flex-col gap-3 mb-6">
          {section.introParagraphs.map((paragraph, pIdx) => (
            <p key={pIdx} className="text-[15.5px] leading-relaxed text-muted m-0">
              {paragraph}
            </p>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {section.steps.map((step, sIdx) => (
          <div
            key={sIdx}
            className={`${stepCardBg} rounded-xl p-6 border border-border shadow-sm`}
          >
            <h3 className="font-serif text-[18px] mb-2 text-accent font-medium leading-snug">
              {step.title}
            </h3>
            <p className="text-[14.5px] leading-relaxed text-muted m-0">
              {step.body}
            </p>
          </div>
        ))}
      </div>

      {section.outroParagraphs && section.outroParagraphs.length > 0 && (
        <div className="flex flex-col gap-3 mt-6">
          {section.outroParagraphs.map((paragraph, oIdx) => (
            <p key={oIdx} className="text-[15.5px] leading-relaxed text-muted m-0">
              {paragraph}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MiamiServiceSections({ content }: MiamiServiceSectionsProps) {
  return (
    <>
      {content.sections.map((section, idx) => renderSection(section, idx))}
      <ServiceFAQ faq={content.faq} heading={content.faqHeading} />
    </>
  );
}
