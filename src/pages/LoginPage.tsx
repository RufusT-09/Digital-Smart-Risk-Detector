import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { AuthShell } from '../components/AuthShell';
import { getSafeNextPath } from '../components/ProtectedRoute';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const { t, setSession, enterDemoMode, showToast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = getSafeNextPath(location.search);
  const redirectedFromProtected = new URLSearchParams(location.search).has('next');

  const [view, setView] = useState<'login' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotResponse, setForgotResponse] = useState<string | null>(null);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError(t.auth.emailRequired);
      return;
    }
    if (!EMAIL_RE.test(trimmedEmail)) {
      setError(t.auth.emailInvalid);
      return;
    }
    if (!password) {
      setError(t.auth.passwordRequired);
      return;
    }

    setLoading(true);
    try {
      const res = await api.login({
        email: trimmedEmail,
        password,
        rememberMe,
      });
      setSession(res.token, res.user);
      showToast(t.auth.loginSuccess, 'success');
      navigate(nextPath, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setForgotResponse(null);

    const trimmed = forgotEmail.trim();
    if (!trimmed) {
      setError(t.auth.emailRequired);
      return;
    }
    if (!EMAIL_RE.test(trimmed)) {
      setError(t.auth.emailInvalid);
      return;
    }

    setForgotLoading(true);
    try {
      const res = await api.forgotPassword(trimmed);
      setForgotResponse(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setForgotLoading(false);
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

  const registerLink = redirectedFromProtected
    ? `/register?next=${encodeURIComponent(nextPath)}`
    : '/register';

  return (
    <AuthShell>
      {view === 'login' ? (
        <div className="space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#A7F3D0] mb-3 lg:hidden">
              <ShieldCheck className="w-4 h-4 text-[#00C897]" />
              <span>{t.brand}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t.auth.loginTitle}
            </h1>
            <p className="mt-1.5 text-sm text-[#B8C7CC]">{t.auth.loginSubtitle}</p>
          </div>

          {redirectedFromProtected && (
            <div className="flex items-start gap-2.5 text-xs text-[#A7F3D0] bg-[#00A878]/12 border border-[#00A878]/35 rounded-lg px-3.5 py-2.5">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#00C897]" />
              <span>{t.auth.protectedNotice}</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 text-sm text-[#FCA5A5] bg-[#EF4444]/15 border border-[#EF4444]/40 rounded-lg px-3.5 py-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold text-[#B8C7CC] mb-1.5"
              >
                {t.auth.email}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#7B8E95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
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
                htmlFor="login-password"
                className="block text-xs font-semibold text-[#B8C7CC] mb-1.5"
              >
                {t.auth.password}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#7B8E95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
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

            <div className="flex items-start justify-between gap-4 pt-0.5">
              <label className="flex items-start gap-2 text-xs text-[#B8C7CC] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="mt-0.5 accent-[#00A878] rounded"
                />
                <span>
                  <span className="font-medium text-white">{t.auth.rememberMe}</span>
                  <span className="block text-[11px] text-[#8FA2A9] mt-0.5">
                    {t.auth.rememberMeHint}
                  </span>
                </span>
              </label>

              <button
                type="button"
                onClick={() => {
                  setError('');
                  setForgotEmail(email);
                  setForgotResponse(null);
                  setView('forgot');
                }}
                className="text-xs font-semibold text-[#A7F3D0] hover:text-[#00C897] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.auth.forgotPassword}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors shadow-[0_0_24px_rgba(0,168,120,0.25)] cursor-pointer disabled:opacity-60"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{loading ? t.auth.loggingIn : t.auth.loginBtn}</span>
            </button>
          </form>

          <div className="relative flex items-center gap-3">
            <div className="h-px flex-1 bg-[#30434A]" />
            <span className="text-xs text-[#8FA2A9] uppercase tracking-wider">
              {t.auth.orDivider}
            </span>
            <div className="h-px flex-1 bg-[#30434A]" />
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleDemo}
              disabled={demoLoading}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg border border-[#30434A] bg-[#17232B] text-white hover:border-[#00A878]/60 hover:bg-[#101820] transition-colors cursor-pointer disabled:opacity-60"
            >
              {demoLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{demoLoading ? t.common.loading : t.auth.demoBtn}</span>
            </button>
            <p className="text-[11px] text-[#8FA2A9] text-center leading-relaxed">
              {t.auth.demoNote}
            </p>
          </div>

          <p className="pt-2 border-t border-[#30434A] text-center text-sm text-[#B8C7CC]">
            {t.auth.switchToRegister}{' '}
            <Link
              to={registerLink}
              className="font-semibold text-[#A7F3D0] hover:text-[#00C897] hover:underline"
            >
              {t.auth.switchToRegisterLink}
            </Link>
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <button
              type="button"
              onClick={() => {
                setError('');
                setForgotResponse(null);
                setView('login');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A7F3D0] hover:text-white mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.auth.backToLogin}</span>
            </button>
            <h1 className="font-display text-2xl font-bold text-white tracking-tight">
              {t.auth.forgotTitle}
            </h1>
            <p className="mt-1.5 text-sm text-[#B8C7CC]">{t.auth.forgotSubtitle}</p>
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

          {forgotResponse && (
            <div
              role="status"
              className="space-y-1.5 bg-[#17232B] border border-[#00A878]/45 rounded-lg p-4 text-sm text-[#B8C7CC]"
            >
              <p className="text-xs font-semibold text-[#A7F3D0]">{t.auth.forgotHonestBadge}</p>
              <p className="leading-relaxed">{forgotResponse}</p>
            </div>
          )}

          <form onSubmit={handleForgotSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="forgot-email"
                className="block text-xs font-semibold text-[#B8C7CC] mb-1.5"
              >
                {t.auth.email}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#7B8E95] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder={t.auth.emailPlaceholder}
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#17232B] border border-[#30434A] text-white placeholder-[#7B8E95] rounded-lg focus:outline-none focus:border-[#00C897] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={forgotLoading}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors cursor-pointer disabled:opacity-60"
            >
              {forgotLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{forgotLoading ? t.common.loading : t.auth.sendResetBtn}</span>
            </button>
          </form>

          <p className="pt-2 border-t border-[#30434A] text-center text-sm text-[#B8C7CC]">
            <Link
              to={registerLink}
              className="font-semibold text-[#A7F3D0] hover:text-[#00C897] hover:underline"
            >
              {t.auth.switchToRegisterLink}
            </Link>
          </p>
        </div>
      )}
    </AuthShell>
  );
}
