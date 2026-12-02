import { useMemo, useState } from 'react';
import {
  GraduationCap,
  Calendar,
  Award,
  CheckCircle2,
  Video,
  X,
  MessageSquare,
} from 'lucide-react';
import type { TrainingEnrollment, TrainingSession } from '../types/reslay';
import { downloadCertificateSVG, downloadICS } from '../utils/exportHelpers';

interface LearningSectionProps {
  trainings: TrainingSession[];
  enrollments: TrainingEnrollment[];
  onEnroll: (payload: {
    trainingId: string;
    trainingTitle: string;
    zoomLink: string;
    participantName: string;
    email: string;
    country: string;
    background: string;
    interests: string;
  }) => Promise<TrainingEnrollment>;
  onUpdateEnrollment: (id: string, patch: Partial<TrainingEnrollment>) => Promise<void>;
  onNotify: (msg: string) => void;
}

export function LearningSection({
  trainings,
  enrollments,
  onEnroll,
  onUpdateEnrollment,
  onNotify,
}: LearningSectionProps) {
  const [topicFilter, setTopicFilter] = useState('All Topics');
  const [enrollingSession, setEnrollingSession] = useState<TrainingSession | null>(null);
  const [confirmedReceipt, setConfirmedReceipt] = useState<{
    session: TrainingSession;
    enrollment: TrainingEnrollment;
  } | null>(null);

  const [form, setForm] = useState({
    participantName: '',
    email: '',
    country: '',
    background: '',
    interests: '',
  });

  const [feedbackEnrollment, setFeedbackEnrollment] = useState<TrainingEnrollment | null>(null);
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');

  const topics = useMemo(
    () => ['All Topics', ...Array.from(new Set(trainings.map((t) => t.topic)))],
    [trainings]
  );

  const filtered = useMemo(
    () =>
      trainings.filter(
        (t) => topicFilter === 'All Topics' || t.topic === topicFilter
      ),
    [trainings, topicFilter]
  );

  const handleEnrollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollingSession) return;
    const enrollment = await onEnroll({
      trainingId: enrollingSession.id,
      trainingTitle: enrollingSession.title,
      zoomLink: enrollingSession.zoomLink,
      ...form,
    });
    setConfirmedReceipt({ session: enrollingSession, enrollment });
    setEnrollingSession(null);
    setForm({
      participantName: '',
      email: '',
      country: '',
      background: '',
      interests: '',
    });
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackEnrollment) return;
    await onUpdateEnrollment(feedbackEnrollment.id, {
      attended: true,
      feedbackRating,
      feedbackComment,
    });
    setFeedbackEnrollment(null);
    setFeedbackComment('');
    onNotify('Thank you! Your session attendance and feedback were recorded.');
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="pb-6 border-b border-stone-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#0D9488]">
            ReSlay Learning Hub · Free Monthly Skill Sessions
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2">
            Learn Today. Lead Tomorrow.
          </h2>
          <p className="mt-2 text-sm text-stone-600 max-w-2xl">
            Free monthly workshops in Generative AI, Google AI Studio, Canva, Figma, Excel, Shopify, financial literacy, and executive communication.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setTopicFilter(topic)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                topicFilter === topic
                  ? 'bg-[#0D9488] text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Training Cards */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((session) => {
          const enrolledCount = enrollments.filter((e) => e.trainingId === session.id).length;
          const remainingSeats = Math.max(0, session.seatsAvailable - enrolledCount);
          const myEnrollment = enrollments.find((e) => e.trainingId === session.id);

          return (
            <article
              key={session.id}
              className="p-6 sm:p-7 rounded-2xl bg-white border border-stone-200 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                  <span className="font-semibold text-[#5B21B6]">{session.topic}</span>
                  <span className="tabular-nums">
                    {session.status} · {remainingSeats} of {session.totalSeats} seats open
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-stone-900 mt-2.5 leading-snug">
                  {session.title}
                </h3>

                <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                  {session.description}
                </p>

                <div className="mt-4 flex items-center gap-3 p-3.5 rounded-xl bg-[#FBF8F3] border border-stone-200/70">
                  <div
                    className="w-10 h-10 rounded-full text-white font-serif font-bold text-sm flex items-center justify-center shrink-0"
                    style={{ backgroundColor: session.trainerColor }}
                  >
                    {session.trainerInitials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-stone-900">
                      Trainer: {session.trainerName}
                    </p>
                    <p className="text-xs text-stone-600 line-clamp-1">{session.trainerBio}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-stone-600">
                  <div>
                    <strong className="text-stone-800">Schedule:</strong> {session.date} ·{' '}
                    {session.time} {session.timezone}
                  </div>
                  <div>
                    <strong className="text-stone-800">Duration:</strong> {session.duration} ·{' '}
                    {session.platform}
                  </div>
                  <div>
                    <strong className="text-stone-800">Deadline:</strong>{' '}
                    {session.registrationDeadline}
                  </div>
                  <div>
                    <strong className="text-stone-800">Skills:</strong>{' '}
                    {session.skillsCovered.join(', ')}
                  </div>
                </div>

                <p className="mt-3 text-xs text-stone-500 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                  {session.certificateEligible
                    ? `Certificate eligible: ${session.completionRequirement}`
                    : 'Skill-building workshop (no completion certificate defined for this session).'}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    downloadICS({
                      title: session.title,
                      description: `${session.description} — Zoom: ${session.zoomLink}`,
                      location: session.zoomLink,
                      dateLabel: `${session.date} ${session.time} ${session.timezone}`,
                    });
                    onNotify('Calendar invite (.ics) downloaded.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-stone-300 text-stone-700 hover:bg-stone-100"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Add to Calendar
                </button>

                {myEnrollment ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                      <CheckCircle2 className="w-4 h-4" />
                      Enrolled
                    </span>
                    <button
                      type="button"
                      onClick={() => setFeedbackEnrollment(myEnrollment)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold border border-stone-300 hover:bg-stone-100"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Feedback
                    </button>
                    {session.certificateEligible && myEnrollment.attended && (
                      <button
                        type="button"
                        onClick={() => {
                          downloadCertificateSVG({
                            participantName: myEnrollment.participantName,
                            trainingTitle: session.title,
                            trainerName: session.trainerName,
                            date: session.date,
                          });
                          onNotify('Certificate downloaded!');
                        }}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-[#D97706] text-white"
                      >
                        <Award className="w-3.5 h-3.5" />
                        Certificate
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={session.status === 'Completed' || remainingSeats === 0}
                    onClick={() => setEnrollingSession(session)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#5B21B6] text-white hover:bg-[#4C1D95] disabled:bg-stone-300 disabled:cursor-not-allowed transition-colors"
                  >
                    <GraduationCap className="w-4 h-4" />
                    {session.status === 'Completed' ? 'Session Completed' : 'Enroll for Free'}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Enroll Modal */}
      {enrollingSession && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <form
            onSubmit={handleEnrollSubmit}
            className="bg-[#FBF8F3] rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-stone-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#0D9488] font-semibold">Free Monthly Training</p>
                <h3 className="font-serif text-xl font-semibold text-stone-900">
                  {enrollingSession.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEnrollingSession(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Full Name *</label>
                <input
                  required
                  value={form.participantName}
                  onChange={(e) => setForm({ ...form, participantName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Email Address *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Country *</label>
              <input
                required
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Professional Background *</label>
              <input
                required
                value={form.background}
                onChange={(e) => setForm({ ...form, background: e.target.value })}
                placeholder="e.g., Returning educator / Small business founder"
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Training Interests</label>
              <input
                value={form.interests}
                onChange={(e) => setForm({ ...form, interests: e.target.value })}
                placeholder="Skills you hope to apply"
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEnrollingSession(null)}
                className="px-4 py-2 rounded-lg text-sm border border-stone-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#5B21B6] text-white"
              >
                Confirm Free Seat
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Enrollment Confirmation Receipt */}
      {confirmedReceipt && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-[#FBF8F3] rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-stone-200 space-y-4">
            <div className="flex items-center gap-2 text-[#059669]">
              <CheckCircle2 className="w-5 h-5" />
              <h3 className="font-serif text-2xl font-semibold text-stone-900">
                Registration Confirmed
              </h3>
            </div>
            <p className="text-sm text-stone-600">
              An automated confirmation email has been queued for{' '}
              <strong>{confirmedReceipt.enrollment.email}</strong> with reminders scheduled 24 hours and 1 hour before start.
            </p>
            <div className="p-4 rounded-xl bg-white border border-stone-200 space-y-2 text-xs text-stone-700">
              <p>
                <strong>Training:</strong> {confirmedReceipt.session.title}
              </p>
              <p>
                <strong>Schedule:</strong> {confirmedReceipt.session.date} ·{' '}
                {confirmedReceipt.session.time} {confirmedReceipt.session.timezone}
              </p>
              <p className="flex items-center gap-1.5 text-[#5B21B6] font-semibold">
                <Video className="w-4 h-4" />
                Secure Zoom Link: {confirmedReceipt.session.zoomLink}
              </p>
            </div>
            <div className="flex flex-wrap justify-between gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  downloadICS({
                    title: confirmedReceipt.session.title,
                    description: `Zoom: ${confirmedReceipt.session.zoomLink}`,
                    location: confirmedReceipt.session.zoomLink,
                    dateLabel: confirmedReceipt.session.date,
                  });
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold border border-stone-300"
              >
                Add to Calendar (.ics)
              </button>
              <button
                type="button"
                onClick={() => setConfirmedReceipt(null)}
                className="px-5 py-2 rounded-lg text-xs font-semibold bg-stone-900 text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {feedbackEnrollment && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <form
            onSubmit={handleFeedbackSubmit}
            className="bg-[#FBF8F3] rounded-2xl max-w-md w-full p-6 border border-stone-200 space-y-4"
          >
            <h3 className="font-serif text-xl font-semibold text-stone-900">
              Session Attendance & Feedback
            </h3>
            <p className="text-xs text-stone-600">{feedbackEnrollment.trainingTitle}</p>
            <div>
              <label className="block text-xs font-medium mb-1">Rating (1–5)</label>
              <select
                value={feedbackRating}
                onChange={(e) => setFeedbackRating(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} / 5 Stars
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">What was most helpful?</label>
              <textarea
                required
                rows={3}
                value={feedbackComment}
                onChange={(e) => setFeedbackComment(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setFeedbackEnrollment(null)}
                className="px-4 py-2 rounded-lg text-sm border border-stone-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#059669] text-white"
              >
                Submit Feedback & Mark Attended
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
