import { useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Brain,
  Clock,
  GraduationCap,
  Image,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareWarning,
  ShieldCheck,
  UserCircle,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { LanguageSelector } from '../components/LanguageSelector';
import { SentinelLogo } from '../components/Logo';
import { api } from '../services/api';

export function AppLayout({ children }: { children: ReactNode }) {
  const { t, user, logout, toast, showToast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { to: '/analyzer', label: t.nav.analyzer, icon: MessageSquareWarning },
    { to: '/scanner', label: t.nav.scanner, icon: Image },
    { to: '/context', label: t.nav.context, icon: ShieldCheck },
    { to: '/emotions', label: t.nav.emotions, icon: Brain },
    { to: '/explainer', label: t.nav.explainer, icon: BookOpen },
    { to: '/circle', label: t.nav.circle, icon: Users },
    { to: '/learning', label: t.nav.learning, icon: GraduationCap },
    { to: '/history', label: t.nav.history, icon: Clock },
    { to: '/profile', label: t.nav.profile, icon: UserCircle },
  ];

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch {
      // Clear local session regardless of network outcome.
    }
    logout();
    showToast(t.auth.logoutSuccess, 'success');
    navigate('/');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#17232B] text-[#B8C7CC] border-r border-[#30434A]">
      <div className="px-5 py-5 border-b border-[#30434A]">
        <Link to="/" onClick={() => setMobileOpen(false)}>
          <SentinelLogo dark size={30} />
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-150 whitespace-nowrap ${
                active
                  ? 'bg-[#00A878] text-[#101820] font-semibold shadow-[0_0_20px_rgba(0,168,120,0.22)]'
                  : 'text-[#B8C7CC] hover:text-white hover:bg-[#1C2B32]'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#101820]' : 'text-[#00C897]'}`} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#30434A] space-y-3">
        {user ? (
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.full_name}</p>
              <p className="text-xs text-[#A7F3D0] truncate">
                {user.is_demo ? t.nav.demoMode : user.email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title={t.nav.signOut}
              aria-label={t.nav.signOut}
              className="p-2 rounded-lg text-[#B8C7CC] hover:text-white hover:bg-[#1C2B32] transition-colors shrink-0 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center w-full py-2 px-4 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors whitespace-nowrap"
          >
            {t.nav.signIn}
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#101820] text-white">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[82vw] h-full z-10 shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
              className="absolute top-4 right-4 z-20 p-1.5 rounded-lg text-[#B8C7CC] hover:text-white hover:bg-[#1C2B32] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-[#101820]/90 backdrop-blur-md border-b border-[#30434A] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 rounded-lg text-white hover:bg-[#1C2B32] cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link to="/" className="lg:hidden shrink-0">
              <SentinelLogo dark size={26} />
            </Link>
            <span className="hidden lg:block text-sm font-medium text-[#B8C7CC] truncate">
              {navItems.find((n) => n.to === location.pathname)?.label || t.brand}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <LanguageSelector compact />
            {user ? (
              <Link
                to="/profile"
                className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#A7F3D0] transition-colors whitespace-nowrap shrink-0"
              >
                <span className="w-8 h-8 rounded-full bg-[#1C2B32] text-[#A7F3D0] border border-[#00A878]/60 text-xs font-semibold flex items-center justify-center">
                  {user.full_name.slice(0, 1).toUpperCase()}
                </span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.signIn}
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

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
