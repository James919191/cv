import React, { useEffect, useState } from 'react';
import type { CaseStudyCategory } from './data/portfolioData';
import {
  getNextTheme,
  resolveInitialTheme,
  type ThemeMode,
} from './utils/portfolioLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CareerTimelineSection } from './components/CareerTimelineSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const THEME_STORAGE_KEY = 'portfolio_theme';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      stored = null;
    }
    const prefersDark =
      window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    return resolveInitialTheme(stored, prefersDark);
  });

  const [selectedCategory, setSelectedCategory] =
    useState<CaseStudyCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => getNextTheme(prev));
  };

  const handleSelectSkillAndJump = (skill: string | null) => {
    setSelectedSkill(skill);
    if (skill) {
      setSelectedCategory('All');
      const workEl = document.getElementById('work');
      if (workEl) {
        workEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#141416] transition-colors duration-200 dark:bg-[#0A0A0C] dark:text-[#F4F4F6]">
      <Header />
      <main>
        <HeroSection theme={theme} onToggleTheme={handleToggleTheme} />
        <CaseStudiesSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedSkill={selectedSkill}
          onSelectSkill={setSelectedSkill}
        />
        <CareerTimelineSection
          selectedSkill={selectedSkill}
          onSelectSkillAndJump={(skill) =>
            handleSelectSkillAndJump(selectedSkill === skill ? null : skill)
          }
        />
        <SkillsSection
          selectedSkill={selectedSkill}
          onSelectSkillAndJump={handleSelectSkillAndJump}
        />
        <ContactSection />
      </main>
      <Footer theme={theme} onToggleTheme={handleToggleTheme} />
    </div>
  );
}
