import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'reslay-store.json');

interface PersistedState {
  contributions: any[];
  photoSubmissions: any[];
  dailyThoughts: any[];
  jobSubmissions: any[];
  jobApplications: any[];
  customTrainings: any[];
  enrollments: any[];
  liveRegistrations: any[];
  orders: any[];
  communityMembers: any[];
  contactMessages: any[];
  emailLogs: any[];
}

const DEFAULT_STATE: PersistedState = {
  contributions: [
    {
      id: 'contrib-sample-1',
      displayName: 'Nadia Al-Mansoor',
      email: 'nadia@example.com',
      country: 'United Arab Emirates',
      type: 'Career Comeback Experience',
      title: 'How Volunteering at My Children’s Library Led Me Back Into UX Research',
      content:
        'When I stepped out of corporate design for five years, I stayed curious by redesigning community reading guides and listening closely to parents. Those small projects became my strongest portfolio case study.',
      mediaUrl: '',
      socialProfile: '@nadia_ux',
      consentToPublish: true,
      ownershipConfirmed: true,
      status: 'Under Review',
      createdAt: '2026-11-28T10:15:00Z',
      updatedAt: '2026-11-29T09:00:00Z',
    },
    {
      id: 'contrib-sample-2',
      displayName: 'Beatriz Oliveira',
      email: 'beatriz@example.com',
      country: 'Portugal',
      type: 'Motivational Slogan',
      title: 'Gentle Courage Every Morning',
      content: 'You do not have to see the whole staircase—just trust the woman taking today’s single step.',
      mediaUrl: '',
      socialProfile: '',
      consentToPublish: true,
      ownershipConfirmed: true,
      status: 'Changes Requested',
      editorialNote: 'Beautiful thought! Please confirm whether you would like your city included in the byline.',
      createdAt: '2026-11-25T14:20:00Z',
      updatedAt: '2026-11-27T11:30:00Z',
    },
  ],
  photoSubmissions: [],
  dailyThoughts: [],
  jobSubmissions: [
    {
      id: 'job-pending-1',
      companyName: 'BrightBridge Remote Ops',
      officialWebsite: 'https://brightbridge.example.com',
      title: 'Customer Success & Onboarding Mentor',
      description: 'Remote onboarding mentor guiding small business teams with 4-day flexible workweeks.',
      requiredSkills: ['Communication', 'Onboarding', 'CRM'],
      experience: '2+ years',
      location: 'Remote',
      employmentType: 'Work from Home',
      industry: 'SaaS Operations',
      salaryRange: '$54,000 – $65,000 / yr',
      deadline: 'January 20, 2027',
      applicationLink: 'https://brightbridge.example.com/jobs',
      employerContact: 'hr@brightbridge.example.com',
      verifiedEmployer: false,
      status: 'Pending Review',
      createdAt: '2026-11-30',
    },
  ],
  jobApplications: [],
  customTrainings: [],
  enrollments: [],
  liveRegistrations: [],
  orders: [],
  communityMembers: [],
  contactMessages: [],
  emailLogs: [
    {
      id: 'mail-init-1',
      recipient: 'nadia@example.com',
      subject: 'ReSlay Life: Your contribution has been received for editorial review',
      trigger: 'Contribution Submitted',
      sentAt: '2026-11-28T10:15:02Z',
    },
  ],
};

function ensureStore(): PersistedState {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(STORE_PATH, JSON.stringify(DEFAULT_STATE, null, 2), 'utf-8');
    return structuredClone(DEFAULT_STATE);
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveStore(state: PersistedState): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(state, null, 2), 'utf-8');
}

