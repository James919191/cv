import React from 'react';
import { ArrowUp, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../utils/portfolioLogic';

interface FooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  return (
    <footer className="border-t border-[#E4E3DF] bg-[#FAF9F7] dark:border-[#27272D] dark:bg-[#0A0A0C]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[#57575E] sm:flex-row sm:items-center sm:px-8 dark:text-[#A1A1AA]">
        <p>© 2026 Sherzod Xakimov · Product Design & Frontend Engineering</p>

        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 font-medium text-[#141416] transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm dark:text-[#F4F4F6] dark:hover:text-[#60A5FA]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Switch to Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Switch to Dark</span>
              </>
            )}
          </button>

          <a
            href="#top"
            className="inline-flex items-center gap-1 font-medium text-[#141416] transition-colors hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm dark:text-[#F4F4F6] dark:hover:text-[#60A5FA]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
