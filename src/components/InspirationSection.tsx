import { useState } from 'react';
import { Download, Share2, Plus, X, Copy } from 'lucide-react';
import type { DailyQuote } from '../types/reslay';
import { downloadQuoteCardSVG } from '../utils/exportHelpers';

interface InspirationSectionProps {
  quotes: DailyQuote[];
  compactPreview?: boolean;
  onViewAll?: () => void;
  onSubmitThought: (payload: {
    kind: DailyQuote['kind'];
    message: string;
    author: string;
    palette: DailyQuote['palette'];
  }) => Promise<void>;
  onNotify: (msg: string) => void;
}

const CARD_STYLES: Record<
  DailyQuote['palette'],
  { bg: string; border: string; accent: string; ink: string }
> = {
  magenta: {
    bg: 'bg-[#FDF2F8]',
    border: 'border-[#FBCFE8]',
    accent: 'text-[#C2185B]',
    ink: 'text-[#500724]',
  },
  royal: {
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#DDD6FE]',
    accent: 'text-[#5B21B6]',
    ink: 'text-[#2E1065]',
  },
  sunshine: {
    bg: 'bg-[#FFFBEB]',
    border: 'border-[#FDE68A]',
    accent: 'text-[#B45309]',
    ink: 'text-[#451A03]',
  },
  coral: {
    bg: 'bg-[#FFF7ED]',
    border: 'border-[#FED7AA]',
    accent: 'text-[#C2410C]',
    ink: 'text-[#431407]',
  },
  turquoise: {
    bg: 'bg-[#F0FDFA]',
    border: 'border-[#99F6E4]',
    accent: 'text-[#0F766E]',
    ink: 'text-[#134E4A]',
  },
  emerald: {
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#A7F3D0]',
    accent: 'text-[#047857]',
    ink: 'text-[#064E3B]',
  },
};

export function InspirationSection({
  quotes,
  compactPreview = false,
  onViewAll,
  onSubmitThought,
  onNotify,
}: InspirationSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<{
    kind: DailyQuote['kind'];
    message: string;
    author: string;
    palette: DailyQuote['palette'];
  }>({
    kind: 'Positive Thought of the Day',
    message: '',
    author: '',
    palette: 'magenta',
  });

  const published = quotes.filter((q) => q.status === 'Published');
  const shown = compactPreview ? published.slice(0, 3) : published;

  const handleCopyShare = async (q: DailyQuote) => {
    const text = `“${q.message}” — ${q.author} | ReSlay Life (${q.kind})`;
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Copied quote text for Instagram, WhatsApp, or Facebook.');
    } catch {
      onNotify(text);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.message.trim() || !form.author.trim()) return;
    await onSubmitThought(form);
    setForm({
      kind: 'Positive Thought of the Day',
      message: '',
      author: '',
      palette: 'magenta',
    });
    setModalOpen(false);
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#D97706]">
            Daily Inspiration · Her Daily Dose
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2">
            Words to Anchor Your Morning and Lift Another Woman’s Day.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#5B21B6] text-white hover:bg-[#4C1D95] transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Submit Your Positive Thought
          </button>
          {compactPreview && onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold border border-stone-300 text-stone-800 hover:bg-stone-100 whitespace-nowrap"
            >
              View All Cards
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shown.map((q) => {
          const style = CARD_STYLES[q.palette];
          return (
            <article
              key={q.id}
              className={`rounded-2xl p-7 border flex flex-col justify-between min-h-[270px] ${style.bg} ${style.border}`}
            >
              <div>
                <p className={`text-xs font-semibold tracking-wider uppercase ${style.accent}`}>
                  {q.kind} · {q.dateLabel}
                </p>
                <blockquote className={`font-serif text-xl sm:text-2xl font-medium leading-snug mt-4 ${style.ink}`}>
                  “{q.message}”
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between gap-2">
                <span className={`text-xs font-semibold ${style.ink}`}>— {q.author}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      downloadQuoteCardSVG(q);
                      onNotify('Downloaded shareable ReSlay Life graphic card.');
                    }}
                    title="Download graphic card"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white/80 text-stone-800 hover:bg-white transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Save Card
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyShare(q)}
                    title="Copy for WhatsApp / Instagram / Facebook"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-white/80 text-stone-800 hover:bg-white transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Share
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSubmit}
            className="bg-[#FBF8F3] rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-stone-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold text-stone-900">
                Submit Your Positive Thought
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-stone-600">
              Approved messages are published by Mamata Pinapaty and the ReSlay Life editorial team in Her Daily Dose.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Type</label>
                <select
                  value={form.kind}
                  onChange={(e) =>
                    setForm({ ...form, kind: e.target.value as DailyQuote['kind'] })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                >
                  <option>Positive Thought of the Day</option>
                  <option>Quote of the Day</option>
                  <option>Daily Affirmation</option>
                  <option>Gratitude Message</option>
                  <option>Motivational Slogan</option>
                  <option>Self-Love Reminder</option>
                  <option>Inspirational Phrase</option>
                  <option>Daily Wellness Tip</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Card Color</label>
                <select
                  value={form.palette}
                  onChange={(e) =>
                    setForm({ ...form, palette: e.target.value as DailyQuote['palette'] })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                >
                  <option value="magenta">Magenta Strength</option>
                  <option value="royal">Royal Purple</option>
                  <option value="sunshine">Sunshine Optimism</option>
                  <option value="coral">Coral Energy</option>
                  <option value="turquoise">Turquoise Balance</option>
                  <option value="emerald">Emerald Growth</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Your Message *
              </label>
              <textarea
                required
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write a positive, empowering thought..."
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Attribution / Your Name *
              </label>
              <input
                required
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                placeholder="Your name or approved pseudonym"
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg text-sm border border-stone-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#5B21B6] text-white"
              >
                Submit for Review
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
