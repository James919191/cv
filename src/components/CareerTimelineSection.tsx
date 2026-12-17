import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CAREER_TIMELINE } from '../data/portfolioData';
import { getAdjacentMilestone } from '../utils/portfolioLogic';

interface CareerTimelineSectionProps {
  selectedSkill: string | null;
  onSelectSkillAndJump: (skill: string) => void;
}

export function CareerTimelineSection({
  selectedSkill,
  onSelectSkillAndJump,
}: CareerTimelineSectionProps) {
  const [activeId, setActiveId] = useState<string>(CAREER_TIMELINE[0].id);

  const activeMilestone =
    CAREER_TIMELINE.find((item) => item.id === activeId) ?? CAREER_TIMELINE[0];

  const prevMilestone = getAdjacentMilestone(CAREER_TIMELINE, activeId, 'prev');
  const nextMilestone = getAdjacentMilestone(CAREER_TIMELINE, activeId, 'next');

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="mx-auto max-w-6xl border-t border-[#E4E3DF] px-5 py-14 sm:px-8 sm:py-20 dark:border-[#27272D]"
    >
      <div className="flex flex-col gap-4 border-b border-[#E4E3DF] pb-8 sm:flex-row sm:items-end sm:justify-between dark:border-[#27272D]">
        <div className="space-y-2">
          <h2
            id="timeline-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl dark:text-[#F4F4F6]"
          >
            02. Career Timeline
          </h2>
          <p className="max-w-[60ch] text-sm leading-relaxed text-[#57575E] sm:text-base dark:text-[#A1A1AA]">
            Eight years spanning design studios, European commerce platforms,
            workflow automation, and multi-brand design architecture.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!prevMilestone}
            onClick={() => prevMilestone && setActiveId(prevMilestone.id)}
            aria-label="Previous career role"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E4E3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#141416] whitespace-nowrap shrink-0 transition-colors hover:border-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#27272D] dark:bg-[#131316] dark:text-[#F4F4F6] dark:hover:border-[#60A5FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Newer</span>
          </button>
          <button
            type="button"
            disabled={!nextMilestone}
            onClick={() => nextMilestone && setActiveId(nextMilestone.id)}
            aria-label="Next career role"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E4E3DF] bg-white px-3 py-1.5 text-xs font-medium text-[#141416] whitespace-nowrap shrink-0 transition-colors hover:border-[#2563EB] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#27272D] dark:bg-[#131316] dark:text-[#F4F4F6] dark:hover:border-[#60A5FA]"
          >
            <span>Earlier</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Interactive Timeline Rail */}
        <div
          role="tablist"
          aria-label="Career milestones"
          aria-orientation="vertical"
          className="relative flex flex-col gap-3 lg:col-span-5"
        >
          {CAREER_TIMELINE.map((milestone) => {
            const isActive = milestone.id === activeMilestone.id;
            return (
              <button
                key={milestone.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`milestone-panel-${milestone.id}`}
                id={`milestone-tab-${milestone.id}`}
                onClick={() => setActiveId(milestone.id)}
                className={`group flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'border-[#2563EB] bg-white dark:border-[#60A5FA] dark:bg-[#131316]'
                    : 'border-[#E4E3DF] bg-transparent hover:border-[#C8C7C2] hover:bg-white/60 dark:border-[#27272D] dark:hover:border-[#3F3F46] dark:hover:bg-[#131316]/60'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#2563EB] dark:bg-[#60A5FA]'
                      : 'bg-[#D4D3CE] group-hover:bg-[#57575E] dark:bg-[#3F3F46] dark:group-hover:bg-[#A1A1AA]'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#57575E] dark:text-[#A1A1AA]">
                      {milestone.period}
                    </span>
                    <span className="text-xs text-[#57575E] dark:text-[#A1A1AA]">
                      {milestone.location}
                    </span>
                  </div>
                  <p className="mt-1 font-display text-base font-semibold text-[#141416] dark:text-[#F4F4F6]">
                    {milestone.role}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#57575E] dark:text-[#A1A1AA]">
                    {milestone.company}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Milestone Detail View */}
        <div
          role="tabpanel"
          id={`milestone-panel-${activeMilestone.id}`}
          aria-labelledby={`milestone-tab-${activeMilestone.id}`}
          className="flex flex-col justify-between rounded-2xl border border-[#E4E3DF] bg-white p-6 sm:p-8 lg:col-span-7 dark:border-[#27272D] dark:bg-[#131316]"
        >
          <div>
            {/* Unboxed metadata row */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57575E] dark:text-[#A1A1AA]">
              <span className="font-mono tabular-nums">
                {activeMilestone.period}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeMilestone.location}</span>
              <span aria-hidden="true">·</span>
              <span>{activeMilestone.type}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#141416] dark:text-[#F4F4F6]">
              {activeMilestone.role}
            </h3>
            <p className="mt-1 font-serif text-lg italic text-[#2563EB] dark:text-[#60A5FA]">
              {activeMilestone.company}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#57575E] sm:text-base dark:text-[#A1A1AA]">
              {activeMilestone.summary}
            </p>

            <div className="mt-6 border-t border-b border-[#E4E3DF] py-4 dark:border-[#27272D]">
              <p className="text-xs font-medium text-[#57575E] dark:text-[#A1A1AA]">
                Key Outcome
              </p>
              <p className="mt-1 font-display text-base font-semibold text-[#141416] dark:text-[#F4F4F6]">
                {activeMilestone.impactMetric}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold text-[#141416] dark:text-[#F4F4F6]">
                Core Contributions
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#57575E] dark:text-[#A1A1AA]">
                {activeMilestone.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-[#E4E3DF] pt-5 dark:border-[#27272D]">
            <p className="text-xs text-[#57575E] dark:text-[#A1A1AA]">
              Select a skill to filter matching case studies:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeMilestone.skills.map((skill) => {
                const isSelected = selectedSkill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => onSelectSkillAndJump(skill)}
                    aria-pressed={isSelected}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#2563EB] text-white dark:border-[#3B82F6] dark:bg-[#3B82F6]'
                        : 'border-[#E4E3DF] bg-[#FAF9F7] text-[#141416] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#27272D] dark:bg-[#1C1C21] dark:text-[#F4F4F6] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
