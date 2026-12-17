import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CASE_STUDIES,
  type CaseStudy,
  type CaseStudyCategory,
} from '../data/portfolioData';
import { filterCaseStudies } from '../utils/portfolioLogic';
import { CaseStudyVisual } from './CaseStudyVisual';

interface CaseStudiesSectionProps {
  selectedCategory: CaseStudyCategory;
  onSelectCategory: (category: CaseStudyCategory) => void;
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function CaseStudiesSection({
  selectedCategory,
  onSelectCategory,
  selectedSkill,
  onSelectSkill,
}: CaseStudiesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredStudies = useMemo(
    () =>
      filterCaseStudies(CASE_STUDIES, {
        category: selectedCategory,
        skill: selectedSkill,
        searchQuery,
      }),
    [selectedCategory, selectedSkill, searchQuery]
  );

  // Close expanded write-up if it is filtered out
  useEffect(() => {
    if (
      expandedId &&
      !filteredStudies.some((study) => study.id === expandedId)
    ) {
      setExpandedId(null);
    }
  }, [filteredStudies, expandedId]);

  // Allow Escape key to collapse expanded write-up
  useEffect(() => {
    if (!expandedId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpandedId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedId]);

  const handleToggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleResetFilters = () => {
    onSelectCategory('All');
    onSelectSkill(null);
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedSkill !== null ||
    searchQuery.trim().length > 0;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-6 border-b border-[#E4E3DF] pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-[#27272D]">
        <div className="space-y-2">
          <h2
            id="work-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl dark:text-[#F4F4F6]"
          >
            01. Selected Case Studies
          </h2>
          <p className="max-w-[60ch] text-sm leading-relaxed text-[#57575E] sm:text-base dark:text-[#A1A1AA]">
            Deep dives across design systems, spatial interfaces, and frontend
            performance engineering. Expand any project to read the full write-up.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-[#57575E] dark:text-[#A1A1AA]">
          <span data-testid="case-study-count">
            {filteredStudies.length}{' '}
            {filteredStudies.length === 1 ? 'project' : 'projects'}
          </span>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Interactive Category Tabs */}
        <div
          role="group"
          aria-label="Filter case studies by discipline"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E4E3DF] bg-[#F3F2EF] p-1 dark:border-[#27272D] dark:bg-[#131316]"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                aria-pressed={isActive}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'bg-white text-[#141416] shadow-xs dark:bg-[#1C1C21] dark:text-[#F4F4F6]'
                    : 'text-[#57575E] hover:text-[#141416] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F6]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-64">
          <label htmlFor="case-study-search" className="sr-only">
            Search case studies
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#57575E] dark:text-[#A1A1AA]"
            aria-hidden="true"
          />
          <input
            id="case-study-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by keyword or client..."
            className="min-h-[40px] w-full rounded-lg border border-[#E4E3DF] bg-white pr-3 pl-9 text-xs text-[#141416] placeholder:text-[#57575E]/70 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 dark:border-[#27272D] dark:bg-[#131316] dark:text-[#F4F4F6] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#60A5FA]"
          />
        </div>
      </div>

      {/* Active Skill Filter Banner */}
      {selectedSkill && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E4E3DF] bg-white px-4 py-2.5 text-xs dark:border-[#27272D] dark:bg-[#131316]">
          <div className="flex items-center gap-2 text-[#57575E] dark:text-[#A1A1AA]">
            <span>Filtering case studies by skill:</span>
            <strong className="font-semibold text-[#141416] dark:text-[#F4F4F6]">
              {selectedSkill}
            </strong>
          </div>
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="inline-flex items-center gap-1 font-medium text-[#2563EB] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm dark:text-[#60A5FA]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear skill filter</span>
          </button>
        </div>
      )}

      {/* Grid or Empty State */}
      {filteredStudies.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E4E3DF] bg-white p-12 text-center dark:border-[#27272D] dark:bg-[#131316]">
          <h3 className="font-display text-lg font-semibold text-[#141416] dark:text-[#F4F4F6]">
            No matching case studies
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#57575E] dark:text-[#A1A1AA]">
            No projects match the current combination of discipline, skill tag,
            and search query.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#141416] px-4 py-2 text-xs font-semibold text-[#FAF9F7] transition-colors hover:bg-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:bg-[#F4F4F6] dark:text-[#0A0A0C] dark:hover:bg-[#3B82F6] dark:hover:text-white"
            >
              Reset all filters
            </button>
          )}
        </div>
      ) : (
        <div
          data-testid="case-study-grid"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filteredStudies.map((study, index) => {
            const isExpanded = expandedId === study.id;
            const isRightColumn = index % 2 === 1;
            const isLastItem = index === filteredStudies.length - 1;
            const prevStudy = index > 0 ? filteredStudies[index - 1] : null;
            const rowExpandedStudy = isExpanded
              ? study
              : isRightColumn && prevStudy && expandedId === prevStudy.id
                ? prevStudy
                : null;
            const shouldRenderWriteUpAfterThis =
              rowExpandedStudy !== null && (isRightColumn || isLastItem);

            return (
              <React.Fragment key={study.id}>
                <CaseStudyCard
                  study={study}
                  isExpanded={isExpanded}
                  selectedSkill={selectedSkill}
                  onToggleExpand={() => handleToggleExpand(study.id)}
                  onSelectSkill={(skill) =>
                    onSelectSkill(selectedSkill === skill ? null : skill)
                  }
                />

                {shouldRenderWriteUpAfterThis && rowExpandedStudy && (
                  <ExpandedWriteUp
                    study={rowExpandedStudy}
                    selectedSkill={selectedSkill}
                    onClose={() => setExpandedId(null)}
                    onSelectSkill={(skill) =>
                      onSelectSkill(selectedSkill === skill ? null : skill)
                    }
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}
    </section>
  );
}

interface CaseStudyCardProps {
  study: CaseStudy;
  isExpanded: boolean;
  selectedSkill: string | null;
  onToggleExpand: () => void;
  onSelectSkill: (skill: string) => void;
}

function CaseStudyCard({
  study,
  isExpanded,
  selectedSkill,
  onToggleExpand,
  onSelectSkill,
}: CaseStudyCardProps) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border bg-white p-6 transition-colors duration-150 dark:bg-[#131316] ${
        isExpanded
          ? 'border-[#2563EB] dark:border-[#60A5FA]'
          : 'border-[#E4E3DF] hover:border-[#C8C7C2] dark:border-[#27272D] dark:hover:border-[#3F3F46]'
      }`}
    >
      <div>
        <CaseStudyVisual variant={study.visualVariant} title={study.title} />

        {/* Quiet 1-line unboxed metadata (zero pills) */}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#57575E] dark:text-[#A1A1AA]">
          <span className="font-mono tabular-nums">{study.index}</span>
          <span aria-hidden="true">·</span>
          <span>{study.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{study.year}</span>
          <span aria-hidden="true">·</span>
          <span>{study.readTime}</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#141416] dark:text-[#F4F4F6]">
          {study.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#57575E] dark:text-[#A1A1AA]">
          {study.summary}
        </p>
      </div>

      <div className="mt-5 border-t border-[#E4E3DF] pt-4 dark:border-[#27272D]">
        {/* Unboxed interactive skill text links */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#57575E] dark:text-[#A1A1AA]">
          {study.skills.map((skill, idx) => {
            const isSelected = selectedSkill === skill;
            return (
              <span
                key={skill}
                className="inline-flex items-center gap-2.5 whitespace-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onSelectSkill(skill)}
                  aria-pressed={isSelected}
                  className={`transition-colors hover:text-[#2563EB] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm dark:hover:text-[#60A5FA] ${
                    isSelected
                      ? 'font-semibold text-[#2563EB] underline dark:text-[#60A5FA]'
                      : ''
                  }`}
                >
                  {skill}
                </button>
                {idx < study.skills.length - 1 && (
                  <span aria-hidden="true" className="opacity-45">
                    ·
                  </span>
                )}
              </span>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-[#141416] dark:text-[#F4F4F6]">
            {study.metrics[0].value}{' '}
            <span className="font-normal text-[#57575E] dark:text-[#A1A1AA]">
              · {study.client}
            </span>
          </span>

          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            aria-controls={`writeup-${study.id}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#E4E3DF] bg-[#FAF9F7] px-3.5 py-1.5 text-xs font-semibold text-[#141416] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#27272D] dark:bg-[#1C1C21] dark:text-[#F4F4F6] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
          >
            <span>{isExpanded ? 'Close write-up' : 'Read write-up'}</span>
            {isExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

interface ExpandedWriteUpProps {
  study: CaseStudy;
  selectedSkill: string | null;
  onClose: () => void;
  onSelectSkill: (skill: string) => void;
}

function ExpandedWriteUp({
  study,
  selectedSkill,
  onClose,
  onSelectSkill,
}: ExpandedWriteUpProps) {
  return (
    <div
      id={`writeup-${study.id}`}
      role="region"
      aria-label={`${study.title} full write-up`}
      className="md:col-span-2 rounded-2xl border border-[#2563EB]/40 bg-white p-6 sm:p-8 dark:border-[#60A5FA]/40 dark:bg-[#131316]"
    >
      {/* Write-up Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E3DF] pb-6 dark:border-[#27272D]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57575E] dark:text-[#A1A1AA]">
            <span className="font-mono tabular-nums">Case Study {study.index}</span>
            <span aria-hidden="true">·</span>
            <span>{study.client}</span>
            <span aria-hidden="true">·</span>
            <span>{study.role}</span>
            <span aria-hidden="true">·</span>
            <span>{study.year}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl dark:text-[#F4F4F6]">
            {study.title}
          </h3>
          <p className="mt-1 font-serif text-base italic text-[#57575E] dark:text-[#A1A1AA]">
            {study.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${study.title} write-up`}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E4E3DF] px-3.5 py-2 text-xs font-semibold text-[#141416] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F3F2EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-[#27272D] dark:text-[#F4F4F6] dark:hover:bg-[#1C1C21]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Close write-up</span>
        </button>
      </div>

      {/* Write-up Body */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <h4 className="font-display text-sm font-semibold text-[#141416] dark:text-[#F4F4F6]">
              The Challenge
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#57575E] dark:text-[#A1A1AA]">
              {study.writeUp.challenge}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#141416] dark:text-[#F4F4F6]">
              Design & Architecture Approach
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#57575E] dark:text-[#A1A1AA]">
              {study.writeUp.approach}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#141416] dark:text-[#F4F4F6]">
              Frontend Engineering Execution
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#57575E] dark:text-[#A1A1AA]">
              {study.writeUp.engineeringDetail}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-[#141416] dark:text-[#F4F4F6]">
              Outcome
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#57575E] dark:text-[#A1A1AA]">
              {study.writeUp.outcome}
            </p>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          {/* Quantified Metrics */}
          <div className="grid grid-cols-1 gap-4 border-t border-b border-[#E4E3DF] py-5 sm:grid-cols-3 lg:grid-cols-1 dark:border-[#27272D]">
            {study.metrics.map((metric) => (
              <div key={metric.label} className="flex items-baseline justify-between gap-4">
                <span className="font-display text-2xl font-bold text-[#141416] tabular-nums dark:text-[#F4F4F6]">
                  {metric.value}
                </span>
                <span className="text-right text-xs text-[#57575E] dark:text-[#A1A1AA]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          {/* Architecture Notes */}
          <div>
            <h4 className="font-display text-sm font-semibold text-[#141416] dark:text-[#F4F4F6]">
              Key Implementation Details
            </h4>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#57575E] dark:text-[#A1A1AA]">
              {study.writeUp.architectureNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Filter by project skills */}
          <div className="border-t border-[#E4E3DF] pt-4 dark:border-[#27272D]">
            <p className="text-xs font-medium text-[#57575E] dark:text-[#A1A1AA]">
              Filter portfolio by stack used here:
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {study.skills.map((skill) => {
                const isSelected = selectedSkill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => onSelectSkill(skill)}
                    aria-pressed={isSelected}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#2563EB] text-white dark:border-[#3B82F6] dark:bg-[#3B82F6]'
                        : 'border-[#E4E3DF] bg-[#FAF9F7] text-[#141416] hover:border-[#2563EB] dark:border-[#27272D] dark:bg-[#1C1C21] dark:text-[#F4F4F6] dark:hover:border-[#60A5FA]'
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
    </div>
  );
}
