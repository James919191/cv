import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../utils/portfolioLogic';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const PROOF_METRICS = [
  { value: '8+ yrs', label: 'Product design & frontend craft' },
  { value: '14 apps', label: 'Unified under Kestrel design tokens' },
  { value: '60 fps', label: 'Spatial canvas at 1,200 nodes' },
  { value: '+31%', label: 'Procurement checkout conversion lift' },
];

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16"
    >
      {/* Top utility bar inside hero: unboxed descriptor + light/dark toggle */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E3DF] pb-4 dark:border-[#27272D]">
        <div className="flex flex-col gap-1 text-xs font-medium text-[#57575E] sm:flex-row sm:flex-wrap sm:items-center sm:gap-2 dark:text-[#A1A1AA]">
          <span>Product Designer & Frontend Engineer</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="flex items-center gap-2">
            <span>Tashkent & Remote</span>
            <span aria-hidden="true">·</span>
            <span>8 Years Experience</span>
          </span>
        </div>

        <div
          role="group"
          aria-label="Color theme"
          className="inline-flex items-center rounded-lg border border-[#E4E3DF] bg-[#F3F2EF] p-1 dark:border-[#27272D] dark:bg-[#131316]"
        >
          <button
            type="button"
            onClick={() => theme === 'dark' && onToggleTheme()}
            aria-pressed={theme === 'light'}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              theme === 'light'
                ? 'bg-white text-[#141416] shadow-xs dark:bg-[#1C1C21] dark:text-[#F4F4F6]'
                : 'text-[#57575E] hover:text-[#141416] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F6]'
            }`}
          >
            <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Light</span>
          </button>
          <button
            type="button"
            onClick={() => theme === 'light' && onToggleTheme()}
            aria-pressed={theme === 'dark'}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
              theme === 'dark'
                ? 'bg-white text-[#141416] shadow-xs dark:bg-[#1C1C21] dark:text-[#F4F4F6]'
                : 'text-[#57575E] hover:text-[#141416] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F6]'
            }`}
          >
            <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dark</span>
          </button>
        </div>
      </div>

      {/* Split-screen Hero */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-[#141416] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] dark:text-[#F4F4F6]">
              Designing calm systems and engineering{' '}
              <span className="font-serif font-normal italic text-[#2563EB] dark:text-[#60A5FA]">
                resilient
              </span>{' '}
              interfaces.
            </h1>

            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[#57575E] sm:text-lg dark:text-[#A1A1AA]">
              I bridge product design and frontend architecture—translating complex
              workflows into accessible design systems, high-frame-rate canvases, and
              durable TypeScript & React applications.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 pt-2">
            <a
              href="#work"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] dark:focus-visible:ring-offset-[#0A0A0C]"
            >
              <span>Explore Case Studies</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#timeline"
              className="inline-flex min-h-[44px] items-center gap-1.5 py-2 text-sm font-medium text-[#141416] whitespace-nowrap shrink-0 transition-colors hover:text-[#2563EB] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm dark:text-[#F4F4F6] dark:hover:text-[#60A5FA]"
            >
              <span>Career Timeline</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Column: Portrait Visual Container */}
        <div className="lg:col-span-5">
          <figure className="flex h-full flex-col">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-[#E4E3DF] bg-[#F3F2EF] sm:h-80 lg:h-full lg:min-h-[340px] dark:border-[#27272D] dark:bg-[#131316]">
              {!imageError ? (
                <img
                  src="/assets/aistudio/Screenshot_2026-12-08_22-24-59_119d58f5.png"
                  alt="Portrait of Sherzod Xakimov, Product Designer and Frontend Engineer"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <span className="font-display text-2xl font-semibold text-[#141416] dark:text-[#F4F4F6]">
                    SX
                  </span>
                  <span className="mt-2 text-xs text-[#57575E] dark:text-[#A1A1AA]">
                    Sherzod Xakimov
                  </span>
                </div>
              )}
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-xs text-[#57575E] dark:text-[#A1A1AA]">
              <span>Sherzod Xakimov — Principal Design Engineer</span>
              <span className="font-mono tabular-nums">2017–2026</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Full-width Proof Strip below Hero Split */}
      <div className="mt-12 grid grid-cols-2 gap-6 border-t border-b border-[#E4E3DF] py-6 lg:grid-cols-4 dark:border-[#27272D]">
        {PROOF_METRICS.map((metric) => (
          <div key={metric.label} className="space-y-1">
            <p className="font-display text-2xl font-bold tracking-tight text-[#141416] tabular-nums sm:text-3xl dark:text-[#F4F4F6]">
              {metric.value}
            </p>
            <p className="text-xs leading-snug text-[#57575E] dark:text-[#A1A1AA]">
              {metric.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
