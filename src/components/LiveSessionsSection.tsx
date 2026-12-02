import { useMemo, useState } from 'react';
import { CalendarDays, Shield, Video, CheckCircle2, X } from 'lucide-react';
import type { LiveSession, LiveSessionRegistration } from '../types/reslay';
import { downloadICS } from '../utils/exportHelpers';

interface LiveSessionsSectionProps {
  sessions: LiveSession[];
  registrations: LiveSessionRegistration[];
  onRegister: (payload: {
    sessionId: string;
    sessionTitle: string;
    name: string;
    email: string;
  }) => Promise<void>;
  onNotify: (msg: string) => void;
}

const CATEGORIES: {
  name: LiveSession['category'];
  tagline: string;
  color: string;
}[] = [
  {
    name: 'Education – Learn and Grow',
    tagline: 'Knowledge Creates Confidence. Confidence Creates Opportunities.',
    color: '#5B21B6',
  },
  {
    name: 'Friendly Conversations – Let’s Talk',
    tagline: 'Sometimes, All We Need Is a Meaningful Conversation.',
    color: '#C2185B',
  },
  {
    name: 'Mental and Physical Well-Being – Mind, Body and Soul',
    tagline: 'A Healthy Mind. A Healthy Body. A Stronger You.',
    color: '#0D9488',
  },
];

export function LiveSessionsSection({
  sessions,
  registrations,
  onRegister,
  onNotify,
}: LiveSessionsSectionProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | 'Upcoming' | 'Newly Announced' | 'Completed'>('All');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [registerSession, setRegisterSession] = useState<LiveSession | null>(null);
  const [regForm, setRegForm] = useState({ name: '', email: '' });

  const filtered = useMemo(() => {
    return sessions.filter((s) => {
      const statusOk = statusFilter === 'All' || s.status === statusFilter;
      const dayOk = selectedDay === null || s.dayOfMonth === selectedDay;
      return statusOk && dayOk;
    });
  }, [sessions, statusFilter, selectedDay]);

  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerSession) return;
    await onRegister({
      sessionId: registerSession.id,
      sessionTitle: registerSession.title,
      ...regForm,
    });
    setRegForm({ name: '', email: '' });
    setRegisterSession(null);
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="pb-6 border-b border-stone-200 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#C2185B]">
            ReSlay Live Sessions · Learn, Connect & Heal
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2">
            Monthly Interactive Zoom Gatherings Across Generations.
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-stone-200/70 p-1 rounded-lg">
          {(['All', 'Upcoming', 'Newly Announced', 'Completed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                statusFilter === status
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Three Pillar Taglines */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.name} className="p-5 rounded-xl bg-white border border-stone-200">
            <div className="w-8 h-1 rounded-full mb-3" style={{ backgroundColor: cat.color }} />
            <h3 className="font-serif text-lg font-semibold text-stone-900">{cat.name}</h3>
            <p className="mt-1.5 font-serif italic text-sm text-stone-600">“{cat.tagline}”</p>
          </div>
        ))}
      </div>

      {/* Interactive Monthly Event Calendar */}
      <div className="mt-8 grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-stone-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-lg font-semibold text-stone-900 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-[#5B21B6]" />
              December 2026 Calendar
            </h3>
            {selectedDay !== null && (
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="text-xs font-medium text-[#C2185B] hover:underline"
              >
                Show All
              </button>
            )}
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} className="py-1 font-semibold text-stone-400">
                {d}
              </div>
            ))}
            {calendarDays.map((day) => {
              const hasEvent = sessions.some((s) => s.dayOfMonth === day);
              const isSelected = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  disabled={!hasEvent}
                  onClick={() => setSelectedDay(isSelected ? null : day)}
                  className={`h-9 rounded-lg tabular-nums font-medium transition-colors ${
                    isSelected
                      ? 'bg-[#C2185B] text-white font-semibold'
                      : hasEvent
                      ? 'bg-[#F5F3FF] text-[#5B21B6] font-semibold hover:bg-[#EDE9FE]'
                      : 'text-stone-400 cursor-default'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-stone-500">
            Select a highlighted date to inspect sessions scheduled that day.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-4">
          {filtered.map((session) => {
            const registered = registrations.some((r) => r.sessionId === session.id);
            return (
              <article
                key={session.id}
                className="p-6 rounded-2xl bg-white border border-stone-200 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                    <span className="font-semibold text-[#5B21B6]">{session.category}</span>
                    <span>
                      {session.status} · {session.date} · {session.time}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-stone-900 mt-2">
                    {session.title}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1">
                    Hosted by <strong className="text-stone-800">{session.host}</strong> ({session.hostCredentials})
                  </p>
                  <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">{session.summary}</p>

                  {session.moderatedNote && (
                    <p className="mt-3 text-xs text-stone-600 flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                      {session.moderatedNote}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      downloadICS({
                        title: session.title,
                        description: `${session.summary} — Zoom: ${session.zoomLink}`,
                        location: session.zoomLink,
                        dateLabel: `${session.date} ${session.time}`,
                      });
                      onNotify('Live session added to your calendar (.ics).');
                    }}
                    className="text-xs font-medium text-stone-700 hover:text-stone-900 underline"
                  >
                    Add to Calendar
                  </button>

                  {registered ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
                      <CheckCircle2 className="w-4 h-4" />
                      Registered · Zoom Link Emailed
                    </span>
                  ) : session.status === 'Completed' ? (
                    <span className="text-xs text-stone-500 font-medium">Completed Session</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRegisterSession(session)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#C2185B] text-white hover:bg-[#9D174D]"
                    >
                      <Video className="w-3.5 h-3.5" />
                      Register & Get Zoom Link
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {registerSession && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <form
            onSubmit={handleSubmit}
            className="bg-[#FBF8F3] rounded-2xl max-w-md w-full p-6 border border-stone-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-stone-900">
                Reserve Your Zoom Seat
              </h3>
              <button
                type="button"
                onClick={() => setRegisterSession(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-stone-600">
              {registerSession.title} · {registerSession.date} ({registerSession.time})
            </p>
            <div>
              <label className="block text-xs font-medium mb-1">Your Name *</label>
              <input
                required
                value={regForm.name}
                onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Email Address *</label>
              <input
                required
                type="email"
                value={regForm.email}
                onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRegisterSession(null)}
                className="px-4 py-2 rounded-lg text-sm border border-stone-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#C2185B] text-white"
              >
                Confirm Seat
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
