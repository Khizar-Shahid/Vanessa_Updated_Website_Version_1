import React from 'react';
import { Plus } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

interface ServiceFAQProps {
  faq: FAQItem[];
  heading?: string;
}

/**
 * Accordion built on native <details>/<summary>.
 * - Toggles without any JavaScript, so it cannot break on hydration issues.
 * - Every answer stays in the HTML (crawlable).
 * - Fully keyboard accessible (Enter / Space) out of the box.
 * - Responsive: heading beside the list on desktop, stacked on mobile.
 */
export default function ServiceFAQ({ faq, heading = 'Common Questions' }: ServiceFAQProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      <style>{`
        @keyframes service-faq-in {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: none; }
        }
        .service-faq details[open] > .service-faq-answer {
          animation: service-faq-in 0.28s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .service-faq details[open] > .service-faq-answer { animation: none; }
        }
      `}</style>

      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <span className="block w-10 h-0.5 bg-primary mb-5" aria-hidden="true" />
          <h3 className="font-serif text-3xl md:text-4xl font-normal text-foreground text-balance leading-tight m-0">
            {heading}
          </h3>
        </div>
      </div>

      <div className="service-faq lg:col-span-8 min-w-0">
        <div className="border-t border-border">
          {faq.map((item, idx) => (
            <details key={idx} open={idx === 0} className="group border-b border-border">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-5 py-5 md:py-6 text-left [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 rounded-sm">
                <span className="flex items-baseline gap-4 min-w-0">
                  <span
                    className="text-[13px] font-semibold tracking-[0.18em] text-primary shrink-0"
                    aria-hidden="true"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-serif text-[18px] md:text-xl font-medium text-foreground leading-snug min-w-0 break-words transition-colors group-hover:text-primary">
                    {item.q}
                  </span>
                </span>
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-primary transition-all duration-300 motion-reduce:transition-none group-hover:border-primary group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-white"
                  aria-hidden="true"
                >
                  <Plus size={18} strokeWidth={2} />
                </span>
              </summary>

              <div className="service-faq-answer pb-7 pl-0 sm:pl-[34px] pr-0 md:pr-16 text-[15.5px] leading-[1.75] text-muted max-w-[68ch]">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}