import { useState } from 'react';
import {
  ShieldCheck,
  Mail,
  Check,
  X,
  Plus,
  Award,
  Sparkles,
  FileText,
} from 'lucide-react';
import type {
  Contribution,
  ContributionStatus,
  DailyQuote,
  EmailNotificationLog,
  JobListing,
  PhotoItem,
  TrainingEnrollment,
  ContactMessage,
} from '../types/reslay';

interface EditorsCornerSectionProps {
  isEditorMode: boolean;
  onEnableEditorMode: () => void;
  contributions: Contribution[];
  photoSubmissions: PhotoItem[];
  dailyThoughts: DailyQuote[];
  jobSubmissions: JobListing[];
  enrollments: TrainingEnrollment[];
  emailLogs: EmailNotificationLog[];
  contactMessages: ContactMessage[];
  onModerateContribution: (
    id: string,
    status: ContributionStatus,
    editorialNote?: string
  ) => Promise<void>;
  onModeratePhoto: (id: string, status: 'Approved' | 'Declined') => Promise<void>;
  onPublishDailyQuote: (payload: {
    kind: DailyQuote['kind'];
    message: string;
    author: string;
    palette: DailyQuote['palette'];
  }) => Promise<void>;
  onApproveThought: (id: string) => Promise<void>;
  onModerateJob: (
    id: string,
    status: 'Approved' | 'Flagged',
    verifiedEmployer: boolean
  ) => Promise<void>;
  onCreateTraining: (payload: any) => Promise<void>;
  onUpdateEnrollment: (id: string, patch: Partial<TrainingEnrollment>) => Promise<void>;
}

