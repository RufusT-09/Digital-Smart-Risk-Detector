import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { AuthShell } from '../components/AuthShell';
import { getSafeNextPath } from '../components/ProtectedRoute';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function RegisterPage() {
  const { t, lang, setSession, enterDemoMode, showToast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = getSafeNextPath(location.search);
  const redirectedFromProtected = new URLSearchParams(location.search).has('next');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError(t.auth.nameRequired);
      return;
    }
    if (!trimmedEmail) {
      setError(t.auth.emailRequired);
      return;
    }
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError(t.auth.emailInvalid);
      return;
    }
    if (password.length < 8) {
      setError(t.auth.passwordMinLength);
      return;
    }
    if (password !== confirmPassword) {
      setError(t.auth.passwordMismatch);
      return;
    }
    if (!termsAccepted) {
      setError(t.auth.termsRequired);
      return;
    }

    setLoading(true);
    try {
      const res = await api.register({
        fullName: trimmedName,
        email: trimmedEmail,
        password,
        termsAccepted: true,
        preferredLanguage: lang,
      });
      setSession(res.token, res.user);
      showToast(t.auth.registerSuccess, 'success');
      navigate(nextPath, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = async () => {
    setError('');
    setDemoLoading(true);
    try {
      await enterDemoMode();
      showToast(t.auth.demoSuccess, 'success');
      navigate(nextPath, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setDemoLoading(false);
    }
  };

  const loginLink = redirectedFromProtected
    ? `/login?next=${encodeURIComponent(nextPath)}`
    : '/login';

  return (
    <AuthShell>
      <div className="space-y-5">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#A7F3D0] mb-3 lg:hidden">
            <ShieldCheck className="w-4 h-4 text-[#00C897]" />
            <span>{t.brand}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t.auth.registerTitle}
          </h1>
          <p className="mt-1.5 text-sm text-[#B8C7CC]">{t.auth.registerSubtitle}</p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 text-sm text-[#FCA5A5] bg-[#EF4444]/15 border border-[#EF4444]/40 rounded-lg px-3.5 py-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleRegister} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="register-name"
              className="block text-xs font-semibold text-[#B8C7CC] mb-1.5"
            >
              {t.auth.fullName}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#7B8E95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.auth.fullNamePlaceholder}
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#17232B] border border-[#30434A] text-white placeholder-[#7B8E95] rounded-lg focus:outline-none focus:border-[#00C897] transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="block text-xs font-semibold text-[#B8C7CC] mb-1.5"
            >
              {t.auth.email}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#7B8E95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#17232B] border border-[#30434A] text-white placeholder-[#7B8E95] rounded-lg focus:outline-none focus:border-[#00C897] transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="block text-xs font-semibold text-[#B8C7CC] mb-1.5"
            >
              {t.auth.password}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#7B8E95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.auth.passwordPlaceholder}
                className="w-full pl-10 pr-11 py-2.5 text-sm bg-[#17232B] border border-[#30434A] text-white placeholder-[#7B8E95] rounded-lg focus:outline-none focus:border-[#00C897] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                title={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#B8C7CC] hover:text-white hover:bg-[#1C2B32] transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="register-confirm-password"
              className="block text-xs font-semibold text-[#B8C7CC] mb-1.5"
            >
              {t.auth.confirmPassword}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#7B8E95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="register-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={t.auth.confirmPasswordPlaceholder}
                className="w-full pl-10 pr-11 py-2.5 text-sm bg-[#17232B] border border-[#30434A] text-white placeholder-[#7B8E95] rounded-lg focus:outline-none focus:border-[#00C897] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={showConfirmPassword ? t.auth.hidePassword : t.auth.showPassword}
                title={showConfirmPassword ? t.auth.hidePassword : t.auth.showPassword}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#B8C7CC] hover:text-white hover:bg-[#1C2B32] transition-colors cursor-pointer"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#B8C7CC] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-0.5 accent-[#00A878]"
            />
            <span className="leading-relaxed">
              {t.auth.termsPrefix}{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowTermsModal(true);
                }}
                className="font-semibold text-[#A7F3D0] hover:text-[#00C897] hover:underline cursor-pointer"
              >
                {t.auth.termsLink}
              </button>{' '}
              {t.auth.termsAnd}{' '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowTermsModal(true);
                }}
                className="font-semibold text-[#A7F3D0] hover:text-[#00C897] hover:underline cursor-pointer"
              >
                {t.auth.privacyLink}
              </button>
            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors shadow-[0_0_24px_rgba(0,168,120,0.25)] cursor-pointer disabled:opacity-60"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{loading ? t.auth.creatingAccount : t.auth.registerBtn}</span>
          </button>
        </form>

        <div className="relative flex items-center gap-3">
          <div className="h-px flex-1 bg-[#30434A]" />
          <span className="text-xs text-[#8FA2A9] uppercase tracking-wider">
            {t.auth.orDivider}
          </span>
          <div className="h-px flex-1 bg-[#30434A]" />
        </div>

        <button
          type="button"
          onClick={handleDemo}
          disabled={demoLoading}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-white hover:border-[#00A878]/60 hover:bg-[#101820] transition-colors cursor-pointer disabled:opacity-60"
        >
          {demoLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{demoLoading ? t.common.loading : t.auth.demoBtn}</span>
        </button>

        <p className="pt-2 border-t border-[#30434A] text-center text-sm text-[#B8C7CC]">
          {t.auth.switchToLogin}{' '}
          <Link
            to={loginLink}
            className="font-semibold text-[#A7F3D0] hover:text-[#00C897] hover:underline"
          >
            {t.auth.switchToLoginLink}
          </Link>
        </p>
      </div>

      {/* Terms & Privacy Summary Modal */}
      {showTermsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-heading"
        >
          <div className="w-full max-w-md bg-[#1C2B32] border border-[#30434A] rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="terms-modal-heading"
                className="font-display text-lg font-bold text-white"
              >
                {t.auth.termsModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                aria-label={t.auth.closeBtn}
                className="p-1.5 rounded-lg text-[#B8C7CC] hover:text-white hover:bg-[#17232B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-[#B8C7CC] leading-relaxed">
              <p>{t.auth.termsSummary}</p>
              <p>{t.auth.privacySummary}</p>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] cursor-pointer"
              >
                {t.auth.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </AuthShell>
  );
}
