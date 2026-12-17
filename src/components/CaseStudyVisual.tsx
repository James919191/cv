import React from 'react';
import type { VisualVariant } from '../data/portfolioData';

interface CaseStudyVisualProps {
  variant: VisualVariant;
  title: string;
}

export function CaseStudyVisual({ variant, title }: CaseStudyVisualProps) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E4E3DF] bg-[#F3F2EF] p-5 transition-colors duration-200 dark:border-[#27272D] dark:bg-[#131316]"
    >
      {variant === 'tokens' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>tokens.semantic.json</span>
            <span className="tabular-nums">190 → 44 vars</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-[#E4E3DF] bg-white p-2.5 dark:border-[#27272D] dark:bg-[#1C1C21]">
              <div className="h-5 w-full rounded bg-[#141416] dark:bg-[#F4F4F6]" />
              <div className="mt-2 text-[10px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
                ink.primary
              </div>
            </div>
            <div className="rounded-lg border border-[#E4E3DF] bg-white p-2.5 dark:border-[#27272D] dark:bg-[#1C1C21]">
              <div className="h-5 w-full rounded bg-[#2563EB] dark:bg-[#3B82F6]" />
              <div className="mt-2 text-[10px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
                accent.focus
              </div>
            </div>
            <div className="rounded-lg border border-[#E4E3DF] bg-white p-2.5 dark:border-[#27272D] dark:bg-[#1C1C21]">
              <div className="h-5 w-full rounded border border-[#E4E3DF] bg-[#FAF9F7] dark:border-[#27272D] dark:bg-[#0A0A0C]" />
              <div className="mt-2 text-[10px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
                surface.base
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#E4E3DF] pt-2.5 text-[11px] font-mono text-[#141416] dark:border-[#27272D] dark:text-[#F4F4F6]">
            <span>WCAG AA Contrast Gate</span>
            <span className="text-[#2563EB] dark:text-[#60A5FA]">100% Pass</span>
          </div>
        </div>
      )}

      {variant === 'canvas' && (
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>spatial-graph · quadtree</span>
            <span className="tabular-nums">16.2ms / frame</span>
          </div>
          <svg
            viewBox="0 0 320 130"
            className="h-28 w-full text-[#141416] dark:text-[#F4F4F6]"
            fill="none"
          >
            <path
              d="M72 42 C110 42, 110 85, 148 85"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <path
              d="M72 42 C112 42, 112 28, 148 28"
              stroke="#2563EB"
              strokeWidth="1.75"
            />
            <path
              d="M214 28 C240 28, 240 56, 260 56"
              stroke="#2563EB"
              strokeWidth="1.75"
            />
            <path
              d="M214 85 C240 85, 240 56, 260 56"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <rect
              x="12"
              y="26"
              width="60"
              height="32"
              rx="6"
              className="fill-white stroke-[#D4D3CE] dark:fill-[#1C1C21] dark:stroke-[#2F2F37]"
            />
            <rect
              x="148"
              y="12"
              width="66"
              height="32"
              rx="6"
              className="fill-white stroke-[#2563EB] dark:fill-[#1C1C21] dark:stroke-[#60A5FA]"
              strokeWidth="1.5"
            />
            <rect
              x="148"
              y="69"
              width="66"
              height="32"
              rx="6"
              className="fill-white stroke-[#D4D3CE] dark:fill-[#1C1C21] dark:stroke-[#2F2F37]"
            />
            <rect
              x="260"
              y="40"
              width="50"
              height="32"
              rx="6"
              className="fill-[#141416] dark:fill-[#F4F4F6]"
            />
          </svg>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>1,200 nodes culled</span>
            <span>Undo stack O(1)</span>
          </div>
        </div>
      )}

      {variant === 'checkout' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>procurement.sheet</span>
            <span className="tabular-nums">+31% completion</span>
          </div>
          <div className="grid grid-cols-5 gap-3">
            <div className="col-span-3 space-y-2 rounded-lg border border-[#E4E3DF] bg-white p-3 dark:border-[#27272D] dark:bg-[#1C1C21]">
              <div className="h-2 w-20 rounded bg-[#141416]/80 dark:bg-[#F4F4F6]/80" />
              <div className="h-6 w-full rounded border border-[#E4E3DF] bg-[#FAF9F7] dark:border-[#27272D] dark:bg-[#131316]" />
              <div className="grid grid-cols-2 gap-2">
                <div className="h-6 rounded border border-[#E4E3DF] bg-[#FAF9F7] dark:border-[#27272D] dark:bg-[#131316]" />
                <div className="h-6 rounded border border-[#2563EB] bg-[#2563EB]/10 dark:border-[#60A5FA]" />
              </div>
            </div>
            <div className="col-span-2 flex flex-col justify-between rounded-lg border border-[#E4E3DF] bg-white p-3 dark:border-[#27272D] dark:bg-[#1C1C21]">
              <div className="space-y-1.5">
                <div className="h-2 w-12 rounded bg-[#57575E]/40 dark:bg-[#A1A1AA]/40" />
                <div className="h-2 w-full rounded bg-[#57575E]/20 dark:bg-[#A1A1AA]/20" />
              </div>
              <div className="h-6 w-full rounded bg-[#2563EB] dark:bg-[#3B82F6]" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>Duty & VAT live calc</span>
            <span>9 locales</span>
          </div>
        </div>
      )}

      {variant === 'telemetry' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>trace.waterfall</span>
            <span className="tabular-nums">120,000 spans</span>
          </div>
          <div className="space-y-2 rounded-lg border border-[#E4E3DF] bg-white p-3 dark:border-[#27272D] dark:bg-[#1C1C21]">
            <div className="flex items-center gap-2">
              <span className="w-16 text-[10px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
                gateway
              </span>
              <div className="h-2.5 w-full rounded-sm bg-[#141416] dark:bg-[#F4F4F6]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-[10px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
                auth.jwt
              </span>
              <div className="ml-6 h-2.5 w-1/3 rounded-sm bg-[#2563EB] dark:bg-[#60A5FA]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-[10px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
                pg.query
              </span>
              <div className="ml-14 h-2.5 w-1/2 rounded-sm bg-[#57575E]/55 dark:bg-[#A1A1AA]/55" />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-16 text-[10px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
                render
              </span>
              <div className="ml-24 h-2.5 w-1/4 rounded-sm bg-[#2563EB]/75 dark:bg-[#60A5FA]/75" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>Web Worker buffer</span>
            <span>&lt;80ms filter</span>
          </div>
        </div>
      )}

      {variant === 'editor' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>monograph.spread</span>
            <span>66ch optical measure</span>
          </div>
          <div className="grid grid-cols-12 gap-3 rounded-lg border border-[#E4E3DF] bg-white p-3.5 dark:border-[#27272D] dark:bg-[#1C1C21]">
            <div className="col-span-7 space-y-2">
              <div className="font-serif text-sm italic text-[#141416] dark:text-[#F4F4F6]">
                Chapter IV — Rhythm
              </div>
              <div className="h-1.5 w-full rounded bg-[#57575E]/25 dark:bg-[#A1A1AA]/25" />
              <div className="h-1.5 w-5/6 rounded bg-[#57575E]/25 dark:bg-[#A1A1AA]/25" />
              <div className="h-1.5 w-4/6 rounded bg-[#57575E]/25 dark:bg-[#A1A1AA]/25" />
            </div>
            <div className="col-span-5 rounded border border-[#E4E3DF] bg-[#FAF9F7] p-2 dark:border-[#27272D] dark:bg-[#131316]">
              <div className="h-10 w-full rounded-sm bg-[#141416]/10 dark:bg-[#F4F4F6]/10" />
              <div className="mt-1.5 h-1.5 w-3/4 rounded bg-[#2563EB]/60 dark:bg-[#60A5FA]/60" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>6 editorial presets</span>
            <span>Zero CSS overrides</span>
          </div>
        </div>
      )}

      {variant === 'timeline' && (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>roadmap.grid</span>
            <span>ARIA keyboard matrix</span>
          </div>
          <div className="space-y-2 rounded-lg border border-[#E4E3DF] bg-white p-3 dark:border-[#27272D] dark:bg-[#1C1C21]">
            <div className="grid grid-cols-4 gap-2 border-b border-[#E4E3DF] pb-1.5 text-[10px] font-mono text-[#57575E] dark:border-[#27272D] dark:text-[#A1A1AA]">
              <span>Q1</span>
              <span>Q2</span>
              <span>Q3</span>
              <span>Q4</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="col-span-2 h-4 rounded-sm bg-[#141416] dark:bg-[#F4F4F6]" />
              <div className="col-start-3 col-span-2 h-4 rounded-sm bg-[#2563EB] dark:bg-[#3B82F6]" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="col-start-2 col-span-2 h-4 rounded-sm bg-[#57575E]/40 dark:bg-[#A1A1AA]/40" />
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57575E] dark:text-[#A1A1AA]">
            <span>Date-snap solver</span>
            <span>98/100 a11y score</span>
          </div>
        </div>
      )}

      <span className="sr-only">{title} architectural preview</span>
    </div>
  );
}
