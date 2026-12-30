import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Info, Trash2, UserPlus, Users } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { api } from '../services/api';
import type { ReviewRequestItem, ScanRecord, TrustedContact } from '../types';

export function TrustedCirclePage() {
  const { t, user, showToast, enterDemoMode } = useApp();

  const [contacts, setContacts] = useState<TrustedContact[]>([]);
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [reviews, setReviews] = useState<ReviewRequestItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [relationship, setRelationship] = useState('Family');

  const [selectedContactId, setSelectedContactId] = useState('');
  const [selectedScanId, setSelectedScanId] = useState('');
  const [consent, setConsent] = useState(false);
  const [note, setNote] = useState('');

  const loadAll = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [cRes, hRes, rRes] = await Promise.all([
        api.getContacts(),
        api.getHistory(),
        api.getReviews(),
      ]);
      setContacts(cRes.contacts);
      setScans(hRes.items);
      setReviews(rRes.reviews);
      if (cRes.contacts[0] && !selectedContactId) setSelectedContactId(cRes.contacts[0].id);
      if (hRes.items[0] && !selectedScanId) setSelectedScanId(hRes.items[0].id);
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    } finally {
      setLoading(false);
    }
  }, [user, selectedContactId, selectedScanId, showToast, t.common.error]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleAddContact = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await api.addContact({ contactName, contactEmail, relationship });
      setContactName('');
      setContactEmail('');
      showToast('Trusted contact added.', 'success');
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    }
  };

  const handleDeleteContact = async (id: string) => {
    try {
      await api.deleteContact(id);
      showToast('Contact removed.', 'info');
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    }
  };

  const handleCreateReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!consent) {
      showToast('Please grant explicit consent before sharing scan details.', 'error');
      return;
    }
    try {
      await api.createReview({
        contactId: selectedContactId,
        scanId: selectedScanId,
        consentGranted: consent,
        note,
      });
      setNote('');
      setConsent(false);
      showToast('Simulated in-app review notification created.', 'success');
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    }
  };

  const handleSimulateResponse = async (
    reviewId: string,
    response: 'looks_suspicious' | 'needs_verification' | 'unable_to_determine'
  ) => {
    const noteMap = {
      looks_suspicious: 'Simulated feedback: This message shows clear scam signals — do not pay.',
      needs_verification: 'Simulated feedback: Verify through an official app or landline first.',
      unable_to_determine: 'Simulated feedback: Not enough context yet — pause before transferring.',
    };
    try {
      await api.respondReview(reviewId, { response, responseNote: noteMap[response] });
      showToast('Simulated contact response recorded.', 'success');
      await loadAll();
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.common.error, 'error');
    }
  };

  const responseLabel = (r: string | null) => {
    if (r === 'looks_suspicious') return t.circle.looksSuspicious;
    if (r === 'needs_verification') return t.circle.needsVerification;
    if (r === 'unable_to_determine') return t.circle.unableDetermine;
    return '';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.circle.title}
        </h1>
        <p className="mt-1 text-sm text-[#B8C7CC]">{t.circle.subtitle}</p>
      </div>

      <div className="flex items-start gap-2.5 text-xs text-[#B8C7CC] bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] px-4 py-3">
        <Info className="w-4 h-4 text-[#00C897] shrink-0 mt-0.5" />
        <span>{t.circle.simulatedNotice}</span>
      </div>

      {!user ? (
        <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-8 text-center space-y-4">
          <Users className="w-10 h-10 text-[#B8C7CC] mx-auto" />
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
        <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Add Contact + List */}
            <div className="lg:col-span-5 bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-5">
              <h2 className="text-sm font-semibold text-white">{t.circle.addContactTitle}</h2>
              <form onSubmit={handleAddContact} className="space-y-3">
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder={t.circle.name}
                  className="w-full px-3.5 py-2 text-sm border border-[#30434A] rounded-lg"
                />
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder={t.circle.email}
                  className="w-full px-3.5 py-2 text-sm border border-[#30434A] rounded-lg"
                />
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#30434A] rounded-lg bg-[#17232B]"
                >
                  <option value="Parent">Parent</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Friend">Friend</option>
                  <option value="Colleague">Colleague</option>
                  <option value="Family">Family</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{t.circle.addBtn}</span>
                </button>
              </form>

              <hr className="border-[#30434A]/60" />

              {contacts.length > 0 ? (
                <ul className="divide-y divide-[#30434A]/60">
                  {contacts.map((c) => (
                    <li key={c.id} className="py-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white truncate">
                          {c.contact_name}
                        </p>
                        <p className="text-xs text-[#B8C7CC] truncate">
                          {c.relationship} · {c.contact_email}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteContact(c.id)}
                        aria-label={`Remove ${c.contact_name}`}
                        className="p-1.5 text-[#B8C7CC] hover:text-[#F87171] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-[#B8C7CC]">{t.circle.emptyContacts}</p>
              )}
            </div>

            {/* Create Review Request */}
            <div className="lg:col-span-7 bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-4">
              <h2 className="text-sm font-semibold text-white">{t.circle.requestTitle}</h2>
              <form onSubmit={handleCreateReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                    {t.circle.selectContact}
                  </label>
                  <select
                    required
                    value={selectedContactId}
                    onChange={(e) => setSelectedContactId(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-[#30434A] rounded-lg bg-[#17232B]"
                  >
                    <option value="">—</option>
                    {contacts.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.contact_name} ({c.relationship})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                    {t.circle.selectScan}
                  </label>
                  <select
                    required
                    value={selectedScanId}
                    onChange={(e) => setSelectedScanId(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm border border-[#30434A] rounded-lg bg-[#17232B]"
                  >
                    <option value="">—</option>
                    {scans.map((s) => (
                      <option key={s.id} value={s.id}>
                        [{s.risk_level} {s.risk_score}] {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#B8C7CC] mb-1.5">
                    {t.circle.noteLabel}
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full p-3 text-sm border border-[#30434A] rounded-lg"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#B8C7CC] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-[#00A878]"
                  />
                  <span>{t.circle.consentLabel}</span>
                </label>

                <button
                  type="submit"
                  disabled={!selectedContactId || !selectedScanId || !consent}
                  className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#00A878] text-[#101820] hover:bg-[#00C897] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {t.circle.sendRequestBtn}
                </button>
              </form>
            </div>
          </div>

          {/* Review Requests Feed */}
          <div className="bg-[#1C2B32] border border-[#30434A] rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.25)] p-6 space-y-4">
            <h2 className="text-sm font-semibold text-white">{t.circle.reviewsTitle}</h2>
            {loading ? (
              <p className="text-sm text-[#B8C7CC]">{t.common.loading}</p>
            ) : reviews.length === 0 ? (
              <p className="text-sm text-[#B8C7CC]">{t.circle.emptyReviews}</p>
            ) : (
              <div className="divide-y divide-[#30434A]">
                {reviews.map((rev) => (
                  <div key={rev.id} className="py-5 first:pt-0 last:pb-0 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-white">{rev.scan_title}</p>
                        <p className="text-xs text-[#B8C7CC]">
                          {rev.contact_name} ({rev.relationship}) · {rev.risk_level}{' '}
                          {rev.risk_score}/100 ·{' '}
                          {rev.status === 'responded' ? t.circle.responded : t.circle.pending}
                        </p>
                      </div>
                    </div>

                    {rev.note && (
                      <p className="text-xs text-[#B8C7CC]">“{rev.note}”</p>
                    )}

                    {rev.status === 'responded' ? (
                      <div className="rounded-lg bg-[#17232B] border border-[#30434A] p-3 text-xs text-[#B8C7CC]">
                        <strong className="text-white">
                          {responseLabel(rev.response)}
                        </strong>
                        {rev.response_note ? ` — ${rev.response_note}` : ''}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-xs text-[#B8C7CC]">{t.circle.simulateResponse}:</p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => void handleSimulateResponse(rev.id, 'looks_suspicious')}
                            className="px-3 py-1.5 text-xs font-semibold rounded-md border border-[#EF4444]/40 text-[#F87171] bg-[#EF4444]/12 hover:bg-[#EF4444]/22 cursor-pointer"
                          >
                            {t.circle.looksSuspicious}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleSimulateResponse(rev.id, 'needs_verification')}
                            className="px-3 py-1.5 text-xs font-semibold rounded-md border border-[#F59E0B]/40 text-[#A7F3D0] bg-[#F59E0B]/12 hover:bg-[#00A878]/20 cursor-pointer"
                          >
                            {t.circle.needsVerification}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleSimulateResponse(rev.id, 'unable_to_determine')}
                            className="px-3 py-1.5 text-xs font-semibold rounded-md border border-[#30434A] text-[#B8C7CC] bg-[#17232B] hover:bg-[#17232B] cursor-pointer"
                          >
                            {t.circle.unableDetermine}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
