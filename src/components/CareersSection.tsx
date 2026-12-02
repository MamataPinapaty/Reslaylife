import { useMemo, useState } from 'react';
import {
  Briefcase,
  Bookmark,
  ShieldCheck,
  AlertTriangle,
  Search,
  Plus,
  X,
  ExternalLink,
  Flag,
} from 'lucide-react';
import type { JobListing } from '../types/reslay';

interface CareersSectionProps {
  jobs: JobListing[];
  savedJobIds: string[];
  onToggleSaveJob: (id: string) => void;
  onPostJob: (payload: any) => Promise<void>;
  onApplyJob: (payload: {
    jobId: string;
    jobTitle: string;
    companyName: string;
    applicantName: string;
    applicantEmail: string;
    note: string;
  }) => Promise<void>;
  onNotify: (msg: string) => void;
}

const EMPLOYMENT_TYPES = [
  'All Types',
  'Returnship',
  'Career Restart',
  'Work from Home',
  'Remote',
  'Part-Time',
  'Flexible',
  'Full-Time',
  'Freelance',
  'Consulting',
  'Re-entry Internship',
];

export function CareersSection({
  jobs,
  savedJobIds,
  onToggleSaveJob,
  onPostJob,
  onApplyJob,
  onNotify,
}: CareersSectionProps) {
  const [query, setQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [industryFilter, setIndustryFilter] = useState('All Industries');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const [postOpen, setPostOpen] = useState(false);
  const [applyJob, setApplyJob] = useState<JobListing | null>(null);
  const [applyForm, setApplyForm] = useState({
    applicantName: '',
    applicantEmail: '',
    note: '',
  });

  const [jobForm, setJobForm] = useState({
    companyName: '',
    companyLogo: '',
    officialWebsite: '',
    title: '',
    description: '',
    requiredSkills: '',
    experience: '',
    location: '',
    employmentType: 'Returnship',
    industry: 'Technology',
    salaryRange: '',
    deadline: '',
    applicationLink: '',
    employerContact: '',
  });

  const approvedJobs = useMemo(
    () => jobs.filter((j) => j.status === 'Approved'),
    [jobs]
  );

  const industries = useMemo(
    () => ['All Industries', ...Array.from(new Set(approvedJobs.map((j) => j.industry)))],
    [approvedJobs]
  );

  const filtered = useMemo(() => {
    return approvedJobs.filter((job) => {
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.companyName.toLowerCase().includes(q) ||
        job.requiredSkills.some((s) => s.toLowerCase().includes(q));
      const locOk =
        !locationFilter.trim() ||
        job.location.toLowerCase().includes(locationFilter.trim().toLowerCase());
      const typeOk = typeFilter === 'All Types' || job.employmentType === typeFilter;
      const indOk = industryFilter === 'All Industries' || job.industry === industryFilter;
      const verOk = !verifiedOnly || job.verifiedEmployer;
      return qOk && locOk && typeOk && indOk && verOk;
    });
  }, [approvedJobs, query, locationFilter, typeFilter, industryFilter, verifiedOnly]);

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onPostJob(jobForm);
    setJobForm({
      companyName: '',
      companyLogo: '',
      officialWebsite: '',
      title: '',
      description: '',
      requiredSkills: '',
      experience: '',
      location: '',
      employmentType: 'Returnship',
      industry: 'Technology',
      salaryRange: '',
      deadline: '',
      applicationLink: '',
      employerContact: '',
    });
    setPostOpen(false);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyJob) return;
    await onApplyJob({
      jobId: applyJob.id,
      jobTitle: applyJob.title,
      companyName: applyJob.companyName,
      ...applyForm,
    });
    setApplyForm({ applicantName: '', applicantEmail: '', note: '' });
    setApplyJob(null);
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#5B21B6]">
            Career Comeback · Restart Your Professional Journey
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2 max-w-3xl">
            Your Career Break Is Not the End of Your Career. It’s the Beginning of Your Comeback.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setPostOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#5B21B6] text-white hover:bg-[#4C1D95] transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Post a Job (Employer Submission)
        </button>
      </div>

      {/* Safeguard & Verification Banner */}
      <div className="mt-6 p-4 rounded-xl bg-white border border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-600">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />
          <span>
            Every listing undergoes administrator review before publication. Verified Employers have confirmed company domains and direct HR contacts.
          </span>
        </div>
        <label className="inline-flex items-center gap-2 cursor-pointer font-medium text-stone-800">
          <input
            type="checkbox"
            checked={verifiedOnly}
            onChange={(e) => setVerifiedOnly(e.target.checked)}
            className="rounded border-stone-300 text-[#5B21B6]"
          />
          Verified Employers Only
        </label>
      </div>

      {/* Search & Filters */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-stone-200">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, skill, or company"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-stone-200 text-sm bg-[#FBF8F3]"
          />
        </div>
        <input
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          placeholder="Filter by location (e.g., Remote)"
          className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm bg-[#FBF8F3]"
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm bg-[#FBF8F3]"
        >
          {EMPLOYMENT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          value={industryFilter}
          onChange={(e) => setIndustryFilter(e.target.value)}
          className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm bg-[#FBF8F3]"
        >
          {industries.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </div>

      {/* Job Cards */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.length === 0 ? (
          <div className="lg:col-span-2 p-10 bg-white rounded-xl border border-stone-200 text-center">
            <p className="font-serif text-xl text-stone-800">No matching opportunities found.</p>
          </div>
        ) : (
          filtered.map((job) => {
            const isSaved = savedJobIds.includes(job.id);
            return (
              <article
                key={job.id}
                className="p-6 rounded-2xl bg-white border border-stone-200 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-stone-600">
                      <Briefcase className="w-3.5 h-3.5 text-[#5B21B6]" />
                      <span className="font-semibold text-stone-900">{job.companyName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.employmentType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.industry}</span>
                    </div>
                    {job.verifiedEmployer ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Verified Employer
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Unverified Submission
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-stone-900 mt-3">
                    {job.title}
                  </h3>

                  <p className="text-xs text-stone-500 mt-1">
                    {job.location} · {job.experience} ·{' '}
                    <span className="tabular-nums font-medium text-stone-800">
                      {job.salaryRange}
                    </span>
                  </p>

                  <p className="mt-3 text-sm text-stone-600 leading-relaxed">{job.description}</p>

                  <p className="mt-3 text-xs text-stone-500">
                    Skills: <span className="text-stone-800">{job.requiredSkills.join(' · ')}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-stone-500 tabular-nums">
                    Apply by {job.deadline}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNotify(
                          `Flagged "${job.title}" for safety & anti-fraud audit by Mamata Pinapaty's team.`
                        )
                      }
                      title="Report suspicious job listing"
                      className="p-2 rounded-lg text-stone-400 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                    >
                      <Flag className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleSaveJob(job.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                        isSaved
                          ? 'border-[#5B21B6] bg-[#5B21B6]/10 text-[#5B21B6]'
                          : 'border-stone-300 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                      {isSaved ? 'Saved' : 'Save Job'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setApplyJob(job)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#C2185B] text-white hover:bg-[#9D174D] transition-colors"
                    >
                      Apply Now
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Apply Modal */}
      {applyJob && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <form
            onSubmit={handleApplySubmit}
            className="bg-[#FBF8F3] rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-stone-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-stone-500">{applyJob.companyName}</p>
                <h3 className="font-serif text-xl font-semibold text-stone-900">
                  Apply for {applyJob.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setApplyJob(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Full Name *</label>
              <input
                required
                value={applyForm.applicantName}
                onChange={(e) => setApplyForm({ ...applyForm, applicantName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Email Address *</label>
              <input
                required
                type="email"
                value={applyForm.applicantEmail}
                onChange={(e) => setApplyForm({ ...applyForm, applicantEmail: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Comeback Summary / Note to Employer *
              </label>
              <textarea
                required
                rows={4}
                value={applyForm.note}
                onChange={(e) => setApplyForm({ ...applyForm, note: e.target.value })}
                placeholder="Share your relevant background, strengths, and readiness..."
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <a
                href={applyJob.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[#5B21B6] underline"
              >
                Company Official Website
              </a>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setApplyJob(null)}
                  className="px-4 py-2 rounded-lg text-sm border border-stone-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#C2185B] text-white"
                >
                  Submit Application
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Post a Job Modal */}
      {postOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <form
            onSubmit={handlePostSubmit}
            className="bg-[#FBF8F3] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-stone-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-stone-900">
                  Post a Career Comeback Opportunity
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  All employer submissions are screened by ReSlay Life administrators against fraud before going live.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPostOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Company Name *</label>
                <input
                  required
                  value={jobForm.companyName}
                  onChange={(e) => setJobForm({ ...jobForm, companyName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Official Website *</label>
                <input
                  required
                  type="url"
                  placeholder="https://company.com"
                  value={jobForm.officialWebsite}
                  onChange={(e) => setJobForm({ ...jobForm, officialWebsite: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Company Logo URL</label>
                <input
                  value={jobForm.companyLogo}
                  onChange={(e) => setJobForm({ ...jobForm, companyLogo: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Employer Contact Email *</label>
                <input
                  required
                  type="email"
                  value={jobForm.employerContact}
                  onChange={(e) => setJobForm({ ...jobForm, employerContact: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Job Title *</label>
                <input
                  required
                  value={jobForm.title}
                  onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Employment Type</label>
                <select
                  value={jobForm.employmentType}
                  onChange={(e) => setJobForm({ ...jobForm, employmentType: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                >
                  {EMPLOYMENT_TYPES.slice(1).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Location *</label>
                <input
                  required
                  value={jobForm.location}
                  onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                  placeholder="Remote / City"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Required Skills (comma separated) *</label>
                <input
                  required
                  value={jobForm.requiredSkills}
                  onChange={(e) => setJobForm({ ...jobForm, requiredSkills: e.target.value })}
                  placeholder="Excel, Project Management"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Experience Requirements *</label>
                <input
                  required
                  value={jobForm.experience}
                  onChange={(e) => setJobForm({ ...jobForm, experience: e.target.value })}
                  placeholder="2+ years (career break welcome)"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Salary Range (if available)</label>
                <input
                  value={jobForm.salaryRange}
                  onChange={(e) => setJobForm({ ...jobForm, salaryRange: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Application Deadline *</label>
                <input
                  required
                  value={jobForm.deadline}
                  onChange={(e) => setJobForm({ ...jobForm, deadline: e.target.value })}
                  placeholder="January 30, 2027"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Application Link *</label>
                <input
                  required
                  type="url"
                  placeholder="https://..."
                  value={jobForm.applicationLink}
                  onChange={(e) => setJobForm({ ...jobForm, applicationLink: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Job Description *</label>
                <textarea
                  required
                  rows={3}
                  value={jobForm.description}
                  onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPostOpen(false)}
                className="px-4 py-2 rounded-lg text-sm border border-stone-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#5B21B6] text-white"
              >
                Submit for Admin Review
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
