import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { LanguageSelector } from './LanguageSelector';
import { SentinelLogo } from './Logo';

const SHIELD_IMG = '/src/assets/images/hero_emerald_shield_1798603623207.jpg';

interface AuthShellProps {
  children: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  const { t, toast } = useApp();
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-screen bg-[#101820] text-white flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-[#101820]/95 backdrop-blur border-b border-[#30434A] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0">
          <SentinelLogo dark size={30} />
        </Link>

        <div className="flex items-center gap-3 shrink-0">
          <LanguageSelector compact />
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#B8C7CC] hover:text-white transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.auth.backHome}</span>
          </Link>
        </div>
      </header>

      {/* Main Split Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Desktop Cybersecurity Visual Column */}
          <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-[#17232B] border border-[#30434A] rounded-2xl p-7 relative overflow-hidden shadow-[0_16px_44px_rgba(0,0,0,0.35)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#00A878]/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-[#00C897]/12 blur-3xl"
            />

            <div className="relative space-y-5">
              <div className="relative rounded-xl overflow-hidden border border-[#00A878]/35 bg-[#101820] aspect-[4/3] shadow-[0_0_32px_rgba(0,168,120,0.16)]">
                {!imgError ? (
                  <img
                    src={SHIELD_IMG}
                    alt="UPI Sentinel emerald cybersecurity shield"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <ShieldCheck className="w-16 h-16 text-[#00C897] mb-3" />
                    <p className="font-display font-semibold text-white">{t.brand}</p>
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-white tracking-tight">
                  {t.auth.shieldCaptionTitle}
                </h2>
                <p className="mt-2 text-sm text-[#B8C7CC] leading-relaxed">
                  {t.auth.shieldCaptionDesc}
                </p>
              </div>
            </div>

            <ul className="relative mt-6 pt-5 border-t border-[#30434A] space-y-3">
              {t.auth.securityPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs text-[#B8C7CC] leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#00C897] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Form Card Column */}
          <section className="lg:col-span-7 flex items-center justify-center">
            <div className="w-full max-w-lg bg-[#1C2B32] border border-[#30434A] rounded-2xl p-6 sm:p-8 shadow-[0_16px_48px_rgba(0,0,0,0.4)]">
              {children}
            </div>
          </section>
        </div>
      </main>

      {/* Inline Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg text-sm font-medium shadow-xl border ${
            toast.tone === 'error'
              ? 'bg-[#EF4444] text-white border-[#DC2626]'
              : toast.tone === 'success'
                ? 'bg-[#1C2B32] text-[#A7F3D0] border-[#00A878]'
                : 'bg-[#17232B] text-white border-[#30434A]'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}
