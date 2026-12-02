import React from 'react';
import { Check } from 'lucide-react';

interface ServiceSessionOverviewProps {
  whoItsFor: string[];
  whatSessionsLookLike: string[];
}

export default function ServiceSessionOverview({
  whoItsFor,
  whatSessionsLookLike,
}: ServiceSessionOverviewProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      {/* Who It's For: light card */}
      <div className="rounded-3xl bg-white border border-border p-8 md:p-12">
        <span className="block w-12 h-0.5 bg-primary mb-6" aria-hidden="true" />
        <h3 className="font-serif text-3xl md:text-[34px] mb-6 text-foreground font-normal leading-tight">
          Who This Is For
        </h3>
        <ul className="list-none p-0 m-0 max-w-[65ch]">
          {whoItsFor.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3.5 py-4 border-t border-border text-[15px] leading-relaxed text-foreground"
            >
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary"
                aria-hidden="true"
              >
                <Check size={14} strokeWidth={2.5} />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* What Sessions Look Like: dark card for contrast */}
      <div className="rounded-3xl bg-foreground p-8 md:p-12">
        <span className="block w-12 h-0.5 bg-primary mb-6" aria-hidden="true" />
        <h3 className="font-serif text-3xl md:text-[34px] mb-6 text-white font-normal leading-tight">
          What Sessions Look Like
        </h3>
        <ul className="list-none p-0 m-0 max-w-[65ch]">
          {whatSessionsLookLike.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-4 py-4 border-t border-white/15 text-[15px] leading-relaxed text-white"
            >
              <span
                className="font-serif text-xl leading-none text-primary pt-0.5 shrink-0"
                aria-hidden="true"
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}