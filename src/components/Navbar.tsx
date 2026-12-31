import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'workspace' | 'results' | 'permission_result' | 'compare_result';
  onGoHome: () => void;
  onJumpToSection: (sectionId: string) => void;
  onOpenWorkspace: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onGoHome,
  onJumpToSection,
  onOpenWorkspace,
}) => {
  const handleSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    if (currentView !== 'home') {
      onGoHome();
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      onJumpToSection(sectionId);
    }
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-800/80 bg-[#070B16]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          <ShieldCheck className="h-5 w-5 text-violet-400" strokeWidth={2.2} />
          <span>GOTCHA</span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            className="shrink-0 whitespace-nowrap transition-colors hover:text-white"
          >
            Home
          </a>
          <a
            href="#features"
            onClick={(e) => handleSection(e, 'features')}
            className="shrink-0 whitespace-nowrap transition-colors hover:text-white"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={(e) => handleSection(e, 'how-it-works')}
            className="shrink-0 whitespace-nowrap transition-colors hover:text-white"
          >
            How It Works
          </a>
          <a
            href="#about"
            onClick={(e) => handleSection(e, 'about')}
            className="shrink-0 whitespace-nowrap transition-colors hover:text-white"
          >
            About
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onOpenWorkspace}
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white transition-all hover:from-violet-500 hover:to-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            Get Started
          </button>
        </div>
      </div>
    </header>
  );
};