function appendEmailLog(state: PersistedState, recipient: string, subject: string, trigger: string) {
  state.emailLogs.unshift({
    id: `mail-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    recipient,
    subject,
    trigger,
    sentAt: new Date().toISOString(),
  });
  state.emailLogs = state.emailLogs.slice(0, 50);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/state', (_req, res) => {
    const state = ensureStore();
    res.json(state);
  });

  app.post('/api/contributions', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const status = body.asDraft ? 'Draft' : 'Submitted';
    const record = {
      id: body.id || `contrib-${Date.now()}`,
      displayName: String(body.displayName || '').trim(),
      email: String(body.email || '').trim(),
      country: String(body.country || '').trim(),
      type: body.type || 'Personal Story',
      title: String(body.title || '').trim(),
      content: String(body.content || '').trim(),
      mediaUrl: String(body.mediaUrl || '').trim(),
      socialProfile: String(body.socialProfile || '').trim(),
      consentToPublish: Boolean(body.consentToPublish),
      ownershipConfirmed: Boolean(body.ownershipConfirmed),
      status,
      editorialNote: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const existingIdx = state.contributions.findIndex((c) => c.id === record.id);
    if (existingIdx >= 0) {
      state.contributions[existingIdx] = { ...state.contributions[existingIdx], ...record };
    } else {
      state.contributions.unshift(record);
    }

    if (status === 'Submitted' && record.email) {
      appendEmailLog(
        state,
        record.email,
        `ReSlay Life: We received "${record.title}" for editorial review`,
        'Contribution Received'
      );
    }

    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.patch('/api/contributions/:id', (req, res) => {
    const state = ensureStore();
    const idx = state.contributions.findIndex((c) => c.id === req.params.id);
    if (idx < 0) {
      res.status(404).json({ error: 'Contribution not found' });
      return;
    }
    const prev = state.contributions[idx];
    const nextStatus = req.body.status || prev.status;
    const updated = {
      ...prev,
      ...req.body,
      status: nextStatus,
      updatedAt: new Date().toISOString(),
    };
    state.contributions[idx] = updated;

    if (req.body.status && req.body.status !== prev.status && updated.email) {
      if (nextStatus === 'Approved' || nextStatus === 'Published' || nextStatus === 'Changes Requested') {
        appendEmailLog(
          state,
          updated.email,
          `ReSlay Life Editorial Update: "${updated.title}" is now ${nextStatus}`,
          `Contribution ${nextStatus}`
        );
      }
    }

    if (req.body.editOrRemovalRequest) {
      appendEmailLog(
        state,
        'editorial@reslaylife.org',
        `Edit/Removal Request for "${updated.title}" from ${updated.displayName}`,
        'Contributor Edit/Removal Request'
      );
    }

    saveStore(state);
    res.json({ record: updated, state });
  });

  app.post('/api/photos', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const record = {
      id: `photo-sub-${Date.now()}`,
      title: String(body.title || 'Community Moment').trim(),
      caption: String(body.caption || '').trim(),
      theme: String(body.theme || 'New Beginnings'),
      photographer: String(body.photographer || 'Community Contributor').trim(),
      country: String(body.country || 'Global').trim(),
      image: String(body.image || '').trim(),
      palette: body.palette || 'magenta',
      likes: 0,
      status: 'Submitted',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    state.photoSubmissions.unshift(record);
    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.patch('/api/photos/:id/moderate', (req, res) => {
    const state = ensureStore();
    const idx = state.photoSubmissions.findIndex((p) => p.id === req.params.id);
    if (idx < 0) {
      res.status(404).json({ error: 'Photo submission not found' });
      return;
    }
    state.photoSubmissions[idx].status = req.body.status || 'Approved';
    saveStore(state);
    res.json({ record: state.photoSubmissions[idx], state });
  });

  app.post('/api/inspiration', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const isEditor = Boolean(body.publishImmediately);
    const record = {
      id: `quote-sub-${Date.now()}`,
      kind: body.kind || 'Positive Thought of the Day',
      message: String(body.message || '').trim(),
      author: String(body.author || 'Community Member').trim(),
      dateLabel: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      palette: body.palette || 'magenta',
      status: isEditor ? 'Published' : 'Submitted',
    };
    state.dailyThoughts.unshift(record);
    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.patch('/api/inspiration/:id', (req, res) => {
    const state = ensureStore();
    const idx = state.dailyThoughts.findIndex((q) => q.id === req.params.id);
    if (idx < 0) {
      res.status(404).json({ error: 'Inspiration card not found' });
      return;
    }
    state.dailyThoughts[idx] = { ...state.dailyThoughts[idx], ...req.body };
    saveStore(state);
    res.json({ record: state.dailyThoughts[idx], state });
  });

  app.post('/api/jobs', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const record = {
      id: `job-sub-${Date.now()}`,
      companyName: String(body.companyName || '').trim(),
      companyLogo: String(body.companyLogo || '').trim(),
      officialWebsite: String(body.officialWebsite || '').trim(),
      title: String(body.title || '').trim(),
      description: String(body.description || '').trim(),
      requiredSkills: Array.isArray(body.requiredSkills)
        ? body.requiredSkills
        : String(body.requiredSkills || '')
            .split(',')
            .map((s: string) => s.trim())
            .filter(Boolean),
      experience: String(body.experience || '').trim(),
      location: String(body.location || '').trim(),
      employmentType: body.employmentType || 'Remote',
      industry: String(body.industry || 'General').trim(),
      salaryRange: String(body.salaryRange || 'Competitive').trim(),
      deadline: String(body.deadline || '').trim(),
      applicationLink: String(body.applicationLink || '').trim(),
      employerContact: String(body.employerContact || '').trim(),
      verifiedEmployer: false,
      status: 'Pending Review',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    state.jobSubmissions.unshift(record);
    if (record.employerContact) {
      appendEmailLog(
        state,
        record.employerContact,
        `ReSlay Career Comeback: "${record.title}" queued for employer verification`,
        'Job Submission Received'
      );
    }
    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.patch('/api/jobs/:id/moderate', (req, res) => {
    const state = ensureStore();
    const idx = state.jobSubmissions.findIndex((j) => j.id === req.params.id);
    if (idx < 0) {
      res.status(404).json({ error: 'Job submission not found' });
      return;
    }
    state.jobSubmissions[idx] = {
      ...state.jobSubmissions[idx],
      status: req.body.status ?? state.jobSubmissions[idx].status,
      verifiedEmployer:
        req.body.verifiedEmployer !== undefined
          ? Boolean(req.body.verifiedEmployer)
          : state.jobSubmissions[idx].verifiedEmployer,
    };
    saveStore(state);
    res.json({ record: state.jobSubmissions[idx], state });
  });

  app.post('/api/jobs/apply', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const record = {
      id: `app-${Date.now()}`,
      jobId: body.jobId,
      jobTitle: body.jobTitle,
      companyName: body.companyName,
      applicantName: String(body.applicantName || '').trim(),
      applicantEmail: String(body.applicantEmail || '').trim(),
      note: String(body.note || '').trim(),
      submittedAt: new Date().toISOString(),
    };
    state.jobApplications.unshift(record);
    if (record.applicantEmail) {
      appendEmailLog(
        state,
        record.applicantEmail,
        `Application sent for ${record.jobTitle} at ${record.companyName}`,
        'Career Application Confirmation'
      );
    }
    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.post('/api/trainings', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const seats = Number(body.totalSeats || 100);
    const record = {
      id: `train-custom-${Date.now()}`,
      title: String(body.title || '').trim(),
      topic: String(body.topic || 'Emerging Skills').trim(),
      trainerName: String(body.trainerName || '').trim(),
      trainerBio: String(body.trainerBio || 'Industry Educator').trim(),
      trainerInitials: String(body.trainerName || 'RL')
        .split(' ')
        .map((p: string) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
      trainerColor: '#5B21B6',
      description: String(body.description || '').trim(),
      skillsCovered: String(body.skillsCovered || '')
        .split(',')
        .map((s: string) => s.trim())
        .filter(Boolean),
      date: String(body.date || 'January 22, 2027').trim(),
      time: String(body.time || '11:00 AM').trim(),
      timezone: String(body.timezone || 'EST').trim(),
      duration: String(body.duration || '90 minutes').trim(),
      totalSeats: seats,
      seatsAvailable: seats,
      registrationDeadline: String(body.registrationDeadline || 'January 20, 2027').trim(),
      platform: 'Zoom Live Interactive',
      zoomLink: `https://zoom.us/j/reslay-${Date.now().toString().slice(-6)}`,
      certificateEligible: Boolean(body.certificateEligible),
      completionRequirement: body.certificateEligible
        ? String(body.completionRequirement || 'Attend live workshop and submit feedback.')
        : undefined,
      status: 'Upcoming',
    };
    state.customTrainings.unshift(record);
    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.post('/api/trainings/enroll', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const record = {
      id: `enroll-${Date.now()}`,
      trainingId: body.trainingId,
      trainingTitle: body.trainingTitle,
      participantName: String(body.participantName || '').trim(),
      email: String(body.email || '').trim(),
      country: String(body.country || '').trim(),
      background: String(body.background || '').trim(),
      interests: String(body.interests || '').trim(),
      zoomLink: body.zoomLink || 'https://zoom.us/j/reslay-learning',
      reminder24hScheduled: true,
      reminder1hScheduled: true,
      attended: false,
      certificateIssued: false,
      enrolledAt: new Date().toISOString(),
    };
    state.enrollments.unshift(record);
    if (record.email) {
      appendEmailLog(
        state,
        record.email,
        `Confirmed: "${record.trainingTitle}" + Zoom Link & 24h/1h Reminders`,
        'Learning Hub Enrollment'
      );
    }
    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.patch('/api/enrollments/:id', (req, res) => {
    const state = ensureStore();
    const idx = state.enrollments.findIndex((e) => e.id === req.params.id);
    if (idx < 0) {
      res.status(404).json({ error: 'Enrollment not found' });
      return;
    }
    state.enrollments[idx] = { ...state.enrollments[idx], ...req.body };
    saveStore(state);
    res.json({ record: state.enrollments[idx], state });
  });

  app.post('/api/live-sessions/register', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const record = {
      id: `live-reg-${Date.now()}`,
      sessionId: body.sessionId,
      sessionTitle: body.sessionTitle,
      name: String(body.name || '').trim(),
      email: String(body.email || '').trim(),
      registeredAt: new Date().toISOString(),
    };
    state.liveRegistrations.unshift(record);
    if (record.email) {
      appendEmailLog(
        state,
        record.email,
        `ReSlay Live Confirmation: Zoom link for "${record.sessionTitle}"`,
        'Live Session Registration'
      );
    }
    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.post('/api/orders', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const record = {
      id: `RSL-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: String(body.customerName || '').trim(),
      customerEmail: String(body.customerEmail || '').trim(),
      shippingAddress: String(body.shippingAddress || '').trim(),
      items: body.items || [],
      total: Number(body.total || 0),
      createdAt: new Date().toISOString(),
    };
    state.orders.unshift(record);
    if (record.customerEmail) {
      appendEmailLog(
        state,
        record.customerEmail,
        `ReSlay Shop Order ${record.id} Confirmed ($${record.total.toFixed(2)})`,
        'Marketplace Order Confirmation'
      );
    }
    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.post('/api/community/join', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const record = {
      id: `member-${Date.now()}`,
      name: String(body.name || '').trim(),
      email: String(body.email || '').trim(),
      country: String(body.country || '').trim(),
      interests: Array.isArray(body.interests) ? body.interests : [],
      joinedAt: new Date().toISOString(),
    };
    state.communityMembers.unshift(record);
    if (record.email) {
      appendEmailLog(
        state,
        record.email,
        'Welcome to ReSlay Life — Because Her Story Isn’t Over Yet',
        'Community Membership Welcome'
      );
    }
    saveStore(state);
    res.status(201).json({ record, state });
  });

  app.post('/api/contact', (req, res) => {
    const state = ensureStore();
    const body = req.body || {};
    const record = {
      id: `contact-${Date.now()}`,
      name: String(body.name || '').trim(),
      email: String(body.email || '').trim(),
      country: String(body.country || '').trim(),
      topic: String(body.topic || 'General Inquiry').trim(),
      message: String(body.message || '').trim(),
      createdAt: new Date().toISOString(),
    };
    state.contactMessages.unshift(record);
    if (record.email) {
      appendEmailLog(
        state,
        record.email,
        `ReSlay Life: We received your message regarding "${record.topic}"`,
        'Contact Us Auto-Reply'
      );
    }
    saveStore(state);
    res.status(201).json({ record, state });
  });

  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(path.join(__dirname, 'dist'));
  if (isProd) {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ReSlay Life server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start ReSlay Life server:', err);
  process.exit(1);
});
