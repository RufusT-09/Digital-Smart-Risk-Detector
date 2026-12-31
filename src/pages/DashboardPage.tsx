import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GraduationCap,
  Image,
  Lightbulb,
  MessageSquareWarning,
  ShieldCheck,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BeforeYouPayChecklist } from '../components/BeforeYouPayChecklist';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { DashboardStats } from '../types';

export function DashboardPage() {
  const { t, lang, user, enterDemoMode, showToast } = useApp();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    api
      .getDashboardStats(lang)
      .then((data) => {
        if (active) setStats(data);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : t.common.error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [lang, user, t.common.error]);

  const handleLoadDemo = async () => {
    try {
      await enterDemoMode();
      showToast('Demo Mode enabled with fictional sample records.', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    }
  };

  const pieData = stats
    ? [
        { name: t.dashboard.highRisk, value: stats.totals.high, color: '#EF4444' },
        { name: t.dashboard.mediumRisk, value: stats.totals.medium, color: '#F59E0B' },
        { name: t.dashboard.lowRisk, value: stats.totals.low, color: '#16A34A' },
      ].filter((d) => d.value > 0)
    : [];

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="relative overflow-hidden rounded-2xl bg-[#17232B] border border-[#30434A] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_10px_30px_rgba(0,0,0,0.26)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#00A878]/12 blur-3xl"
        />
        <div className="relative">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {t.dashboard.title}
          </h1>
          <p className="mt-1 text-sm text-[#B8C7CC]">{t.dashboard.subtitle}</p>
        </div>

        {!user && (
          <div className="relative flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleLoadDemo}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.auth.demoBtn}
            </button>
            <Link
              to="/login"
              className="px-4 py-2 text-xs font-semibold rounded-lg border border-[#30434A] bg-[#1C2B32] text-white hover:bg-[#17232B] transition-colors whitespace-nowrap"
            >
              {t.nav.signIn}
            </Link>
          </div>
        )}
      </div>

      {stats?.isDemo && (
        <div className="px-4 py-2.5 text-xs font-medium text-[#A7F3D0] bg-[#00A878]/12 border border-[#00A878]/35 rounded-xl">
          {t.dashboard.demoNotice}
        </div>
      )}

      {error && (
        <div className="px-4 py-3 text-sm text-[#FCA5A5] bg-[#EF4444]/15 border border-[#EF4444]/40 rounded-xl">
          {error}
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: t.dashboard.totalAnalyzed, value: stats?.totals.total ?? 0, tone: 'text-white', accent: 'border-t-[#00C897]/60' },
          { label: t.dashboard.highRisk, value: stats?.totals.high ?? 0, tone: 'text-[#F87171]', accent: 'border-t-[#EF4444]/70' },
          { label: t.dashboard.mediumRisk, value: stats?.totals.medium ?? 0, tone: 'text-[#FBBF24]', accent: 'border-t-[#F59E0B]/70' },
          { label: t.dashboard.lowRisk, value: stats?.totals.low ?? 0, tone: 'text-[#4ADE80]', accent: 'border-t-[#16A34A]/70' },
        ].map((item) => (
          <div
            key={item.label}
            className={`bg-[#1C2B32] border border-[#30434A] border-t-2 ${item.accent} rounded-2xl p-5 shadow-[0_8px_24px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:-translate-y-0.5`}
          >
            <p className="text-xs font-medium text-[#B8C7CC]">{item.label}</p>
            {loading ? (
              <div className="h-9 w-16 bg-[#17232B] rounded mt-2 animate-pulse" />
            ) : (
              <p className={`mt-2 font-mono text-3xl font-semibold tabular-nums ${item.tone}`}>
                {item.value}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-[#1C2B32] border border-[#30434A] rounded-2xl p-5 shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
        <h2 className="text-sm font-semibold text-white mb-3.5">{t.dashboard.quickActions}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              to: '/analyzer',
              label: t.dashboard.actionMessage,
              icon: MessageSquareWarning,
              accent: 'bg-[#00A878] text-[#101820] hover:bg-[#00C897] shadow-[0_0_20px_rgba(0,168,120,0.22)]',
            },
            {
              to: '/scanner',
              label: t.dashboard.actionScreenshot,
              icon: Image,
              accent: 'bg-[#17232B] text-white border border-[#30434A] hover:border-[#00C897]',
            },
            {
              to: '/context',
              label: t.dashboard.actionContext,
              icon: ShieldCheck,
              accent: 'bg-[#17232B] text-white border border-[#30434A] hover:border-[#00C897]',
            },
            {
              to: '/learning',
              label: t.dashboard.actionLearn,
              icon: GraduationCap,
              accent: 'bg-[#17232B] text-white border border-[#30434A] hover:border-[#00C897]',
            },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.to}
                to={action.to}
                className={`flex items-center justify-between gap-2 px-4 py-3.5 text-sm font-semibold rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap ${action.accent}`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{action.label}</span>
                </span>
                <ArrowRight className="w-4 h-4 shrink-0 opacity-75" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.22)]">
          <h2 className="text-sm font-semibold text-white mb-4">
            {t.dashboard.riskDistribution}
          </h2>
          {pieData.length > 0 ? (
            <div className="h-56 flex flex-col sm:flex-row items-center gap-4">
              <div className="w-full sm:w-1/2 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={44}
                      outerRadius={72}
                      paddingAngle={2}
                      stroke="#1C2B32"
                    >
                      {pieData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#17232B',
                        borderColor: '#30434A',
                        borderRadius: '8px',
                        color: '#FFFFFF',
                        fontSize: '12px',
                      }}
                      itemStyle={{ color: '#FFFFFF' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5 text-sm w-full sm:w-1/2">
                {pieData.map((d) => (
                  <div key={d.name} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[#B8C7CC]">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: d.color }}
                      />
                      <span>{d.name}</span>
                    </span>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {d.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-56 flex items-center justify-center text-sm text-[#B8C7CC] text-center px-4">
              {t.dashboard.noScansYet}
            </div>
          )}
        </div>

        <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.22)]">
          <h2 className="text-sm font-semibold text-white mb-4">
            {t.dashboard.commonPatterns}
          </h2>
          {stats && stats.topPatterns.length > 0 ? (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={stats.topPatterns}
                  layout="vertical"
                  margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
                >
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12, fill: '#B8C7CC' }} stroke="#30434A" />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={145}
                    tick={{ fontSize: 11, fill: '#B8C7CC' }}
                    stroke="#30434A"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#17232B',
                      borderColor: '#30434A',
                      borderRadius: '8px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                    itemStyle={{ color: '#A7F3D0' }}
                  />
                  <Bar dataKey="count" fill="#00C897" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-56 flex items-center justify-center text-sm text-[#B8C7CC] text-center px-4">
              {t.dashboard.noScansYet}
            </div>
          )}
        </div>
      </div>

      {/* Daily Tip + Recent Scans */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-[#17232B] text-white rounded-xl p-6 flex flex-col justify-between border border-[#00A878]/40 shadow-[0_0_32px_rgba(0,168,120,0.08)]">
          <div>
            <div className="flex items-center gap-2 text-[#A7F3D0] text-xs font-semibold mb-3">
              <Lightbulb className="w-4 h-4 text-[#00C897]" />
              <span>{t.dashboard.dailyTip}</span>
            </div>
            <p className="text-sm leading-relaxed text-[#B8C7CC]">
              {stats?.dailyTip || t.common.loading}
            </p>
          </div>
          <Link
            to="/explainer"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00C897] hover:text-[#A7F3D0] transition-colors"
          >
            <span>{t.nav.explainer}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="lg:col-span-8 bg-[#1C2B32] border border-[#30434A] rounded-xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-sm font-semibold text-white">{t.dashboard.recentScans}</h2>
            <Link
              to="/history"
              className="text-xs font-semibold text-[#A7F3D0] hover:underline whitespace-nowrap"
            >
              {t.dashboard.viewAll}
            </Link>
          </div>

          {stats && stats.recentScans.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-[#B8C7CC] border-b border-[#30434A]">
                    <th className="pb-2.5 pr-4 font-medium">{t.history.summaryCol}</th>
                    <th className="pb-2.5 px-3 font-medium">{t.history.levelCol}</th>
                    <th className="pb-2.5 pl-3 font-medium text-right">{t.history.scoreCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#30434A]/60">
                  {stats.recentScans.map((scan) => (
                    <tr key={scan.id} className="hover:bg-[#17232B]/70">
                      <td className="py-3 pr-4">
                        <p className="font-medium text-white truncate max-w-xs">{scan.title}</p>
                        <p className="text-xs text-[#B8C7CC]">
                          {scan.scan_type.replace('_', ' ')} ·{' '}
                          {new Date(scan.created_at).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap text-xs font-semibold">
                        <span
                          className={
                            scan.risk_level === 'HIGH'
                              ? 'text-[#F87171]'
                              : scan.risk_level === 'MEDIUM'
                                ? 'text-[#FBBF24]'
                                : 'text-[#4ADE80]'
                          }
                        >
                          {scan.risk_level}
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-right font-mono font-semibold text-white tabular-nums">
                        {scan.risk_score}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-[#B8C7CC] py-8 text-center">{t.dashboard.noScansYet}</p>
          )}
        </div>
      </div>

      {/* Before You Pay – Safety Checklist */}
      <BeforeYouPayChecklist />
    </div>
  );
}
