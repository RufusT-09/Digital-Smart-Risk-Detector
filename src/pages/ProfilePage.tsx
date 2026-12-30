import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, LogOut, Save, ShieldCheck } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { LangCode } from '../types';

const AVATAR_IMG = '/src/assets/images/avatar_guardian_profile_1798602109728.jpg';

export function ProfilePage() {
  const { t, user, lang, setLang, updateUser, logout, showToast, enterDemoMode } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [preferredLanguage, setPreferredLanguage] = useState<LangCode>(
    user?.preferred_language || lang
  );
  const [autoSave, setAutoSave] = useState(user?.privacy_auto_save ?? true);
  const [consentDefault, setConsentDefault] = useState(
    user?.share_consent_default ?? true
  );
  const [saving, setSaving] = useState(false);
  const [avatarErr, setAvatarErr] = useState(false);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      const res = await api.updateProfile({
        fullName,
        preferredLanguage,
        privacyAutoSave: autoSave,
        shareConsentDefault: consentDefault,
      });
      updateUser(res.user);
      setLang(preferredLanguage);
      showToast(t.profile.saved, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.profile.title}
        </h1>
        <p className="mt-1 text-sm text-[#B8C7CC]">{t.profile.subtitle}</p>
      </div>

      {!user ? (
        <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-8 text-center space-y-4">
          <p className="text-sm text-[#B8C7CC]">{t.common.signInPrompt}</p>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => void enterDemoMode()}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] cursor-pointer"
            >
              {t.auth.demoBtn}
            </button>
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold rounded-lg border border-[#30434A] text-white hover:bg-[#17232B]"
            >
              {t.nav.signIn}
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-5">
            <div className="flex items-center gap-4 pb-4 border-b border-[#30434A]/60">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-[#30434A] bg-[#17232B] shrink-0">
                {!avatarErr ? (
                  <img
                    src={AVATAR_IMG}
                    alt="User profile avatar"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#00A878] text-[#101820] font-semibold">
                    {user.full_name.slice(0, 1).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-lg font-semibold text-white truncate">
                  {user.full_name}
                </h2>
                <p className="text-xs text-[#B8C7CC] truncate">
                  {user.email} · {user.is_demo ? t.nav.demoMode : 'Registered account'}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                  {t.profile.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#30434A] rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                  {t.profile.email}
                </label>
                <input
                  type="email"
                  disabled
                  value={user.email}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#17232B] text-[#B8C7CC] border border-[#30434A] rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                  {t.profile.preferredLanguage}
                </label>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as LangCode)}
                  className="w-full px-3 py-2.5 text-sm bg-[#1C2B32] border border-[#30434A] rounded-lg"
                >
                  <option value="en">English (EN)</option>
                  <option value="ta">தமிழ் (Tamil)</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                </select>
              </div>
            </div>

            <hr className="border-[#30434A]/60" />

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-white">{t.profile.privacyTitle}</h3>
              <label className="flex items-start gap-2.5 text-sm text-[#B8C7CC] cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSave}
                  onChange={(e) => setAutoSave(e.target.checked)}
                  className="mt-1 accent-[#00A878]"
                />
                <span>{t.profile.autoSaveLabel}</span>
              </label>

              <label className="flex items-start gap-2.5 text-sm text-[#B8C7CC] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentDefault}
                  onChange={(e) => setConsentDefault(e.target.checked)}
                  className="mt-1 accent-[#00A878]"
                />
                <span>{t.profile.consentDefaultLabel}</span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? t.common.loading : t.profile.saveBtn}</span>
              </button>

              <button
                type="button"
                onClick={async () => {
                  try {
                    await api.logout();
                  } catch {
                    // Clear local session regardless of network outcome.
                  }
                  logout();
                  showToast(t.auth.logoutSuccess, 'success');
                  navigate('/');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border border-[#30434A] text-[#B8C7CC] hover:bg-[#17232B] cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{t.profile.signOutBtn}</span>
              </button>
            </div>
          </div>

          {/* Privacy & Security Disclosure Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-2">
              <div className="flex items-center gap-2 text-white">
                <Lock className="w-4 h-4 text-[#00C897]" />
                <h3 className="text-sm font-semibold">{t.profile.neverCollectedTitle}</h3>
              </div>
              <p className="text-sm text-[#B8C7CC] leading-relaxed">
                {t.profile.neverCollectedDesc}
              </p>
            </div>

            <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-2">
              <div className="flex items-center gap-2 text-white">
                <ShieldCheck className="w-4 h-4 text-[#00C897]" />
                <h3 className="text-sm font-semibold">{t.profile.retentionTitle}</h3>
              </div>
              <p className="text-sm text-[#B8C7CC] leading-relaxed">
                {t.profile.retentionDesc}
              </p>
              <Link
                to="/history"
                className="inline-block pt-2 text-xs font-semibold text-[#A7F3D0] hover:underline"
              >
                {t.nav.history}
              </Link>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
