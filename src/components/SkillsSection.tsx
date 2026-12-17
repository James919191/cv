import React, { useMemo } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES, SKILL_GROUPS } from '../data/portfolioData';
import { getSkillUsageCounts } from '../utils/portfolioLogic';

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkillAndJump: (skill: string | null) => void;
}

export function SkillsSection({
  selectedSkill,
  onSelectSkillAndJump,
}: SkillsSectionProps) {
  const skillCounts = useMemo(() => getSkillUsageCounts(CASE_STUDIES), []);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl border-t border-[#E4E3DF] px-5 py-14 sm:px-8 sm:py-20 dark:border-[#27272D]"
    >
      <div className="flex flex-col gap-4 border-b border-[#E4E3DF] pb-8 sm:flex-row sm:items-end sm:justify-between dark:border-[#27272D]">
        <div className="space-y-2">
          <h2
            id="skills-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl dark:text-[#F4F4F6]"
          >
            03. Capabilities & Skill Tags
          </h2>
          <p className="max-w-[60ch] text-sm leading-relaxed text-[#57575E] sm:text-base dark:text-[#A1A1AA]">
            Tools and disciplines practiced daily across design and engineering.
            Select any skill tag to filter related case studies above.
          </p>
        </div>

        {selectedSkill && (
          <button
            type="button"
            onClick={() => onSelectSkillAndJump(null)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E4E3DF] bg-white px-3.5 py-1.5 text-xs font-medium text-[#141416] whitespace-nowrap shrink-0 transition-colors hover:border-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#27272D] dark:bg-[#131316] dark:text-[#F4F4F6] dark:hover:border-[#60A5FA]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear “{selectedSkill}” filter</span>
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div key={group.id} className="space-y-4">
            <div className="border-b border-[#E4E3DF] pb-3 dark:border-[#27272D]">
              <h3 className="font-display text-lg font-semibold text-[#141416] dark:text-[#F4F4F6]">
                {group.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#57575E] dark:text-[#A1A1AA]">
                {group.description}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              {group.skills.map((skill) => {
                const count = skillCounts[skill.name] ?? 0;
                const isSelected = selectedSkill === skill.name;

                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() =>
                      onSelectSkillAndJump(isSelected ? null : skill.name)
                    }
                    aria-pressed={isSelected}
                    className={`group flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#2563EB] text-white dark:border-[#3B82F6] dark:bg-[#3B82F6]'
                        : 'border-[#E4E3DF] bg-white hover:border-[#2563EB] dark:border-[#27272D] dark:bg-[#131316] dark:hover:border-[#60A5FA]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-display text-sm font-semibold ${
                            isSelected
                              ? 'text-white'
                              : 'text-[#141416] dark:text-[#F4F4F6]'
                          }`}
                        >
                          {skill.name}
                        </span>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            isSelected
                              ? 'text-white/80'
                              : 'text-[#57575E] dark:text-[#A1A1AA]'
                          }`}
                        >
                          {skill.years}
                        </span>
                      </div>
                      <p
                        className={`mt-0.5 text-xs leading-snug ${
                          isSelected
                            ? 'text-white/85'
                            : 'text-[#57575E] dark:text-[#A1A1AA]'
                        }`}
                      >
                        {skill.focus}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected
                            ? 'text-white'
                            : 'text-[#57575E] dark:text-[#A1A1AA]'
                        }`}
                      >
                        {count} {count === 1 ? 'study' : 'studies'}
                      </span>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isSelected
                            ? 'text-white'
                            : 'text-[#57575E] group-hover:text-[#2563EB] dark:text-[#A1A1AA] dark:group-hover:text-[#60A5FA]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
