import { useState } from 'react';
import { Send, Save, FileEdit, Trash2, CheckCircle2 } from 'lucide-react';
import type { Contribution, ContributionType } from '../types/reslay';

interface ContributeSectionProps {
  contributions: Contribution[];
  onSaveContribution: (payload: any, asDraft: boolean) => Promise<void>;
  onRequestEditOrRemoval: (id: string, note: string) => Promise<void>;
}

const CONTRIBUTION_TYPES: ContributionType[] = [
  'Personal Story',
  'Blog',
  'Photograph',
  'Video',
  'Motivational Slogan',
  'Positive Phrase',
  'Inspirational Quote',
  'Career Comeback Experience',
  'Personal Achievement',
  'Wellness Experience',
  'Life Lesson',
];

const STATUS_LABEL_STYLE: Record<string, string> = {
  Draft: 'text-stone-600',
  Submitted: 'text-[#5B21B6]',
  'Under Review': 'text-[#D97706]',
  Approved: 'text-[#0D9488]',
  Published: 'text-[#059669]',
  'Changes Requested': 'text-[#EA580C]',
  Declined: 'text-rose-700',
};

export function ContributeSection({
  contributions,
  onSaveContribution,
  onRequestEditOrRemoval,
}: ContributeSectionProps) {
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [form, setForm] = useState({
    displayName: '',
    email: '',
    country: '',
    type: 'Personal Story' as ContributionType,
    title: '',
    content: '',
    mediaUrl: '',
    socialProfile: '',
    consentToPublish: false,
    ownershipConfirmed: false,
  });
  const [requestTargetId, setRequestTargetId] = useState<string | null>(null);
  const [requestNote, setRequestNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleAction = async (asDraft: boolean) => {
    if (!form.displayName.trim() || !form.email.trim() || !form.title.trim() || !form.content.trim()) {
      return;
    }
    if (!asDraft && (!form.consentToPublish || !form.ownershipConfirmed)) {
      return;
    }
    setSubmitting(true);
    try {
      await onSaveContribution({ ...form, id: editingId }, asDraft);
      setEditingId(undefined);
      setForm({
        displayName: '',
        email: '',
        country: '',
        type: 'Personal Story',
        title: '',
        content: '',
        mediaUrl: '',
        socialProfile: '',
        consentToPublish: false,
        ownershipConfirmed: false,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const loadDraft = (item: Contribution) => {
    setEditingId(item.id);
    setForm({
      displayName: item.displayName,
      email: item.email,
      country: item.country,
      type: item.type,
      title: item.title,
      content: item.content,
      mediaUrl: item.mediaUrl,
      socialProfile: item.socialProfile,
      consentToPublish: item.consentToPublish,
      ownershipConfirmed: item.ownershipConfirmed,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="pb-6 border-b border-stone-200">
        <p className="text-xs font-medium tracking-widest uppercase text-[#C2185B]">
          Community Contribution Portal
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2 max-w-3xl">
          Somewhere in the World, Another Woman Needs to Hear Your Story.
        </h2>
        <p className="mt-2 text-sm text-stone-600 max-w-2xl">
          Every contribution is thoughtfully reviewed by Mamata Pinapaty’s editorial team prior to publication. Nothing is auto-published without review and your explicit consent.
        </p>
      </div>

      <div className="mt-8 grid lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleAction(false);
          }}
          className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-semibold text-stone-900">
              {editingId ? 'Continue Your Draft' : 'Share Your Contribution'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={() => setEditingId(undefined)}
                className="text-xs text-stone-500 underline"
              >
                Start Fresh
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Full Name or Preferred Display Name *
              </label>
              <input
                required
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                placeholder="Name or pseudonym"
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Email Address *
              </label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="For status notifications"
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Country (Optional)
              </label>
              <input
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Contribution Type *
              </label>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value as ContributionType })
                }
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              >
                {CONTRIBUTION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">Title *</label>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Give your story, blog, or thought a memorable title"
              className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              Description or Written Content *
            </label>
            <textarea
              required
              rows={6}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Share your journey, turning points, lessons learned, or encouraging words..."
              className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Photo or Video Link (Optional)
              </label>
              <input
                value={form.mediaUrl}
                onChange={(e) => setForm({ ...form, mediaUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Social Media Profile (Optional)
              </label>
              <input
                value={form.socialProfile}
                onChange={(e) => setForm({ ...form, socialProfile: e.target.value })}
                placeholder="LinkedIn or Instagram handle"
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              />
            </div>
          </div>

          <div className="space-y-2 pt-2 text-xs text-stone-700">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consentToPublish}
                onChange={(e) =>
                  setForm({ ...form, consentToPublish: e.target.checked })
                }
                className="mt-0.5 rounded border-stone-300 text-[#C2185B]"
              />
              <span>
                I grant consent for ReSlay Life to review and publish this contribution upon editorial approval.
              </span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.ownershipConfirmed}
                onChange={(e) =>
                  setForm({ ...form, ownershipConfirmed: e.target.checked })
                }
                className="mt-0.5 rounded border-stone-300 text-[#C2185B]"
              />
              <span>
                I confirm this is my original content or that I hold full rights to share it.
              </span>
            </label>
          </div>

          <div className="pt-3 flex flex-wrap items-center justify-end gap-3 border-t border-stone-100">
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleAction(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold border border-stone-300 text-stone-800 hover:bg-stone-100"
            >
              <Save className="w-3.5 h-3.5" />
              Save Draft
            </button>
            <button
              type="submit"
              disabled={submitting || !form.consentToPublish || !form.ownershipConfirmed}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#C2185B] text-white hover:bg-[#9D174D] disabled:bg-stone-300 disabled:cursor-not-allowed"
            >
              <Send className="w-3.5 h-3.5" />
              {submitting ? 'Submitting...' : 'Submit for Editorial Review'}
            </button>
          </div>
        </form>

        {/* Submission Status Tracker */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-stone-200">
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Editorial Review Pipeline
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              Track your drafts and submitted works. Automated email notifications are sent when received, approved, or published.
            </p>

            <div className="mt-5 space-y-3">
              {contributions.length === 0 ? (
                <p className="text-sm text-stone-500">No submissions recorded yet.</p>
              ) : (
                contributions.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-[#FBF8F3] border border-stone-200/80 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-stone-500">{item.type}</span>
                      <span
                        className={`font-semibold ${
                          STATUS_LABEL_STYLE[item.status] || 'text-stone-700'
                        }`}
                      >
                        Status: {item.status}
                      </span>
                    </div>
                    <h4 className="font-serif text-base font-semibold text-stone-900">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-600">
                      By {item.displayName} {item.country ? `· ${item.country}` : ''}
                    </p>
                    {item.editorialNote && (
                      <p className="text-xs text-[#C2185B] bg-white p-2.5 rounded-lg border border-rose-200">
                        Editorial Note: {item.editorialNote}
                      </p>
                    )}
                    {item.editOrRemovalRequest && (
                      <p className="text-xs text-amber-800 bg-amber-50 p-2 rounded-lg">
                        Pending Request: {item.editOrRemovalRequest}
                      </p>
                    )}
                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      {(item.status === 'Draft' || item.status === 'Changes Requested') && (
                        <button
                          type="button"
                          onClick={() => loadDraft(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white border border-stone-300 hover:bg-stone-100"
                        >
                          <FileEdit className="w-3.5 h-3.5" />
                          Edit Draft
                        </button>
                      )}
                      {item.status === 'Published' && (
                        <button
                          type="button"
                          onClick={() => setRequestTargetId(item.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white border border-stone-300 text-stone-700 hover:text-rose-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Request Edit / Removal
                        </button>
                      )}
                      {item.status === 'Published' && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#059669] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Live in Her Stories
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {requestTargetId && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!requestNote.trim()) return;
                await onRequestEditOrRemoval(requestTargetId, requestNote);
                setRequestTargetId(null);
                setRequestNote('');
              }}
              className="bg-white p-5 rounded-2xl border border-rose-200 space-y-3"
            >
              <h4 className="font-serif text-lg font-semibold text-stone-900">
                Request Edit or Removal
              </h4>
              <textarea
                required
                rows={3}
                value={requestNote}
                onChange={(e) => setRequestNote(e.target.value)}
                placeholder="Describe the edit or removal you are requesting..."
                className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRequestTargetId(null)}
                  className="px-3 py-1.5 rounded-lg text-xs border border-stone-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#C2185B] text-white"
                >
                  Send to Editorial Desk
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
