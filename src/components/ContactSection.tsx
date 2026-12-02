import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';

interface ContactSectionProps {
  onSubmitContact: (payload: {
    name: string;
    email: string;
    country: string;
    topic: string;
    message: string;
  }) => Promise<void>;
}

export function ContactSection({ onSubmitContact }: ContactSectionProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    country: '',
    topic: 'Editorial & Story Inquiry',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitting(true);
    try {
      await onSubmitContact(form);
      setSent(true);
      setForm({
        name: '',
        email: '',
        country: '',
        topic: 'Editorial & Story Inquiry',
        message: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="pb-6 border-b border-stone-200">
        <p className="text-xs font-medium tracking-widest uppercase text-[#5B21B6]">
          Contact ReSlay Life
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2">
          Connect With Mamata Pinapaty & the ReSlay Editorial Desk.
        </h2>
      </div>

      <div className="mt-8 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="p-7 rounded-2xl bg-white border border-stone-200 space-y-4">
            <h3 className="font-serif text-2xl font-semibold text-stone-900">
              We Would Love to Hear From You
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              Reach out for editorial collaborations, returnship employer partnerships, speaking invitations, free Learning Hub sponsorships, or personal support navigating the community.
            </p>
            <div className="pt-4 border-t border-stone-100 space-y-3 text-sm text-stone-700">
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C2185B]" />
                <span>Founder: Mamata Pinapaty · editorial@reslaylife.org</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#5B21B6]" />
                <span>Global Digital Platform · Serving Women Worldwide</span>
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-stone-200 space-y-4"
        >
          {sent && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
              <span>
                Thank you for writing to ReSlay Life. Your message has been delivered to Mamata Pinapaty’s editorial desk and an automated confirmation has been logged.
              </span>
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Your Name *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Email Address *</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Country</label>
              <input
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Inquiry Topic</label>
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
              >
                <option>Editorial & Story Inquiry</option>
                <option>Employer & Career Comeback Partnership</option>
                <option>Free Learning Hub Trainer / Topic</option>
                <option>Live Sessions & Wellness Collaboration</option>
                <option>Marketplace & Order Support</option>
                <option>General Feedback</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">Message *</label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Write your message to Mamata Pinapaty and the ReSlay Life team..."
              className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-[#FBF8F3] text-sm"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#C2185B] text-white hover:bg-[#9D174D]"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
