import test from 'node:test';
import assert from 'node:assert/strict';
import { CAREER_TIMELINE, CASE_STUDIES } from '../data/portfolioData';
import {
  filterCaseStudies,
  getAdjacentMilestone,
  getNextTheme,
  getSkillUsageCounts,
  resolveInitialTheme,
  validateContactSubmission,
} from './portfolioLogic';

test('filterCaseStudies returns all projects for All category with no skill filter', () => {
  const result = filterCaseStudies(CASE_STUDIES, {
    category: 'All',
    skill: null,
  });
  assert.equal(result.length, CASE_STUDIES.length);
});

test('filterCaseStudies filters accurately by category and skill combined', () => {
  const designSystemsOnly = filterCaseStudies(CASE_STUDIES, {
    category: 'Design Systems',
    skill: null,
  });
  assert.equal(designSystemsOnly.length, 2);
  assert.ok(designSystemsOnly.every((s) => s.category === 'Design Systems'));

  const filteredBySkill = filterCaseStudies(CASE_STUDIES, {
    category: 'Design Systems',
    skill: 'Figma',
  });
  assert.equal(filteredBySkill.length, 1);
  assert.equal(filteredBySkill[0].id, 'kestrel-design-system');
});

test('filterCaseStudies supports case-insensitive search queries across client and skills', () => {
  const result = filterCaseStudies(CASE_STUDIES, {
    category: 'All',
    skill: null,
    searchQuery: 'meridian',
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'meridian-canvas-studio');
});

test('getSkillUsageCounts computes accurate project frequency per skill', () => {
  const counts = getSkillUsageCounts(CASE_STUDIES);
  assert.equal(counts['TypeScript'], 5);
  assert.equal(counts['React'], 5);
  assert.equal(counts['Figma'], 3);
});

test('getAdjacentMilestone navigates forward and backward and stops at bounds', () => {
  const firstId = CAREER_TIMELINE[0].id;
  const second = getAdjacentMilestone(CAREER_TIMELINE, firstId, 'next');
  assert.equal(second?.id, CAREER_TIMELINE[1].id);
  assert.equal(getAdjacentMilestone(CAREER_TIMELINE, firstId, 'prev'), null);

  const lastId = CAREER_TIMELINE[CAREER_TIMELINE.length - 1].id;
  assert.equal(getAdjacentMilestone(CAREER_TIMELINE, lastId, 'next'), null);
});

test('validateContactSubmission enforces required fields and email format', () => {
  const invalid = validateContactSubmission({
    name: 'A',
    email: 'bad-email',
    scope: '',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.scope);
  assert.ok(invalid.errors.message);

  const valid = validateContactSubmission({
    name: 'Maya Lin',
    email: 'maya@studio.org',
    scope: 'Design System Architecture',
    message: 'Looking to partner on a multi-product design system refresh in Q1.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('theme helpers resolve stored preference and toggle cleanly', () => {
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});
