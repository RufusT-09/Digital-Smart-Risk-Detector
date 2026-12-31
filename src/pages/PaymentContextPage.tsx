import { useState, type FormEvent } from 'react';
import { Loader2, ShieldCheck } from 'lucide-react';
import { AnalysisResultCard } from '../components/AnalysisResultCard';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { AnalysisResult, PaymentContextPayload } from '../types';

interface ContextPreset {
  id: string;
  label: string;
  caption: string;
  amount: string;
  recipientType: PaymentContextPayload['recipientType'];
  purpose: PaymentContextPayload['purpose'];
  source: PaymentContextPayload['source'];
  isKnown: boolean;
  isUrgent: boolean;
  isPressured: boolean;
  involvesSensitiveHook: boolean;
  asksForPinOrQrToReceive: boolean;
  asksToInstallApp: boolean;
  notes: string;
}

const CONTEXT_PRESETS: ContextPreset[] = [
  {
    id: 'qr-refund',
    label: 'QR Refund Claim',
    caption: 'Rs. 4,200 · WhatsApp stranger',
    amount: '4200',
    recipientType: 'individual',
    purpose: 'refund_claim',
    source: 'whatsapp',
    isKnown: false,
    isUrgent: true,
    isPressured: true,
    involvesSensitiveHook: true,
    asksForPinOrQrToReceive: true,
    asksToInstallApp: false,
    notes: 'Caller says scan this QR code and enter UPI PIN to receive an advance refund.',
  },
  {
    id: 'digital-arrest',
    label: 'Fake Police Deposit',
    caption: 'Rs. 15,000 · Phone call pressure',
    amount: '15000',
    recipientType: 'government',
    purpose: 'verification_fee',
    source: 'phone_call',
    isKnown: false,
    isUrgent: true,
    isPressured: true,
    involvesSensitiveHook: true,
    asksForPinOrQrToReceive: false,
    asksToInstallApp: true,
    notes: 'Threatens arrest warrant unless a refundable verification deposit is transferred immediately.',
  },
  {
    id: 'known-merchant',
    label: 'Known Grocery Store',
    caption: 'Rs. 540 · In-person shop',
    amount: '540',
    recipientType: 'merchant',
    purpose: 'purchase',
    source: 'in_person',
    isKnown: true,
    isUrgent: false,
    isPressured: false,
    involvesSensitiveHook: false,
    asksForPinOrQrToReceive: false,
    asksToInstallApp: false,
    notes: 'Paying regular neighborhood shop counter after checking the bill.',
  },
];