export function EditorsCornerSection({
  isEditorMode,
  onEnableEditorMode,
  contributions,
  photoSubmissions,
  dailyThoughts,
  jobSubmissions,
  enrollments,
  emailLogs,
  contactMessages,
  onModerateContribution,
  onModeratePhoto,
  onPublishDailyQuote,
  onApproveThought,
  onModerateJob,
  onCreateTraining,
  onUpdateEnrollment,
}: EditorsCornerSectionProps) {
  const [adminTab, setAdminTab] = useState<
    'contributions' | 'media' | 'jobs' | 'learning' | 'inbox'
  >('contributions');
  const [notes, setNotes] = useState<Record<string, string>>({});

  const [newQuote, setNewQuote] = useState<{
    kind: DailyQuote['kind'];
    message: string;
    author: string;
    palette: DailyQuote['palette'];
  }>({
    kind: 'Quote of the Day',
    message: '',
    author: 'Mamata Pinapaty',
    palette: 'magenta',
  });

  const [trainingForm, setTrainingForm] = useState({
    title: '',
    topic: 'Artificial Intelligence',
    trainerName: '',
    trainerBio: '',
    description: '',
    skillsCovered: '',
    date: '',
    time: '',
    timezone: 'EST',
    duration: '90 minutes',
    totalSeats: 100,
    registrationDeadline: '',
    certificateEligible: true,
    completionRequirement: 'Attend live session and submit feedback.',
  });

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-10">
      {/* Founder Letter */}
      <div className="grid lg:grid-cols-12 gap-8 rounded-2xl bg-white border border-stone-200 p-7 sm:p-10 items-center">
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#5B21B6] via-[#7E22CE] to-[#C2185B] text-white">
            <div className="aspect-[4/3] w-full overflow-hidden bg-stone-900">
              <img
                src="/assets/aistudio/image_0f52b8f4.png"
                alt="Mamata Pinapaty, Founder of ReSlay Life"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[22%_18%] scale-[1.28] origin-[24%_22%]"
              />
            </div>
            <div className="p-6">
              <p className="text-xs tracking-widest uppercase text-amber-200">
                Founder’s Desk
              </p>
              <h2 className="font-serif text-3xl font-bold mt-1.5">Mamata Pinapaty</h2>
              <p className="text-sm text-rose-100 mt-1">ReSlay Life · Global Women’s Platform</p>
              <div className="mt-5 pt-4 border-t border-white/20 text-xs text-stone-100 space-y-1">
                <p>Rediscover. Reinvent. Rise.</p>
                <p className="font-serif italic text-base text-amber-200">
                  Because Her Story Isn’t Over Yet.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-4 text-stone-700 leading-relaxed">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C2185B]">
            Editor’s Corner
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
            A Note From Mamata Pinapaty
          </h3>
          <p className="editorial-dropcap">
            ReSlay Life was born from a simple conviction: no woman’s brightest chapter belongs solely to her past. Whether you are returning to work after years of caregiving, launching a venture in your fifties, learning artificial intelligence for the first time, or healing quietly from burnout, your voice belongs here.
          </p>
          <p>
            Every story, photograph, training program, and career opportunity on this platform is curated with dignity and care. Our editorial review ensures authentic voices are protected, job listings remain trustworthy, and every circle stays safe and respectful.
          </p>
        </div>
      </div>

      {/* Editorial & Admin Workspace */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-200">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-stone-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#5B21B6]" />
              Editorial Desk & Platform Administration
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              Review community submissions, approve photos, publish daily quotes, verify employers, and manage Learning Hub sessions.
            </p>
          </div>

          {!isEditorMode && (
            <button
              type="button"
              onClick={onEnableEditorMode}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#5B21B6] text-white hover:bg-[#4C1D95] whitespace-nowrap"
            >
              Switch to Mamata Pinapaty (Founder View)
            </button>
          )}
        </div>

        {!isEditorMode ? (
          <div className="py-10 text-center space-y-3">
            <p className="text-sm text-stone-600 max-w-lg mx-auto">
              Editorial moderation controls are reserved for Founder <strong>Mamata Pinapaty</strong>. Click above or sign in as Founder to review queued items.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap gap-1.5 bg-stone-100 p-1 rounded-lg">
              {[
                { id: 'contributions', label: `Contributions (${contributions.length})` },
                { id: 'media', label: `Photos & Quotes (${photoSubmissions.length + dailyThoughts.length})` },
                { id: 'jobs', label: `Job Reviews (${jobSubmissions.length})` },
                { id: 'learning', label: `Learning Hub (${enrollments.length})` },
                { id: 'inbox', label: `Emails & Contact (${emailLogs.length + contactMessages.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAdminTab(tab.id as any)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    adminTab === tab.id
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {adminTab === 'contributions' && (
              <div className="space-y-4">
                {contributions.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-xl bg-[#FBF8F3] border border-stone-200 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#5B21B6]">
                        {item.type} · {item.displayName} ({item.email})
                      </span>
                      <span className="font-semibold text-stone-800">Status: {item.status}</span>
                    </div>
                    <h4 className="font-serif text-lg font-semibold text-stone-900">{item.title}</h4>
                    <p className="text-sm text-stone-700 leading-relaxed">{item.content}</p>
                    {item.editOrRemovalRequest && (
                      <p className="text-xs text-rose-700 font-medium">
                        Contributor Request: {item.editOrRemovalRequest}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <input
                        value={notes[item.id] ?? item.editorialNote ?? ''}
                        onChange={(e) => setNotes({ ...notes, [item.id]: e.target.value })}
                        placeholder="Optional editorial note for contributor..."
                        className="w-full sm:flex-1 sm:min-w-[200px] px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-xs"
                      />
                      {(
                        [
                          'Under Review',
                          'Approved',
                          'Published',
                          'Changes Requested',
                          'Declined',
                        ] as ContributionStatus[]
                      ).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() =>
                            void onModerateContribution(
                              item.id,
                              status,
                              notes[item.id] ?? item.editorialNote
                            )
                          }
                          className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                            item.status === status
                              ? 'bg-[#5B21B6] text-white border-[#5B21B6]'
                              : 'bg-white border-stone-300 text-stone-700 hover:bg-stone-100'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'media' && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-serif text-lg font-semibold text-stone-900">
                    Publish Today’s Daily Inspiration Card
                  </h4>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!newQuote.message.trim()) return;
                      await onPublishDailyQuote(newQuote);
                      setNewQuote({
                        kind: 'Quote of the Day',
                        message: '',
                        author: 'Mamata Pinapaty',
                        palette: 'magenta',
                      });
                    }}
                    className="p-4 rounded-xl bg-[#FBF8F3] border border-stone-200 space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={newQuote.kind}
                        onChange={(e) =>
                          setNewQuote({ ...newQuote, kind: e.target.value as DailyQuote['kind'] })
                        }
                        className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                      >
                        <option>Quote of the Day</option>
                        <option>Positive Thought of the Day</option>
                        <option>Daily Affirmation</option>
                        <option>Gratitude Message</option>
                        <option>Motivational Slogan</option>
                        <option>Self-Love Reminder</option>
                        <option>Inspirational Phrase</option>
                        <option>Daily Wellness Tip</option>
                      </select>
                      <select
                        value={newQuote.palette}
                        onChange={(e) =>
                          setNewQuote({
                            ...newQuote,
                            palette: e.target.value as DailyQuote['palette'],
                          })
                        }
                        className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                      >
                        <option value="magenta">Magenta</option>
                        <option value="royal">Royal Purple</option>
                        <option value="sunshine">Sunshine Yellow</option>
                        <option value="coral">Coral Orange</option>
                        <option value="turquoise">Turquoise</option>
                        <option value="emerald">Emerald</option>
                      </select>
                    </div>
                    <textarea
                      required
                      rows={3}
                      value={newQuote.message}
                      onChange={(e) => setNewQuote({ ...newQuote, message: e.target.value })}
                      placeholder="Write today's inspiration..."
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#C2185B] text-white"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Publish Daily Inspiration
                    </button>
                  </form>

                  <h4 className="font-serif text-lg font-semibold text-stone-900 pt-2">
                    Community Positive Thoughts Queue
                  </h4>
                  {dailyThoughts.filter((q) => q.status === 'Submitted').length === 0 ? (
                    <p className="text-xs text-stone-500">No pending thoughts to review.</p>
                  ) : (
                    dailyThoughts
                      .filter((q) => q.status === 'Submitted')
                      .map((q) => (
                        <div
                          key={q.id}
                          className="p-4 rounded-xl bg-[#FBF8F3] border border-stone-200 flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-xs text-stone-500">{q.kind}</p>
                            <p className="text-sm font-medium text-stone-900">“{q.message}”</p>
                            <p className="text-xs text-stone-500">— {q.author}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => void onApproveThought(q.id)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#059669] text-white shrink-0"
                          >
                            Publish
                          </button>
                        </div>
                      ))
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-serif text-lg font-semibold text-stone-900">
                    Faces of Courage — Photo Moderation
                  </h4>
                  {photoSubmissions.length === 0 ? (
                    <p className="text-xs text-stone-500">No new community photos awaiting review.</p>
                  ) : (
                    photoSubmissions.map((photo) => (
                      <div
                        key={photo.id}
                        className="p-4 rounded-xl bg-[#FBF8F3] border border-stone-200 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-xs text-stone-500">
                            {photo.theme} · Status: {photo.status}
                          </p>
                          <p className="font-serif text-base font-semibold text-stone-900">
                            {photo.title}
                          </p>
                          <p className="text-xs text-stone-600">By {photo.photographer}</p>
                        </div>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => void onModeratePhoto(photo.id, 'Approved')}
                            className="p-2 rounded-lg bg-[#059669] text-white"
                            title="Approve photo"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void onModeratePhoto(photo.id, 'Declined')}
                            className="p-2 rounded-lg bg-rose-600 text-white"
                            title="Decline photo"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {adminTab === 'jobs' && (
              <div className="space-y-4">
                {jobSubmissions.map((job) => (
                  <div
                    key={job.id}
                    className="p-5 rounded-xl bg-[#FBF8F3] border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-stone-500">
                        {job.companyName} · {job.officialWebsite} · Status: {job.status}
                      </p>
                      <h4 className="font-serif text-lg font-semibold text-stone-900">
                        {job.title}
                      </h4>
                      <p className="text-xs text-stone-600 mt-1">
                        {job.location} · Contact: {job.employerContact}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void onModerateJob(job.id, 'Approved', true)}
                        className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#059669] text-white"
                      >
                        Approve & Verify Employer
                      </button>
                      <button
                        type="button"
                        onClick={() => void onModerateJob(job.id, 'Approved', false)}
                        className="px-3 py-2 rounded-lg text-xs font-semibold border border-stone-300 bg-white"
                      >
                        Approve (Unverified)
                      </button>
                      <button
                        type="button"
                        onClick={() => void onModerateJob(job.id, 'Flagged', false)}
                        className="px-3 py-2 rounded-lg text-xs font-semibold bg-rose-600 text-white"
                      >
                        Flag / Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'learning' && (
              <div className="grid lg:grid-cols-12 gap-6">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await onCreateTraining(trainingForm);
                    setTrainingForm({
                      title: '',
                      topic: 'Artificial Intelligence',
                      trainerName: '',
                      trainerBio: '',
                      description: '',
                      skillsCovered: '',
                      date: '',
                      time: '',
                      timezone: 'EST',
                      duration: '90 minutes',
                      totalSeats: 100,
                      registrationDeadline: '',
                      certificateEligible: true,
                      completionRequirement: 'Attend live session and submit feedback.',
                    });
                  }}
                  className="lg:col-span-6 p-5 rounded-xl bg-[#FBF8F3] border border-stone-200 space-y-3"
                >
                  <h4 className="font-serif text-lg font-semibold text-stone-900 flex items-center gap-2">
                    <Plus className="w-4 h-4 text-[#5B21B6]" />
                    Add New ReSlay Learning Hub Session
                  </h4>
                  <input
                    required
                    value={trainingForm.title}
                    onChange={(e) => setTrainingForm({ ...trainingForm, title: e.target.value })}
                    placeholder="Training Title *"
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      value={trainingForm.topic}
                      onChange={(e) => setTrainingForm({ ...trainingForm, topic: e.target.value })}
                      placeholder="Topic *"
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                    />
                    <input
                      required
                      value={trainingForm.trainerName}
                      onChange={(e) =>
                        setTrainingForm({ ...trainingForm, trainerName: e.target.value })
                      }
                      placeholder="Trainer Name *"
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      required
                      value={trainingForm.date}
                      onChange={(e) => setTrainingForm({ ...trainingForm, date: e.target.value })}
                      placeholder="Date *"
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                    />
                    <input
                      required
                      value={trainingForm.time}
                      onChange={(e) => setTrainingForm({ ...trainingForm, time: e.target.value })}
                      placeholder="Time *"
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                    />
                    <input
                      value={trainingForm.timezone}
                      onChange={(e) =>
                        setTrainingForm({ ...trainingForm, timezone: e.target.value })
                      }
                      placeholder="Timezone"
                      className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                    />
                  </div>
                  <input
                    value={trainingForm.skillsCovered}
                    onChange={(e) =>
                      setTrainingForm({ ...trainingForm, skillsCovered: e.target.value })
                    }
                    placeholder="Skills covered (comma separated)"
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                  />
                  <textarea
                    required
                    rows={2}
                    value={trainingForm.description}
                    onChange={(e) =>
                      setTrainingForm({ ...trainingForm, description: e.target.value })
                    }
                    placeholder="Description *"
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                  />
                  <label className="flex items-center gap-2 text-xs text-stone-700">
                    <input
                      type="checkbox"
                      checked={trainingForm.certificateEligible}
                      onChange={(e) =>
                        setTrainingForm({
                          ...trainingForm,
                          certificateEligible: e.target.checked,
                        })
                      }
                    />
                    Define completion requirements & issue certificates
                  </label>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#5B21B6] text-white"
                  >
                    Publish Training Session
                  </button>
                </form>

                <div className="lg:col-span-6 space-y-3">
                  <h4 className="font-serif text-lg font-semibold text-stone-900">
                    Registrations, Attendance & Certificates
                  </h4>
                  {enrollments.length === 0 ? (
                    <p className="text-xs text-stone-500">No participant enrollments yet.</p>
                  ) : (
                    enrollments.map((enr) => (
                      <div
                        key={enr.id}
                        className="p-4 rounded-xl bg-[#FBF8F3] border border-stone-200 flex items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-stone-900">
                            {enr.participantName} ({enr.email})
                          </p>
                          <p className="text-stone-600">{enr.trainingTitle}</p>
                          {enr.feedbackComment && (
                            <p className="text-emerald-700 mt-1">
                              Feedback ({enr.feedbackRating}/5): {enr.feedbackComment}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            void onUpdateEnrollment(enr.id, {
                              attended: !enr.attended,
                              certificateIssued: !enr.attended,
                            })
                          }
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold ${
                            enr.attended
                              ? 'bg-[#059669] text-white'
                              : 'bg-white border border-stone-300 text-stone-700'
                          }`}
                        >
                          <Award className="w-3.5 h-3.5" />
                          {enr.attended ? 'Attended' : 'Mark Attended'}
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {adminTab === 'inbox' && (
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-serif text-lg font-semibold text-stone-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#C2185B]" />
                    Contact Us Messages ({contactMessages.length})
                  </h4>
                  {contactMessages.length === 0 ? (
                    <p className="text-xs text-stone-500">No contact inquiries yet.</p>
                  ) : (
                    contactMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className="p-4 rounded-xl bg-[#FBF8F3] border border-stone-200 text-xs space-y-1"
                      >
                        <p className="font-semibold text-stone-900">
                          {msg.topic} · {msg.name} ({msg.email})
                        </p>
                        <p className="text-stone-700">{msg.message}</p>
                      </div>
                    ))
                  )}
                </div>

                <div className="space-y-3">
                  <h4 className="font-serif text-lg font-semibold text-stone-900 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#5B21B6]" />
                    Automated Email Notification Log ({emailLogs.length})
                  </h4>
                  {emailLogs.slice(0, 8).map((log) => (
                    <div
                      key={log.id}
                      className="p-3.5 rounded-xl bg-[#FBF8F3] border border-stone-200 text-xs"
                    >
                      <p className="font-semibold text-stone-900">{log.subject}</p>
                      <p className="text-stone-500 mt-0.5">
                        To: {log.recipient} · {log.trigger}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
