'use client';

import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

/**
 * Subtle fade-and-rise on scroll.
 * - Renders fully visible on the server and without JS (no hidden content).
 * - Only elements that start below the fold are hidden after mount, then revealed.
 * - Disabled entirely for prefers-reduced-motion.
 */
export default function Reveal({ children, className = '', delay = 0 }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [state, setState] = useState<'visible' | 'hidden' | 'shown'>('visible');

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (typeof IntersectionObserver === 'undefined') return;

        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) return; // already on screen

        setState('hidden');

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setState('shown');
                    observer.disconnect();
                }
            },
            { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const stateClass =
        state === 'hidden'
            ? 'opacity-0 translate-y-6 transition-[opacity,transform] duration-700 ease-out'
            : state === 'shown'
                ? 'opacity-100 translate-y-0 transition-[opacity,transform] duration-700 ease-out'
                : '';

    return (
        <div
            ref={ref}
            className={`${stateClass} ${className}`}
            style={state === 'visible' ? undefined : { transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}