export function PaymentContextPage() {
  const { t, lang, user, showToast } = useApp();

  const [amount, setAmount] = useState('2500');
  const [recipientType, setRecipientType] =
    useState<PaymentContextPayload['recipientType']>('individual');
  const [purpose, setPurpose] =
    useState<PaymentContextPayload['purpose']>('verification_fee');
  const [source, setSource] =
    useState<PaymentContextPayload['source']>('whatsapp');
  const [isKnown, setIsKnown] = useState(false);
  const [isUrgent, setIsUrgent] = useState(true);
  const [isPressured, setIsPressured] = useState(false);
  const [involvesSensitiveHook, setInvolvesSensitiveHook] = useState(true);
  const [asksForPinOrQrToReceive, setAsksForPinOrQrToReceive] = useState(false);
  const [asksToInstallApp, setAsksToInstallApp] = useState(false);
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAssess = async (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Please enter a valid payment amount greater than 0.');
      return;
    }
    setError('');
    setSaved(false);
    setLoading(true);
    try {
      const res = await api.analyzePaymentContext({
        amount: numericAmount,
        recipientType,
        purpose,
        source,
        isKnown,
        isUrgent,
        isPressured,
        involvesSensitiveHook,
        asksForPinOrQrToReceive,
        asksToInstallApp,
        notes,
        explanationLanguage: lang,
        saveToHistory: false,
      });
      setResult(res.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!result || !user) return;
    setSaving(true);
    try {
      await api.saveHistoryItem({
        scanType: 'payment_context',
        title: `INR ${Number(amount).toLocaleString('en-IN')} · ${purpose.replace(/_/g, ' ')}`,
        inputText: `Amount: INR ${amount}, Recipient: ${recipientType}, Known: ${isKnown}, Purpose: ${purpose}, Source: ${source}, Urgent: ${isUrgent}, Pressured: ${isPressured}. ${notes}`,
        result,
        contextJson: JSON.stringify({
          amount: Number(amount),
          recipientType,
          purpose,
          source,
          isKnown,
          isUrgent,
          isPressured,
          involvesSensitiveHook,
        }),
      });
      setSaved(true);
      showToast(t.analyzer.savedMsg, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleRow = (
    label: string,
    value: boolean,
    onChange: (next: boolean) => void
  ) => (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-[#30434A]/60 last:border-b-0">
      <span className="text-sm text-[#B8C7CC]">{label}</span>
      <div className="inline-flex items-center gap-1 p-0.5 bg-[#17232B] rounded-lg shrink-0">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            value ? 'bg-[#00A878] text-[#101820]' : 'text-[#B8C7CC] hover:text-white'
          }`}
        >
          {t.context.yes}
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
            !value ? 'bg-[#00A878] text-[#101820]' : 'text-[#B8C7CC] hover:text-white'
          }`}
        >
          {t.context.no}
        </button>
      </div>
    </div>
  );

  const applyPreset = (p: ContextPreset) => {
    setAmount(p.amount);
    setRecipientType(p.recipientType);
    setPurpose(p.purpose);
    setSource(p.source);
    setIsKnown(p.isKnown);
    setIsUrgent(p.isUrgent);
    setIsPressured(p.isPressured);
    setInvolvesSensitiveHook(p.involvesSensitiveHook);
    setAsksForPinOrQrToReceive(p.asksForPinOrQrToReceive);
    setAsksToInstallApp(p.asksToInstallApp);
    setNotes(p.notes);
    setResult(null);
    setSaved(false);
    setError('');
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.context.title}
        </h1>
        <p className="mt-1 text-sm text-[#B8C7CC]">{t.context.subtitle}</p>
      </div>

      {/* One-Click Demo Scenario Presets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {CONTEXT_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset)}
            className="text-left rounded-xl bg-[#1C2B32] border border-[#30434A] hover:border-[#00C897] hover:bg-[#17232B] px-4 py-3 transition-all duration-150 cursor-pointer"
          >
            <p className="text-xs font-semibold text-white">{preset.label}</p>
            <p className="text-[11px] text-[#A7F3D0] mt-0.5">{preset.caption}</p>
          </button>
        ))}
      </div>

      <form
        onSubmit={handleAssess}
        className="bg-[#1C2B32] border border-[#30434A] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.28)] p-6 space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
              {t.context.amount}
            </label>
            <input
              type="number"
              min="1"
              step="any"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#1C2B32] border border-[#30434A] rounded-lg focus:outline-none focus:border-[#00C897]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
              {t.context.recipientType}
            </label>
            <select
              value={recipientType}
              onChange={(e) =>
                setRecipientType(e.target.value as PaymentContextPayload['recipientType'])
              }
              className="w-full px-3 py-2.5 text-sm bg-[#1C2B32] border border-[#30434A] rounded-lg"
            >
              <option value="individual">Individual / Stranger</option>
              <option value="merchant">Shop / Merchant</option>
              <option value="customer_care">Customer Care</option>
              <option value="employer">Employer / HR</option>
              <option value="government">Government / Utility</option>
              <option value="family">Family / Friend</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
              {t.context.purpose}
            </label>
            <select
              value={purpose}
              onChange={(e) =>
                setPurpose(e.target.value as PaymentContextPayload['purpose'])
              }
              className="w-full px-3 py-2.5 text-sm bg-[#1C2B32] border border-[#30434A] rounded-lg"
            >
              <option value="purchase">Purchase / Goods</option>
              <option value="bill_payment">Bill Payment</option>
              <option value="refund_claim">Refund Claim</option>
              <option value="kyc_update">KYC Update</option>
              <option value="verification_fee">Verification Fee</option>
              <option value="prize_claim">Prize / Lottery Claim</option>
              <option value="family_transfer">Family Transfer</option>
              <option value="investment">Investment / Deposit</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
              {t.context.source}
            </label>
            <select
              value={source}
              onChange={(e) =>
                setSource(e.target.value as PaymentContextPayload['source'])
              }
              className="w-full px-3 py-2.5 text-sm bg-[#1C2B32] border border-[#30434A] rounded-lg"
            >
              <option value="whatsapp">WhatsApp</option>
              <option value="sms">SMS</option>
              <option value="phone_call">Phone Call</option>
              <option value="social_media">Social Media</option>
              <option value="email">Email</option>
              <option value="official_app">Official App</option>
              <option value="in_person">In Person</option>
            </select>
          </div>
        </div>

        <div className="bg-[#17232B] border border-[#30434A] rounded-xl px-5 py-2">
          {toggleRow(t.context.isKnown, isKnown, setIsKnown)}
          {toggleRow(t.context.isUrgent, isUrgent, setIsUrgent)}
          {toggleRow(t.context.isPressured, isPressured, setIsPressured)}
          {toggleRow(t.context.involvesHook, involvesSensitiveHook, setInvolvesSensitiveHook)}
          {toggleRow(t.context.asksPinQr, asksForPinOrQrToReceive, setAsksForPinOrQrToReceive)}
          {toggleRow(t.context.asksRemoteApp, asksToInstallApp, setAsksToInstallApp)}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
            {t.context.notes}
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t.context.notesPlaceholder}
            className="w-full p-3.5 text-sm bg-[#1C2B32] border border-[#30434A] rounded-lg focus:outline-none focus:border-[#00C897]"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-[#F87171]">
            {error}
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
            <span>{loading ? t.analyzer.analyzing : t.context.assessBtn}</span>
          </button>
          <p className="text-xs text-[#B8C7CC]">{t.context.verifyDisclaimer}</p>
        </div>
      </form>

      {result && (
        <AnalysisResultCard
          result={result}
          onSave={handleSave}
          saving={saving}
          saved={saved}
          canSave={Boolean(user)}
          saveHint={t.analyzer.signInToSave}
        />
      )}
    </div>
  );
}
