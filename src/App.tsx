import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, Sparkles } from 'lucide-react';
import type {
  CartItem,
  CommunityMember,
  ContactMessage,
  Contribution,
  ContributionStatus,
  DailyQuote,
  EmailNotificationLog,
  JobListing,
  LiveSessionRegistration,
  NavSection,
  OrderRecord,
  PhotoItem,
  ShopProduct,
  Story,
  TrainingEnrollment,
  TrainingSession,
  UserAccount,
} from './types/reslay';
import {
  INITIAL_DAILY_QUOTES,
  INITIAL_JOBS,
  INITIAL_LIVE_SESSIONS,
  INITIAL_PHOTOS,
  INITIAL_STORIES,
  INITIAL_TRAININGS,
  INITIAL_VIDEOS,
} from './data/seedData';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { StoriesSection } from './components/StoriesSection';
import { InspirationSection } from './components/InspirationSection';
import { WellnessSection } from './components/WellnessSection';
import {
  CartDrawer,
  JoinCommunityModal,
  SearchModal,
  SignInModal,
} from './components/ModalsAndDrawers';

const MediaGallerySection = lazy(() =>
  import('./components/MediaGallerySection').then((m) => ({ default: m.MediaGallerySection }))
);
const CareersSection = lazy(() =>
  import('./components/CareersSection').then((m) => ({ default: m.CareersSection }))
);
const LearningSection = lazy(() =>
  import('./components/LearningSection').then((m) => ({ default: m.LearningSection }))
);
const LiveSessionsSection = lazy(() =>
  import('./components/LiveSessionsSection').then((m) => ({ default: m.LiveSessionsSection }))
);
const ShopSection = lazy(() =>
  import('./components/ShopSection').then((m) => ({ default: m.ShopSection }))
);
const ContributeSection = lazy(() =>
  import('./components/ContributeSection').then((m) => ({ default: m.ContributeSection }))
);
const EditorsCornerSection = lazy(() =>
  import('./components/EditorsCornerSection').then((m) => ({ default: m.EditorsCornerSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);

const LOCAL_STATE_STORAGE_KEY = 'reslay_life_state_v1';

interface ServerStatePayload {
  contributions: Contribution[];
  photoSubmissions: PhotoItem[];
  dailyThoughts: DailyQuote[];
  jobSubmissions: JobListing[];
  customTrainings: TrainingSession[];
  enrollments: TrainingEnrollment[];
  liveRegistrations: LiveSessionRegistration[];
  orders: OrderRecord[];
  communityMembers: CommunityMember[];
  contactMessages: ContactMessage[];
  emailLogs: EmailNotificationLog[];
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [toast, setToast] = useState<string | null>(null);

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [savedPhotoIds, setSavedPhotoIds] = useState<string[]>([]);
  const [likedPhotoIds, setLikedPhotoIds] = useState<string[]>([]);

  const [serverState, setServerState] = useState<ServerStatePayload>({
    contributions: [],
    photoSubmissions: [],
    dailyThoughts: [],
    jobSubmissions: [],
    customTrainings: [],
    enrollments: [],
    liveRegistrations: [],
    orders: [],
    communityMembers: [],
    contactMessages: [],
    emailLogs: [],
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  useEffect(() => {
    try {
      const cached = localStorage.getItem(LOCAL_STATE_STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as Partial<ServerStatePayload>;
        if (parsed && typeof parsed === 'object') {
          setServerState((prev) => ({ ...prev, ...parsed }));
        }
      }
    } catch {
      // Ignore storage access failures
    }

    fetch('/api/state')
      .then(async (res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) return null;
        return res.json();
      })
      .then((data) => {
        if (data && typeof data === 'object') {
          setServerState(data);
          try {
            localStorage.setItem(LOCAL_STATE_STORAGE_KEY, JSON.stringify(data));
          } catch {
            // Ignore storage quota issues
          }
        }
      })
      .catch(() => {
        // Offline or static preview fallback handled via local cache
      });
  }, []);

  const allStories: Story[] = useMemo(() => {
    const publishedContribs: Story[] = serverState.contributions
      .filter((c) => c.status === 'Published')
      .map((c) => ({
        id: c.id,
        title: c.title,
        authorName: c.displayName,
        country: c.country || 'Global',
        ageGroup: '30s',
        category: c.type === 'Career Comeback Experience' ? 'Career Comeback Stories' : 'Women Who Started Again',
        image: c.mediaUrl || undefined,
        accentColor: '#C2185B',
        publishedAt: new Date(c.updatedAt).toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        readTime: '4 min read',
        verificationLabel: 'Contributor Approved',
        summary: c.content.slice(0, 180) + (c.content.length > 180 ? '...' : ''),
        personalJourney: c.content,
        challengesFaced: 'Shared directly in the contributor’s reflection.',
        turningPoints: 'Choosing to share her voice with the global ReSlay Life community.',
        achievements: 'Published contributor story reviewed by Mamata Pinapaty.',
        lessonsLearned: 'Every honest story opens a window for another woman.',
        messageToWomen: 'Because your story isn’t over yet.',
      }));
    return [...publishedContribs, ...INITIAL_STORIES];
  }, [serverState.contributions]);

  const allPhotos: PhotoItem[] = useMemo(
    () => [...serverState.photoSubmissions, ...INITIAL_PHOTOS],
    [serverState.photoSubmissions]
  );

  const allQuotes: DailyQuote[] = useMemo(
    () => [...serverState.dailyThoughts, ...INITIAL_DAILY_QUOTES],
    [serverState.dailyThoughts]
  );

  const allJobs: JobListing[] = useMemo(
    () => [...serverState.jobSubmissions, ...INITIAL_JOBS],
    [serverState.jobSubmissions]
  );

  const allTrainings: TrainingSession[] = useMemo(
    () => [...serverState.customTrainings, ...INITIAL_TRAININGS],
    [serverState.customTrainings]
  );

  const syncFromResponse = async (res: Response) => {
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      throw new Error(`Request failed with status ${res.status}`);
    }
    const data = await res.json();
    if (data?.state) {
      setServerState(data.state);
      try {
        localStorage.setItem(LOCAL_STATE_STORAGE_KEY, JSON.stringify(data.state));
      } catch {
        // Ignore storage quota issues
      }
    }
    return data;
  };

  const handleSaveContribution = async (payload: any, asDraft: boolean) => {
    const res = await fetch('/api/contributions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, asDraft }),
    });
    await syncFromResponse(res);
    notify(
      asDraft
        ? 'Draft saved safely. You can continue editing anytime.'
        : 'Contribution submitted for editorial review. Automated receipt sent.'
    );
  };

  const handleModerateContribution = async (
    id: string,
    status: ContributionStatus,
    editorialNote?: string
  ) => {
    const res = await fetch(`/api/contributions/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, editorialNote }),
    });
    await syncFromResponse(res);
    notify(`Contribution marked "${status}". Contributor notification logged.`);
  };

  const handleRequestEditOrRemoval = async (id: string, note: string) => {
    const res = await fetch(`/api/contributions/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ editOrRemovalRequest: note }),
    });
    await syncFromResponse(res);
    notify('Edit or removal request sent to Mamata Pinapaty’s editorial desk.');
  };

  const handleSubmitPhoto = async (payload: {
    title: string;
    caption: string;
    theme: string;
    photographer: string;
    country: string;
    image: string;
  }) => {
    const res = await fetch('/api/photos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await syncFromResponse(res);
    notify('Photo submitted for editorial approval before gallery publication.');
  };

  const handleModeratePhoto = async (id: string, status: 'Approved' | 'Declined') => {
    const res = await fetch(`/api/photos/${id}/moderate`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    await syncFromResponse(res);
    notify(`Photo ${status.toLowerCase()}.`);
  };

  const handleSubmitThought = async (
    payload: {
      kind: DailyQuote['kind'];
      message: string;
      author: string;
      palette: DailyQuote['palette'];
    },
    publishImmediately = false
  ) => {
    const res = await fetch('/api/inspiration', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, publishImmediately }),
    });
    await syncFromResponse(res);
    notify(
      publishImmediately
        ? 'Daily Inspiration card published!'
        : 'Positive thought submitted for editorial approval.'
    );
  };

  const handleApproveThought = async (id: string) => {
    const res = await fetch(`/api/inspiration/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Published' }),
    });
    await syncFromResponse(res);
    notify('Community positive thought published to Her Daily Dose!');
  };

  const handlePostJob = async (payload: any) => {
    const res = await fetch('/api/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await syncFromResponse(res);
    notify('Job opportunity submitted for administrator verification before publication.');
  };

  const handleModerateJob = async (
    id: string,
    status: 'Approved' | 'Flagged',
    verifiedEmployer: boolean
  ) => {
    const res = await fetch(`/api/jobs/${id}/moderate`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, verifiedEmployer }),
    });
    await syncFromResponse(res);
    notify(`Job listing updated (${status}${verifiedEmployer ? ' · Verified' : ''}).`);
  };

  const handleApplyJob = async (payload: {
    jobId: string;
    jobTitle: string;
    companyName: string;
    applicantName: string;
    applicantEmail: string;
    note: string;
  }) => {
    const res = await fetch('/api/jobs/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await syncFromResponse(res);
    notify(`Application sent to ${payload.companyName}!`);
  };

  const handleCreateTraining = async (payload: any) => {
    const res = await fetch('/api/trainings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await syncFromResponse(res);
    notify('New ReSlay Learning Hub session published!');
  };

  const handleEnrollTraining = async (payload: {
    trainingId: string;
    trainingTitle: string;
    zoomLink: string;
    participantName: string;
    email: string;
    country: string;
    background: string;
    interests: string;
  }) => {
    const res = await fetch('/api/trainings/enroll', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await syncFromResponse(res);
    notify('Enrolled! Automated confirmation & Zoom details logged.');
    return data.record as TrainingEnrollment;
  };

  const handleUpdateEnrollment = async (
    id: string,
    patch: Partial<TrainingEnrollment>
  ) => {
    const res = await fetch(`/api/enrollments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    await syncFromResponse(res);
  };

  const handleRegisterLive = async (payload: {
    sessionId: string;
    sessionTitle: string;
    name: string;
    email: string;
  }) => {
    const res = await fetch('/api/live-sessions/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await syncFromResponse(res);
    notify(`Registered for "${payload.sessionTitle}". Zoom details sent to ${payload.email}.`);
  };

  const handleAddToCart = (product: ShopProduct) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setRecentlyAddedId(product.id);
    setTimeout(() => setRecentlyAddedId(null), 1600);
    notify(`Added "${product.name}" to your bag.`);
  };

  const handlePlaceOrder = async (payload: {
    customerName: string;
    customerEmail: string;
    shippingAddress: string;
  }) => {
    const items = cart.map((c) => ({
      productId: c.product.id,
      name: c.product.name,
      quantity: c.quantity,
      price: c.product.price,
    }));
    const total = cart.reduce((sum, c) => sum + c.product.price * c.quantity, 0);
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, items, total }),
    });
    const data = await syncFromResponse(res);
    setCart([]);
    notify(`Order ${data.record.id} confirmed!`);
    return data.record as OrderRecord;
  };

  const handleJoinCommunity = async (payload: {
    name: string;
    email: string;
    country: string;
    interests: string[];
  }) => {
    const res = await fetch('/api/community/join', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await syncFromResponse(res);
    notify(`Welcome to ReSlay Life, ${payload.name}!`);
  };

  const handleSubmitContact = async (payload: {
    name: string;
    email: string;
    country: string;
    topic: string;
    message: string;
  }) => {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    await syncFromResponse(res);
    notify('Message received! Mamata Pinapaty’s editorial desk has logged your inquiry.');
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-stone-900 overflow-x-hidden">
      <HeaderNav
        activeSection={activeSection}
        onNavigate={setActiveSection}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenJoin={() => setJoinOpen(true)}
        onOpenSignIn={() => setSignInOpen(true)}
        currentUser={currentUser}
        onSignOut={() => {
          setCurrentUser(null);
          notify('Signed out of ReSlay Life.');
        }}
      />

      <main className="flex-1">
        {activeSection === 'home' && (
          <>
            <HeroSection onNavigate={setActiveSection} />

            <StoriesSection
              stories={allStories}
              compactPreview
              onViewAll={() => setActiveSection('stories')}
              onNotify={notify}
            />

            <div className="bg-white/70 border-y border-stone-200/80">
              <InspirationSection
                quotes={allQuotes}
                compactPreview
                onViewAll={() => setActiveSection('inspiration')}
                onSubmitThought={(p) => handleSubmitThought(p, false)}
                onNotify={notify}
              />
            </div>

            {/* Career Comeback + Free Learning Hub Spotlight */}
            <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="p-8 rounded-2xl bg-gradient-to-br from-[#F5F3FF] to-white border border-[#DDD6FE] flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#5B21B6]">
                      Career Comeback Portal
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mt-2">
                      Your Career Break Is Not the End of Your Career.
                    </h2>
                    <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                      Discover {allJobs.filter((j) => j.status === 'Approved').length} vetted returnships, remote leadership openings, and flexible roles screened by our editorial team.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveSection('careers')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#5B21B6] text-white hover:bg-[#4C1D95]"
                    >
                      Explore Career Opportunities
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-8 rounded-2xl bg-gradient-to-br from-[#F0FDFA] to-white border border-[#99F6E4] flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
                      ReSlay Learning Hub & Live Sessions
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mt-2">
                      Learn Today. Lead Tomorrow.
                    </h2>
                    <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                      Enroll free in monthly workshops on Generative AI, Google AI Studio, Canva, Shopify, data analytics, and moderated sisterhood circles.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveSection('learning')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#0D9488] text-white hover:bg-[#0F766E]"
                    >
                      Browse Free Courses
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSection('live')}
                      className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-stone-300 bg-white text-stone-800 hover:bg-stone-50"
                    >
                      Monthly Live Calendar
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <div className="bg-white/60 border-y border-stone-200/80">
              <WellnessSection
                compactPreview
                onViewAll={() => setActiveSection('wellness')}
              />
            </div>

            {/* Founder's Invitation & Contact Callout */}
            <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
              <div className="rounded-2xl bg-[#23103A] text-white p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-[2px] bg-gradient-to-br from-[#F59E0B] to-[#C2185B] shrink-0">
                    <div className="w-full h-full rounded-[14px] overflow-hidden bg-stone-900">
                      <img
                        src="/assets/aistudio/image_0f52b8f4.png"
                        alt="Mamata Pinapaty"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-[22%_18%] scale-[1.3] origin-[24%_22%]"
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
                      From Founder Mamata Pinapaty
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
                      Somewhere in the World, Another Woman Needs to Hear Your Story.
                    </h2>
                    <p className="text-sm sm:text-base text-stone-200 max-w-2xl leading-relaxed">
                      Whether you want to contribute your journey, collaborate with ReSlay Life, or reach Mamata Pinapaty directly, our doors are always open.
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveSection('contribute')}
                    className="px-5 py-3 rounded-lg text-sm font-semibold bg-[#C2185B] text-white hover:bg-[#AD1457]"
                  >
                    Share Your Story
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSection('contact')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-white text-stone-900 hover:bg-stone-100"
                  >
                    <Mail className="w-4 h-4" />
                    Contact Us
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activeSection === 'stories' && (
          <StoriesSection stories={allStories} onNotify={notify} />
        )}

        <Suspense
          fallback={
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-16 text-center text-sm text-stone-500">
              Loading section...
            </div>
          }
        >
          {activeSection === 'media' && (
            <MediaGallerySection
              photos={allPhotos}
              videos={INITIAL_VIDEOS}
              savedPhotoIds={savedPhotoIds}
              likedPhotoIds={likedPhotoIds}
              onToggleLikePhoto={(id) =>
                setLikedPhotoIds((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                )
              }
              onToggleSavePhoto={(id) => {
                setSavedPhotoIds((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                );
                notify('Updated saved gallery collection.');
              }}
              onSubmitPhoto={handleSubmitPhoto}
              onNotify={notify}
            />
          )}

          {activeSection === 'inspiration' && (
            <InspirationSection
              quotes={allQuotes}
              onSubmitThought={(p) => handleSubmitThought(p, false)}
              onNotify={notify}
            />
          )}

          {activeSection === 'careers' && (
            <CareersSection
              jobs={allJobs}
              savedJobIds={savedJobIds}
              onToggleSaveJob={(id) => {
                setSavedJobIds((prev) =>
                  prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
                );
                notify('Updated saved jobs list.');
              }}
              onPostJob={handlePostJob}
              onApplyJob={handleApplyJob}
              onNotify={notify}
            />
          )}

          {activeSection === 'learning' && (
            <LearningSection
              trainings={allTrainings}
              enrollments={serverState.enrollments}
              onEnroll={handleEnrollTraining}
              onUpdateEnrollment={handleUpdateEnrollment}
              onNotify={notify}
            />
          )}

          {activeSection === 'live' && (
            <LiveSessionsSection
              sessions={INITIAL_LIVE_SESSIONS}
              registrations={serverState.liveRegistrations}
              onRegister={handleRegisterLive}
              onNotify={notify}
            />
          )}

          {activeSection === 'wellness' && <WellnessSection />}

          {activeSection === 'shop' && (
            <ShopSection onAddToCart={handleAddToCart} recentlyAddedId={recentlyAddedId} />
          )}

          {activeSection === 'contribute' && (
            <ContributeSection
              contributions={serverState.contributions}
              onSaveContribution={handleSaveContribution}
              onRequestEditOrRemoval={handleRequestEditOrRemoval}
            />
          )}

          {activeSection === 'editor' && (
            <EditorsCornerSection
              isEditorMode={currentUser?.role === 'editor'}
              onEnableEditorMode={() => {
                setCurrentUser({
                  id: 'editor-mamata',
                  name: 'Mamata Pinapaty',
                  email: 'editorial@reslaylife.org',
                  role: 'editor',
                });
                notify('Signed in as Founder Mamata Pinapaty.');
              }}
              contributions={serverState.contributions}
              photoSubmissions={serverState.photoSubmissions}
              dailyThoughts={allQuotes}
              jobSubmissions={serverState.jobSubmissions}
              enrollments={serverState.enrollments}
              emailLogs={serverState.emailLogs}
              contactMessages={serverState.contactMessages}
              onModerateContribution={handleModerateContribution}
              onModeratePhoto={handleModeratePhoto}
              onPublishDailyQuote={(p) => handleSubmitThought(p, true)}
              onApproveThought={handleApproveThought}
              onModerateJob={handleModerateJob}
              onCreateTraining={handleCreateTraining}
              onUpdateEnrollment={handleUpdateEnrollment}
            />
          )}

          {activeSection === 'contact' && (
            <ContactSection onSubmitContact={handleSubmitContact} />
          )}
        </Suspense>
      </main>

      <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5 text-white">
              <Sparkles className="w-5 h-5 text-[#F59E0B]" />
              <span className="font-serif text-2xl font-bold">ReSlay Life</span>
            </div>
            <p className="text-sm font-medium text-amber-300">
              Rediscover. Reinvent. Rise.
            </p>
            <p className="font-serif italic text-base text-stone-200">
              “Because Her Story Isn’t Over Yet.”
            </p>
            <p className="text-xs text-stone-400">
              Founder: <strong className="text-stone-200">Mamata Pinapaty</strong>
            </p>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-2 text-xs">
            {[
              { id: 'stories', label: 'Her Stories' },
              { id: 'media', label: 'Photos & Videos' },
              { id: 'inspiration', label: 'Daily Inspiration' },
              { id: 'careers', label: 'Career Comeback' },
              { id: 'learning', label: 'ReSlay Learning Hub' },
              { id: 'live', label: 'Live Sessions' },
              { id: 'wellness', label: 'Her Peace Wellness' },
              { id: 'shop', label: 'ReSlay Shop' },
              { id: 'contribute', label: 'Contribute' },
              { id: 'editor', label: "Editor's Corner" },
              { id: 'contact', label: 'Contact Us' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveSection(item.id as NavSection);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left py-1 text-stone-400 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-widest text-stone-400 font-semibold">
              Community & Reach Out
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setJoinOpen(true)}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#C2185B] text-white hover:bg-[#AD1457]"
              >
                Join Our Community
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveSection('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-lg text-xs font-semibold border border-stone-700 text-stone-200 hover:bg-stone-800"
              >
                Contact Us
              </button>
            </div>
            <p className="text-xs text-stone-500 pt-2">
              © {new Date().getFullYear()} ReSlay Life. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        stories={allStories}
        jobs={allJobs}
        trainings={allTrainings}
        onNavigate={(s) => {
          setActiveSection(s);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={(id, delta) => {
          setCart((prev) =>
            prev
              .map((item) =>
                item.product.id === id
                  ? { ...item, quantity: item.quantity + delta }
                  : item
              )
              .filter((item) => item.quantity > 0)
          );
        }}
        onRemoveItem={(id) =>
          setCart((prev) => prev.filter((item) => item.product.id !== id))
        }
        onPlaceOrder={handlePlaceOrder}
      />

      <JoinCommunityModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        onJoin={handleJoinCommunity}
      />

      <SignInModal
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        onSignIn={(account) => {
          setCurrentUser(account);
          notify(`Signed in as ${account.name}.`);
        }}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-stone-900 text-white px-4 py-3 rounded-xl shadow-xl border border-stone-700 flex items-center gap-2.5 text-xs font-medium"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
