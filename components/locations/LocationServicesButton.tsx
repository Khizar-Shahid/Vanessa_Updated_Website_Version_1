'use client';

import React from 'react';
import Link from 'next/link';

interface LocationServicesButtonProps {
  href: string;
  isSamePage: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function LocationServicesButton({
  href,
  isSamePage,
  className,
  children,
}: LocationServicesButtonProps) {
  return (
    <Link
      href={href}
      scroll={true}
      onClick={(e) => {
        if (isSamePage) {
          e.preventDefault();
          const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      }}
      className={className}
    >
      {children}
    </Link>
  );
}
