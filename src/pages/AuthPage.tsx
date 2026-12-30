import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { LanguageSelector } from '../components/LanguageSelector';
import { SentinelLogo } from '../components/Logo';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';

export function AuthPage() {
  const { t, lang, setSession, enterDemoMode, showToast } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      if (password !== confirmPassword) {
        setError(t.auth.passwordMismatch);
        return;
      }
      if (password.length < 8) {
        setError('Password must be at least 8 characters.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const res =
        mode === 'login'
          ? await api.login({ email, password })
          : await api.register({ fullName, email, password, preferredLanguage: lang });
      setSession(res.token, res.user);
      showToast(
        mode === 'login' ? 'Signed in successfully.' : 'Account created successfully.',
        'success'
      );
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemo = async () => {
    setError('');
    setSubmitting(true);
    try {
      await enterDemoMode();
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#101820] flex flex-col">
      <header className="h-16 bg-[#101820] border-b border-[#30434A] px-4 sm:px-8 flex items-center justify-between">
        <Link to="/">
          <SentinelLogo dark size={28} />
        </Link>
        <LanguageSelector compact />
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md bg-[#1C2B32] border border-[#30434A] rounded-xl p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold text-white">
              {mode === 'login' ? t.auth.loginTitle : t.auth.registerTitle}
            </h1>
            <p className="mt-1.5 text-sm text-[#B8C7CC]">
              {mode === 'login' ? t.auth.loginSubtitle : t.auth.registerSubtitle}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 px-3.5 py-2.5 text-sm text-[#FCA5A5] bg-[#EF4444]/15 border border-[#EF4444]/40 rounded-lg"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                  {t.auth.fullName}
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#17232B] border border-[#30434A] rounded-lg text-white placeholder-[#7B8E95] focus:outline-none focus:border-[#00C897]"
                  placeholder="Priya Nair"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                {t.auth.email}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#17232B] border border-[#30434A] rounded-lg text-white placeholder-[#7B8E95] focus:outline-none focus:border-[#00C897]"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                {t.auth.password}
              </label>
              <input
                type="password"
                required
                minLength={mode === 'register' ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#17232B] border border-[#30434A] rounded-lg text-white placeholder-[#7B8E95] focus:outline-none focus:border-[#00C897]"
                placeholder="••••••••"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                  {t.auth.confirmPassword}
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#17232B] border border-[#30434A] rounded-lg text-white placeholder-[#7B8E95] focus:outline-none focus:border-[#00C897]"
                  placeholder="••••••••"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? t.common.loading
                : mode === 'login'
                  ? t.auth.loginBtn
                  : t.auth.registerBtn}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="flex-1 h-px bg-[#30434A]" />
            <span className="text-xs text-[#B8C7CC]">or</span>
            <div className="flex-1 h-px bg-[#30434A]" />
          </div>

          <button
            type="button"
            onClick={handleDemo}
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg bg-[#17232B] border border-[#30434A] text-white hover:border-[#00A878] hover:bg-[#101820] transition-colors cursor-pointer disabled:opacity-60"
          >
            <ShieldCheck className="w-4 h-4 text-[#00C897]" />
            <span>{t.auth.demoBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="mt-2.5 text-xs text-[#B8C7CC] text-center leading-relaxed">
            {t.auth.demoNote}
          </p>

          <div className="mt-6 pt-5 border-t border-[#30434A] text-center">
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
              }}
              className="text-sm font-semibold text-[#A7F3D0] hover:text-white underline underline-offset-4 decoration-[#00A878] cursor-pointer"
            >
              {mode === 'login' ? t.auth.switchToRegister : t.auth.switchToLogin}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
