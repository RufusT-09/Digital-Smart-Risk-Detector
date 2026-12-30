import { Globe } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import type { LangCode } from '../types';

const LANG_OPTIONS: Array<{ code: LangCode; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'hi', label: 'हिन्दी' },
];

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useApp();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center gap-0.5 rounded-lg bg-[#17232B] p-0.5 border border-[#30434A] shrink-0"
    >
      {!compact && (
        <span className="pl-2 pr-1 text-[#B8C7CC] hidden sm:inline-flex" aria-hidden="true">
          <Globe className="w-3.5 h-3.5" />
        </span>
      )}
      {LANG_OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-[#00A878] text-[#101820]'
                : 'text-[#B8C7CC] hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
