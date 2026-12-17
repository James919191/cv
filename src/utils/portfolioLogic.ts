import type {
  CareerMilestone,
  CaseStudy,
  CaseStudyCategory,
} from '../data/portfolioData';

export interface ProjectFilterState {
  category: CaseStudyCategory;
  skill: string | null;
  searchQuery?: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export type ThemeMode = 'light' | 'dark';

export function filterCaseStudies(
  studies: CaseStudy[],
  filter: ProjectFilterState
): CaseStudy[] {
  const query = (filter.searchQuery ?? '').trim().toLowerCase();

  return studies.filter((study) => {
    const matchesCategory =
      filter.category === 'All' || study.category === filter.category;

    const matchesSkill =
      !filter.skill ||
      study.skills.some(
        (item) => item.toLowerCase() === filter.skill!.toLowerCase()
      );

    const matchesQuery =
      query.length === 0 ||
      study.title.toLowerCase().includes(query) ||
      study.subtitle.toLowerCase().includes(query) ||
      study.summary.toLowerCase().includes(query) ||
      study.client.toLowerCase().includes(query) ||
      study.skills.some((item) => item.toLowerCase().includes(query));

    return matchesCategory && matchesSkill && matchesQuery;
  });
}

export function getSkillUsageCounts(
  studies: CaseStudy[]
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const study of studies) {
    for (const skill of study.skills) {
      counts[skill] = (counts[skill] ?? 0) + 1;
    }
  }
  return counts;
}

export function getAdjacentMilestone(
  milestones: CareerMilestone[],
  currentId: string,
  direction: 'prev' | 'next'
): CareerMilestone | null {
  if (milestones.length === 0) return null;
  const currentIndex = milestones.findIndex((m) => m.id === currentId);
  if (currentIndex === -1) return milestones[0];

  const targetIndex =
    direction === 'next' ? currentIndex + 1 : currentIndex - 1;

  if (targetIndex < 0 || targetIndex >= milestones.length) {
    return null;
  }

  return milestones[targetIndex];
}

export function validateContactSubmission(
  input: ContactFormInput
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please provide a valid email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'That email address looks incomplete. Please check it.';
  }

  if (!input.scope.trim()) {
    errors.scope = 'Please select a project scope.';
  }

  if (trimmedMessage.length < 15) {
    errors.message =
      'Please share a short note about your project (at least 15 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function resolveInitialTheme(
  storedValue: string | null,
  systemPrefersDark: boolean
): ThemeMode {
  if (storedValue === 'light' || storedValue === 'dark') {
    return storedValue;
  }
  return systemPrefersDark ? 'dark' : 'light';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}
