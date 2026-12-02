import type {
  DailyQuote,
  JobListing,
  LiveSession,
  NavSection,
  PhotoItem,
  PillarKey,
  ShopProduct,
  Story,
  TrainingSession,
  VideoItem,
  WellnessResource,
} from '../types/reslay';

export const ANNOUNCEMENTS: string[] = [
  'Because Her Story Isn’t Over Yet — Founded by Mamata Pinapaty.',
  "It's Never Too Late to Begin Again.",
  'Empowered Women Empower Women.',
  'Your Comeback Begins Today.',
  'Your Story Deserves to Be Heard.',
  'Invest in Yourself. You Are Worth It.',
];

export const HERO_BANNERS = [
  {
    id: 1,
    kicker: 'Global Women’s Movement',
    title: 'She Faced the Storm. She Found Her Strength. She Rose Again.',
    subheadline: 'Her Story. Her Strength. Her Victory.',
    description:
      'Every woman has a story. Every challenge carries a lesson. Every new beginning holds a possibility. ReSlay Life is your space to rediscover yourself, reinvent your journey and rise stronger.',
    accent: '#C2185B',
    image: '/src/assets/images/hero_women_empowerment_1796168728939.jpg',
  },
  {
    id: 2,
    kicker: 'Career Comeback Portal',
    title: 'Your Career Break Is Not Your Career End.',
    subheadline: 'Returnships, remote roles & flexible pathways.',
    description:
      'Explore verified career restart opportunities, flexible consulting roles, and returnship programs built for women re-entering the workforce with confidence.',
    accent: '#5B21B6',
    image: '/src/assets/images/story_career_comeback_1796168729053.jpg',
  },
  {
    id: 3,
    kicker: 'ReSlay Learning Hub',
    title: 'Learn Today. Lead Tomorrow.',
    subheadline: 'Free monthly workshops in AI, digital skills & leadership.',
    description:
      'Develop relevant skills for today’s evolving workplace through live instructor-led training in generative AI, design, analytics, and entrepreneurship.',
    accent: '#0D9488',
    image: '/src/assets/images/story_entrepreneur_leadership_1796168729734.jpg',
  },
  {
    id: 4,
    kicker: 'Her Peace & Well-Being',
    title: 'A Healthy Woman. A Powerful Woman.',
    subheadline: 'Mindful resilience, physical vitality & emotional balance.',
    description:
      'Nurture your mental, emotional, and physical well-being with guided breathwork, preventive health education, and restorative conversations.',
    accent: '#059669',
    image: '/src/assets/images/gallery_wellness_mindfulness_1796168730354.jpg',
  },
  {
    id: 5,
    kicker: 'Community Voices',
    title: 'Your Story Could Inspire Another Woman.',
    subheadline: 'Share your journey with women around the world.',
    description:
      'Become a contributor to ReSlay Life. Submit personal essays, career comeback reflections, photographs, or daily affirmations reviewed with care by our editorial desk.',
    accent: '#EA580C',
    image: '/src/assets/images/gallery_community_sisterhood_1796168730818.jpg',
  },
];

export const PILLARS: {
  key: PillarKey;
  targetSection: NavSection;
  color: string;
  summary: string;
}[] = [
  {
    key: 'Inspire',
    targetSection: 'stories',
    color: '#C2185B',
    summary: 'Real comeback stories, courage portraits, and voices of women rising worldwide.',
  },
  {
    key: 'Educate',
    targetSection: 'learning',
    color: '#0D9488',
    summary: 'Free live workshops in Generative AI, digital tools, design, and leadership.',
  },
  {
    key: 'Empower',
    targetSection: 'careers',
    color: '#5B21B6',
    summary: 'Verified returnships, remote leadership openings, and flexible career pathways.',
  },
  {
    key: 'Connect',
    targetSection: 'live',
    color: '#EA580C',
    summary: 'Monthly sisterhood circles, moderated live sessions, and meaningful dialogue.',
  },
  {
    key: 'Heal',
    targetSection: 'wellness',
    color: '#059669',
    summary: 'Guided breathwork, preventive nutrition, sleep rituals, and emotional resilience.',
  },
  {
    key: 'Transform',
    targetSection: 'contribute',
    color: '#D97706',
    summary: 'Share your lessons, photographs, and affirmations to light another woman’s path.',
  },
];

export const STORY_CATEGORIES: string[] = [
  'All Categories',
  'Career Comeback Stories',
  'Women Who Started Again',
  'Emotional Resilience',
  'Leadership & Entrepreneurship',
  'Wellness & Healing',
  'Sisterhood & Community',
];

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story-1',
    title: 'Returning to Product Architecture After Seven Years Away From Tech',
    authorName: 'Ananya Deshmukh',
    country: 'India',
    ageGroup: '40s',
    category: 'Career Comeback Stories',
    image: '/src/assets/images/story_career_comeback_1796168729053.jpg',
    accentColor: '#5B21B6',
    publishedAt: 'November 18, 2026',
    readTime: '6 min read',
    verificationLabel: 'Sample Editorial Story',
    summary:
      'After stepping away to care for aging parents and raise two children, Ananya rebuilt her engineering confidence through structured returnships and open-source mentoring.',
    personalJourney:
      'For seven years, my days revolved around hospital appointments, school projects, and quiet nights wondering if the technology world had moved permanently beyond my reach. When I finally opened a laptop again, the fear was louder than my resume gap. Instead of hiding those seven years, I began translating caregiving logistics into systems thinking—coordination, resilience under ambiguity, and empathetic communication.',
    challengesFaced:
      'Automated screening systems filtered out my gap before a human ever read my portfolio, and self-doubt crept in after my first three technical interviews.',
    turningPoints:
      'Joining a structured 16-week returnship cohort paired me with women who treated my life experience as leadership maturity rather than lost time.',
    achievements:
      'Promoted to Staff Systems Architect within 18 months of re-entry and now mentors 24 returning mothers each year.',
    lessonsLearned:
      'You did not lose your mind during your career break—you expanded your perspective. Skill refreshes take months; character takes years.',
    messageToWomen:
      'Do not apologize for the chapters that made you whole. Apply anyway, speak clearly, and bring your lived wisdom into the room.',
    relatedVideoTitle: 'Rebuilding Technical Confidence After a Multi-Year Break',
  },
  {
    id: 'story-2',
    title: 'From Kitchen Table Sketches to Leading an Ethical Textile Collective',
    authorName: 'Elena Vance-Moretti',
    country: 'Italy',
    ageGroup: '50s',
    category: 'Leadership & Entrepreneurship',
    image: '/src/assets/images/story_entrepreneur_leadership_1796168729734.jpg',
    accentColor: '#C2185B',
    publishedAt: 'November 12, 2026',
    readTime: '5 min read',
    verificationLabel: 'Sample Editorial Story',
    summary:
      'At age 52, Elena turned her small botanical dye experiments into a thriving cooperative employing 19 rural women artisans.',
    personalJourney:
      'When my regional retail role disappeared during restructuring, everyone assumed I would quietly wind down toward retirement. Instead, I opened the notebook of natural indigo and marigold dye formulas I had kept for twenty years and invited three neighborhood seamstresses to prototype our first capsule collection.',
    challengesFaced:
      'Navigating export compliance, small-batch financing, and digital storefronts without prior e-commerce experience.',
    turningPoints:
      'Attending a community digital-commerce workshop taught me how to tell our artisans’ stories directly to conscious buyers around the world.',
    achievements:
      'Built a profitable zero-waste cooperative supplying boutiques across Europe and North America while offering flexible hours for mothers.',
    lessonsLearned:
      'Starting at fifty is not starting late—it is starting with clarity about what truly matters and who you refuse to become.',
    messageToWomen:
      'Age is your unfair advantage: you finally know your voice and no longer waste energy shrinking to fit.',
    relatedVideoTitle: 'Designing Purpose-Led Ventures With Sisterhood Economics',
  },
  {
    id: 'story-3',
    title: 'Learning to Exhale: Reclaiming Joy After Burnout and Silent Grief',
    authorName: 'Dr. Mei-Ling Chen',
    country: 'Singapore',
    ageGroup: '30s',
    category: 'Emotional Resilience',
    image: '/src/assets/images/gallery_wellness_mindfulness_1796168730354.jpg',
    accentColor: '#059669',
    publishedAt: 'November 5, 2026',
    readTime: '5 min read',
    verificationLabel: 'Sample Editorial Story',
    summary:
      'A high-achieving hospital clinician shares how grief forced her to redefine strength—from relentless endurance to tender boundaries.',
    personalJourney:
      'For a decade I wore exhaustion like a badge of honor. Only when my health forced me to pause did I realize that survival mode had quietly stolen my ability to feel present with the people I loved.',
    challengesFaced:
      'Breaking deeply ingrained guilt whenever I rested or declined extra committee obligations.',
    turningPoints:
      'Ten slow breaths each morning before checking messages, paired with honest sisterhood conversations where perfection was left at the door.',
    achievements:
      'Founded a hospital peer-care sanctuary now adopted across four clinics and coaches women physicians on sustainable boundaries.',
    lessonsLearned:
      'Rest is not a reward for finishing everything on your list—it is the foundation that keeps your spirit intact.',
    messageToWomen:
      'Protect your peace as fiercely as you protect the people you love.',
  },
  {
    id: 'story-4',
    title: 'Moving Countries at 44 and Discovering a New Calling in Community Education',
    authorName: 'Sofia Mendoza-Rios',
    country: 'Canada',
    ageGroup: '40s',
    category: 'Women Who Started Again',
    image: '/src/assets/images/hero_women_empowerment_1796168728939.jpg',
    accentColor: '#EA580C',
    publishedAt: 'October 29, 2026',
    readTime: '6 min read',
    verificationLabel: 'Sample Editorial Story',
    summary:
      'Relocating across continents meant re-credentialing from scratch—and unexpectedly building a bilingual digital literacy network for immigrant women.',
    personalJourney:
      'Landing in Toronto with two suitcases and credentials that did not immediately transfer felt humbling. Yet inside a local library workshop, I met twelve other women holding advanced degrees while wondering how to begin again.',
    challengesFaced:
      'Language confidence, unfamiliar hiring etiquette, and isolation during long winter months.',
    turningPoints:
      'Hosting weekly tea-and-resume circles in a community room turned solitary frustration into shared momentum.',
    achievements:
      'Over 140 newcomer women from our weekly circle have landed interviews, apprenticeships, or small-business grants.',
    lessonsLearned:
      'When doors appear locked, build a warm table right outside and invite others to sit beside you.',
    messageToWomen:
      'Starting over in a new place does not erase who you were—it multiplies who you can become.',
  },
  {
    id: 'story-5',
    title: 'Why I Launched a Financial Literacy Circle at Age 62',
    authorName: 'Grace Okafor-Mensah',
    country: 'United Kingdom',
    ageGroup: '60+',
    category: 'Sisterhood & Community',
    image: '/src/assets/images/gallery_community_sisterhood_1796168730818.jpg',
    accentColor: '#D97706',
    publishedAt: 'October 21, 2026',
    readTime: '4 min read',
    verificationLabel: 'Sample Editorial Story',
    summary:
      'After navigating widowhood and unfamiliar estate paperwork, Grace made it her mission to ensure no woman feels intimidated by financial independence.',
    personalJourney:
      'After thirty-four years of marriage, I suddenly had to decode pension statements, property deeds, and investment forms while grieving. I promised myself that once I understood every line, I would teach every woman in my community in plain, shame-free language.',
    challengesFaced:
      'Overcoming financial jargon designed to make ordinary people feel unqualified.',
    turningPoints:
      'Three neighbors asked me to walk them through their monthly budgets over Sunday tea—and word spread across London.',
    achievements:
      'Moderates monthly intergenerational wealth and confidence sessions reaching women from 25 to 75.',
    lessonsLearned:
      'It is never too late to become fluent in your own security and voice.',
    messageToWomen:
      'Ask every question until the numbers make sense to you. Financial clarity is emotional freedom.',
  },
  {
    id: 'story-6',
    title: 'Using Generative AI Tools to Turn Freelance Writing Into an Agency',
    authorName: 'Camille Laurent',
    country: 'France',
    ageGroup: '20s',
    category: 'Wellness & Healing',
    image: '/src/assets/images/shop_empowerment_journal_1796168731456.jpg',
    accentColor: '#0D9488',
    publishedAt: 'October 14, 2026',
    readTime: '5 min read',
    verificationLabel: 'Sample Editorial Story',
    summary:
      'By automating repetitive research workflows and prioritizing deep human storytelling, Camille built a calm 4-day agency week.',
    personalJourney:
      'Early in my twenties I thought working seventy hours was proof of ambition. After panic attacks forced a reset, I rebuilt my studio around ethical AI workflows that handle formatting and admin so my team can focus on craft and rest.',
    challengesFaced:
      'Client expectations of instant availability and fear of adopting unfamiliar technology.',
    turningPoints:
      'Taking a free workshop on prompt architecture freed eight hours every week for creative strategy and recovery.',
    achievements:
      'Now leads a four-woman boutique editorial collective operating sustainably on a four-day workweek.',
    lessonsLearned:
      'Modern tools should give women back their hours—not steal their evenings.',
    messageToWomen:
      'Design a career that respects your nervous system as much as your talent.',
  },
];

export const INITIAL_PHOTOS: PhotoItem[] = [
  {
    id: 'photo-1',
    title: 'Morning Clarity Among Indoor Greens',
    caption: 'Ten mindful breaths among indoor greens to anchor emotional balance.',
    theme: 'Fitness and Wellness',
    photographer: 'Dr. Mei-Ling Chen',
    country: 'Singapore',
    image: '/src/assets/images/gallery_wellness_mindfulness_1796168730354.jpg',
    palette: 'emerald',
    likes: 142,
    status: 'Approved',
    createdAt: '2026-11-20',
  },
  {
    id: 'photo-2',
    title: 'First Desk After Seven Years',
    caption: 'The quiet pride of opening a new notebook on day one of a returnship.',
    theme: 'Professional Success',
    photographer: 'Ananya Deshmukh',
    country: 'India',
    image: '/src/assets/images/story_career_comeback_1796168729053.jpg',
    palette: 'royal',
    likes: 198,
    status: 'Approved',
    createdAt: '2026-11-18',
  },
  {
    id: 'photo-3',
    title: 'Sisters Rising Together',
    caption: 'Laughter and shared lessons after our monthly community circle.',
    theme: 'Women Supporting Women',
    photographer: 'Grace Okafor-Mensah',
    country: 'United Kingdom',
    image: '/src/assets/images/gallery_community_sisterhood_1796168730818.jpg',
    palette: 'magenta',
    likes: 231,
    status: 'Approved',
    createdAt: '2026-11-15',
  },
  {
    id: 'photo-4',
    title: 'Studio Light & Bold Decisions',
    caption: 'Reviewing textile swatches before shipping our cooperative’s first global order.',
    theme: "Women's Achievements",
    photographer: 'Elena Vance-Moretti',
    country: 'Italy',
    image: '/src/assets/images/story_entrepreneur_leadership_1796168729734.jpg',
    palette: 'coral',
    likes: 164,
    status: 'Approved',
    createdAt: '2026-11-11',
  },
  {
    id: 'photo-5',
    title: 'Golden Hour Courage',
    caption: 'Standing tall at the start of a fresh chapter across a new horizon.',
    theme: 'New Beginnings',
    photographer: 'Sofia Mendoza-Rios',
    country: 'Canada',
    image: '/src/assets/images/hero_women_empowerment_1796168728939.jpg',
    palette: 'sunshine',
    likes: 187,
    status: 'Approved',
    createdAt: '2026-11-08',
  },
  {
    id: 'photo-6',
    title: 'Pages of Quiet Reflection',
    caption: 'Evening gratitude journaling with chamomile tea and zero screens.',
    theme: 'Self-Love',
    photographer: 'Camille Laurent',
    country: 'France',
    image: '/src/assets/images/shop_empowerment_journal_1796168731456.jpg',
    palette: 'turquoise',
    likes: 119,
    status: 'Approved',
    createdAt: '2026-11-02',
  },
];

export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'Rebuilding Technical Confidence After a Multi-Year Break',
    speaker: 'Ananya Deshmukh · Staff Systems Architect',
    category: 'Career Comeback',
    duration: '14 min',
    description:
      'Practical steps to reframe caregiving and community leadership on your resume and approach technical interviews calmly.',
    thumbnail: '/src/assets/images/story_career_comeback_1796168729053.jpg',
    accentColor: '#5B21B6',
    highlights: [
      'How to tell your career break story in 60 confident seconds',
      'Targeting returnship programs and skills-first employers',
      'Building a 30-day portfolio sprint without burnout',
    ],
  },
  {
    id: 'vid-2',
    title: 'Designing Purpose-Led Ventures With Sisterhood Economics',
    speaker: 'Elena Vance-Moretti · Cooperative Founder',
    category: 'Leadership & Entrepreneurship',
    duration: '18 min',
    description:
      'Lessons from launching an ethical artisan enterprise at age 52 while keeping community dignity at the center.',
    thumbnail: '/src/assets/images/story_entrepreneur_leadership_1796168729734.jpg',
    accentColor: '#C2185B',
    highlights: [
      'Starting small from home before seeking outside capital',
      'Pricing handmade and consulting work with fair margins',
      'Structuring flexible roles that uplift other women',
    ],
  },
  {
    id: 'vid-3',
    title: 'Five-Minute Nervous System Reset for Busy Caregivers',
    speaker: 'Dr. Mei-Ling Chen · Wellness Educator',
    category: 'Her Peace Wellness',
    duration: '9 min',
    description:
      'A gentle guided breathing and shoulder-release session designed to shift out of chronic stress in five quiet minutes.',
    thumbnail: '/src/assets/images/gallery_wellness_mindfulness_1796168730354.jpg',
    accentColor: '#059669',
    highlights: [
      'Why extended exhales calm cortisol spikes quickly',
      'Setting micro-boundaries between work and family care',
      'Evening wind-down cue for deeper restorative sleep',
    ],
  },
  {
    id: 'vid-4',
    title: 'Because Her Story Isn’t Over Yet — Founder’s Keynote',
    speaker: 'Mamata Pinapaty · Founder, ReSlay Life',
    category: 'Founder’s Address',
    duration: '12 min',
    description:
      'Why ReSlay Life was created as a global home for women rediscovering voice, purpose, skills, and community at every stage.',
    thumbnail: '/src/assets/images/hero_women_empowerment_1796168728939.jpg',
    accentColor: '#EA580C',
    highlights: [
      'Why community storytelling heals isolation across borders',
      'The six pillars connecting inspiration to real opportunity',
      'How to contribute your voice to our global journal',
    ],
  },
];

export const INITIAL_DAILY_QUOTES: DailyQuote[] = [
  {
    id: 'quote-1',
    kind: 'Quote of the Day',
    message:
      'You do not have to rush your blooming. Even the strongest oak began as a quiet seed taking its time underground.',
    author: 'Mamata Pinapaty',
    dateLabel: 'December 1, 2026',
    palette: 'magenta',
    status: 'Published',
  },
  {
    id: 'quote-2',
    kind: 'Daily Affirmation',
    message:
      'My career pause was a chapter of care and growth, never an erasure of my capability. I walk into new rooms with calm authority.',
    author: 'ReSlay Career Circle',
    dateLabel: 'November 30, 2026',
    palette: 'royal',
    status: 'Published',
  },
  {
    id: 'quote-3',
    kind: 'Positive Thought of the Day',
    message:
      'Speak to yourself today with the same tenderness you offer a dear friend who is trying her very best.',
    author: 'Dr. Mei-Ling Chen',
    dateLabel: 'November 29, 2026',
    palette: 'emerald',
    status: 'Published',
  },
  {
    id: 'quote-4',
    kind: 'Motivational Slogan',
    message:
      'She faced the storm, gathered every lesson, and turned her survival into someone else’s survival guide.',
    author: 'ReSlay Editorial Desk',
    dateLabel: 'November 28, 2026',
    palette: 'sunshine',
    status: 'Published',
  },
  {
    id: 'quote-5',
    kind: 'Self-Love Reminder',
    message:
      'Boundaries are not walls against love; they are the trellis that lets your energy grow upward toward the light.',
    author: 'Camille Laurent',
    dateLabel: 'November 27, 2026',
    palette: 'turquoise',
    status: 'Published',
  },
  {
    id: 'quote-6',
    kind: 'Gratitude Message',
    message:
      'Grateful for every woman who held open a door, answered a late-night message, or reminded me that my story isn’t over yet.',
    author: 'Grace Okafor-Mensah',
    dateLabel: 'November 26, 2026',
    palette: 'coral',
    status: 'Published',
  },
];

export const INITIAL_JOBS: JobListing[] = [
  {
    id: 'job-1',
    companyName: 'Meridian Health Digital',
    officialWebsite: 'https://meridianhealth.example.com',
    title: 'Product Operations Returnship (16-Week Paid Cohort)',
    description:
      'Structured re-entry pathway with dedicated mentorship for professionals returning after a 2+ year caregiving or personal break, with full-time conversion options.',
    requiredSkills: ['Project Coordination', 'Cross-Functional Planning', 'Documentation'],
    experience: '3+ years prior experience (any gap welcomed)',
    location: 'Remote (US & Canada)',
    employmentType: 'Returnship',
    industry: 'Healthcare Technology',
    salaryRange: '$78,000 – $92,000 / yr',
    deadline: 'January 30, 2027',
    applicationLink: 'https://meridianhealth.example.com/returnship',
    employerContact: 'talent@meridianhealth.example.com',
    verifiedEmployer: true,
    status: 'Approved',
    createdAt: '2026-11-24',
  },
  {
    id: 'job-2',
    companyName: 'Northstar Learning Collective',
    officialWebsite: 'https://northstarlearning.example.com',
    title: 'Curriculum & AI Literacy Program Coordinator',
    description:
      'Design welcoming workshop guides and coordinate global facilitators for adult learners building modern digital fluency.',
    requiredSkills: ['Curriculum Design', 'Facilitation', 'Google Workspace'],
    experience: '2–5 years',
    location: 'Remote (Global)',
    employmentType: 'Remote',
    industry: 'EdTech',
    salaryRange: '$62,000 – $74,000 / yr',
    deadline: 'February 10, 2027',
    applicationLink: 'https://northstarlearning.example.com/careers',
    employerContact: 'people@northstarlearning.example.com',
    verifiedEmployer: true,
    status: 'Approved',
    createdAt: '2026-11-22',
  },
  {
    id: 'job-3',
    companyName: 'Verdant Finance Studio',
    officialWebsite: 'https://verdantfinance.example.com',
    title: 'Client Advisory & Financial Operations Specialist',
    description:
      'Four-day flexible workweek supporting mission-driven founders with cash-flow modeling, reporting, and quarterly planning.',
    requiredSkills: ['Spreadsheets', 'Client Communication', 'Bookkeeping'],
    experience: '3+ years',
    location: 'London / Hybrid or Remote',
    employmentType: 'Flexible',
    industry: 'Financial Services',
    salaryRange: '$58,000 – $70,000 / yr',
    deadline: 'January 25, 2027',
    applicationLink: 'https://verdantfinance.example.com/apply',
    employerContact: 'careers@verdantfinance.example.com',
    verifiedEmployer: true,
    status: 'Approved',
    createdAt: '2026-11-19',
  },
  {
    id: 'job-4',
    companyName: 'Solstice Commerce Partners',
    officialWebsite: 'https://solsticecommerce.example.com',
    title: 'Shopify Brand & Merchandising Consultant',
    description:
      'Part-time flexible consulting supporting women-owned ethical consumer brands with storefront launches and storytelling.',
    requiredSkills: ['Shopify', 'Canva', 'E-commerce Merchandising'],
    experience: '1–4 years',
    location: 'Work from Home',
    employmentType: 'Work from Home',
    industry: 'E-Commerce',
    salaryRange: '$45 – $60 / hr',
    deadline: 'February 15, 2027',
    applicationLink: 'https://solsticecommerce.example.com/jobs',
    employerContact: 'studio@solsticecommerce.example.com',
    verifiedEmployer: true,
    status: 'Approved',
    createdAt: '2026-11-16',
  },
  {
    id: 'job-5',
    companyName: 'HarborLight Insights',
    officialWebsite: 'https://harborlight.example.com',
    title: 'Junior Data Storyteller & Analytics Restart Fellow',
    description:
      'Career-restart friendly analytics role pairing clear data visualization with stakeholder storytelling across sustainability projects.',
    requiredSkills: ['Data Analysis', 'SQL Basics', 'Presentation Design'],
    experience: '1–3 years or transferable experience',
    location: 'Remote (UK & Europe)',
    employmentType: 'Career Restart',
    industry: 'Data & Sustainability',
    salaryRange: '$55,000 – $66,000 / yr',
    deadline: 'February 20, 2027',
    applicationLink: 'https://harborlight.example.com/fellowship',
    employerContact: 'hiring@harborlight.example.com',
    verifiedEmployer: true,
    status: 'Approved',
    createdAt: '2026-11-12',
  },
];

export const INITIAL_TRAININGS: TrainingSession[] = [
  {
    id: 'train-1',
    title: 'Generative AI & Google AI Studio for Everyday Career Confidence',
    topic: 'Generative AI',
    trainerName: 'Priya Subramanian',
    trainerBio: 'AI Product Educator & Former Engineering Director',
    trainerInitials: 'PS',
    trainerColor: '#5B21B6',
    description:
      'A hands-on, jargon-free workshop showing how to draft stronger resumes, prototype ideas with Google AI Studio, and automate weekly admin tasks.',
    skillsCovered: ['Prompt Clarity', 'Google AI Studio Basics', 'Workflow Automation'],
    date: 'December 12, 2026',
    time: '11:00 AM',
    timezone: 'EST',
    duration: '90 minutes',
    totalSeats: 120,
    seatsAvailable: 34,
    registrationDeadline: 'December 11, 2026',
    platform: 'Zoom Live Interactive',
    zoomLink: 'https://zoom.us/j/reslay-ai-studio',
    certificateEligible: true,
    completionRequirement: 'Attend live session and submit brief workshop reflection.',
    status: 'Upcoming',
  },
  {
    id: 'train-2',
    title: 'Canva Visual Storytelling for Personal Brands & Community Projects',
    topic: 'Digital Design',
    trainerName: 'Elena Vance-Moretti',
    trainerBio: 'Creative Director & Ethical Cooperative Founder',
    trainerInitials: 'EV',
    trainerColor: '#C2185B',
    description:
      'Learn clean typography, warm editorial color pairings, and reusable template systems for portfolios, newsletters, and social advocacy.',
    skillsCovered: ['Canva Brand Kits', 'Editorial Layout', 'Visual Accessibility'],
    date: 'December 16, 2026',
    time: '1:00 PM',
    timezone: 'EST',
    duration: '75 minutes',
    totalSeats: 100,
    seatsAvailable: 28,
    registrationDeadline: 'December 15, 2026',
    platform: 'Zoom Live Interactive',
    zoomLink: 'https://zoom.us/j/reslay-canva-story',
    certificateEligible: true,
    completionRequirement: 'Attend live walkthrough and submit post-session feedback.',
    status: 'Upcoming',
  },
  {
    id: 'train-3',
    title: 'Launch Your Small Business Storefront With Shopify & Clear Storytelling',
    topic: 'Entrepreneurship',
    trainerName: 'Nadia Al-Mansoor',
    trainerBio: 'E-Commerce Strategist & UX Researcher',
    trainerInitials: 'NA',
    trainerColor: '#0D9488',
    description:
      'Step-by-step blueprint covering product photography, trustworthy checkout pages, shipping policies, and ethical customer retention.',
    skillsCovered: ['Shopify Setup', 'Product Copywriting', 'Customer Trust Signals'],
    date: 'December 19, 2026',
    time: '10:30 AM',
    timezone: 'EST',
    duration: '90 minutes',
    totalSeats: 90,
    seatsAvailable: 41,
    registrationDeadline: 'December 18, 2026',
    platform: 'Zoom Live Interactive',
    zoomLink: 'https://zoom.us/j/reslay-shopify-launch',
    certificateEligible: true,
    completionRequirement: 'Complete live storefront checklist and feedback form.',
    status: 'Upcoming',
  },
  {
    id: 'train-4',
    title: 'Data Analytics Essentials: Turning Spreadsheets Into Clear Insights',
    topic: 'Data Analytics',
    trainerName: 'Ananya Deshmukh',
    trainerBio: 'Staff Systems Architect & Returnship Mentor',
    trainerInitials: 'AD',
    trainerColor: '#059669',
    description:
      'Build confidence cleaning messy tables, creating pivot summaries, and presenting numbers clearly in returnship interviews.',
    skillsCovered: ['Spreadsheet Modeling', 'KPI Storytelling', 'Interview Case Studies'],
    date: 'January 9, 2027',
    time: '12:00 PM',
    timezone: 'EST',
    duration: '90 minutes',
    totalSeats: 110,
    seatsAvailable: 56,
    registrationDeadline: 'January 8, 2027',
    platform: 'Zoom Live Interactive',
    zoomLink: 'https://zoom.us/j/reslay-data-insights',
    certificateEligible: true,
    completionRequirement: 'Attend live session and complete feedback survey.',
    status: 'Upcoming',
  },
];

export const INITIAL_LIVE_SESSIONS: LiveSession[] = [
  {
    id: 'live-1',
    category: 'Education – Learn and Grow',
    title: 'Resume & LinkedIn Storytelling After a Career Gap',
    host: 'Mamata Pinapaty & Ananya Deshmukh',
    hostCredentials: 'Founder, ReSlay Life · Staff Systems Architect',
    date: 'December 6, 2026',
    time: '11:00 AM',
    timezone: 'EST',
    dayOfMonth: 6,
    status: 'Upcoming',
    summary:
      'Live interactive clinic on framing caregiving, volunteering, and freelance seasons with clarity and confidence.',
    zoomLink: 'https://zoom.us/j/reslay-live-6',
    moderatedNote: 'Bring a draft headline or two questions for live gentle feedback.',
  },
  {
    id: 'live-2',
    category: 'Friendly Conversations – Let’s Talk',
    title: 'Coffee & Courage: Starting Over in Your 40s, 50s, and Beyond',
    host: 'Elena Vance-Moretti',
    hostCredentials: 'Entrepreneur & ReSlay Community Mentor',
    date: 'December 10, 2026',
    time: '6:30 PM',
    timezone: 'EST',
    dayOfMonth: 10,
    status: 'Newly Announced',
    summary:
      'An open, warm sisterhood tea circle sharing honest stories of reinvention, fears, and unexpected second acts.',
    zoomLink: 'https://zoom.us/j/reslay-live-10',
    moderatedNote: 'Cameras optional; listening with kindness is always welcome.',
  },
  {
    id: 'live-3',
    category: 'Mental and Physical Well-Being – Mind, Body and Soul',
    title: 'Evening Nervous System Reset & Restorative Sleep Rituals',
    host: 'Dr. Mei-Ling Chen',
    hostCredentials: 'Clinician & Mindful Resilience Guide',
    date: 'December 14, 2026',
    time: '7:00 PM',
    timezone: 'EST',
    dayOfMonth: 14,
    status: 'Upcoming',
    summary:
      'Guided breathwork, gentle neck and jaw release, and evidence-based sleep hygiene for women carrying heavy mental loads.',
    zoomLink: 'https://zoom.us/j/reslay-live-14',
    moderatedNote: 'Join from a quiet seat with a warm mug of tea.',
  },
  {
    id: 'live-4',
    category: 'Education – Learn and Grow',
    title: 'Financial Clarity Circle: Investing & Safety Nets for Women',
    host: 'Grace Okafor-Mensah',
    hostCredentials: 'Community Financial Educator',
    date: 'December 20, 2026',
    time: '11:30 AM',
    timezone: 'EST',
    dayOfMonth: 20,
    status: 'Newly Announced',
    summary:
      'Jargon-free walkthrough of emergency funds, retirement catch-up milestones, and negotiating equitable compensation.',
    zoomLink: 'https://zoom.us/j/reslay-live-20',
  },
  {
    id: 'live-5',
    category: 'Friendly Conversations – Let’s Talk',
    title: 'Gratitude & Quiet Wins: Closing the Year With Compassion',
    host: 'Mamata Pinapaty',
    hostCredentials: 'Founder, ReSlay Life',
    date: 'December 28, 2026',
    time: '12:00 PM',
    timezone: 'EST',
    dayOfMonth: 28,
    status: 'Upcoming',
    summary:
      'Reflecting on the small, brave steps each of us took this year and setting gentle intentions for the season ahead.',
    zoomLink: 'https://zoom.us/j/reslay-live-28',
  },
  {
    id: 'live-6',
    category: 'Mental and Physical Well-Being – Mind, Body and Soul',
    title: 'Boundaries Without Guilt: Protecting Your Emotional Energy',
    host: 'Camille Laurent & Dr. Mei-Ling Chen',
    hostCredentials: 'Agency Founder · Wellness Educator',
    date: 'December 2, 2026',
    time: '6:00 PM',
    timezone: 'EST',
    dayOfMonth: 2,
    status: 'Completed',
    summary:
      'Practical scripts and reflective exercises for saying no warmly while honoring your time, health, and focus.',
    zoomLink: 'https://zoom.us/j/reslay-live-2',
  },
];

export const WELLNESS_RESOURCES: WellnessResource[] = [
  {
    id: 'well-1',
    topic: 'Emotional Boundaries',
    title: 'Saying No With Warmth: Setting Emotional Boundaries Without Guilt',
    format: 'Article',
    duration: '5 min read',
    author: 'Dr. Mei-Ling Chen',
    summary:
      'Learn compassionate, clear language to protect your focus and rest without burning bridges or over-explaining.',
    body: [
      'Many women are praised for being endlessly available until exhaustion quietly takes over. Yet every unspoken “yes” given out of guilt borrows energy from the work, rest, and relationships you truly care about.',
      'A healthy boundary is not an accusation—it is clear weather reporting about your capacity. Phrases like “I would love to support this, and my plate is full through Friday—could we revisit next week?” preserve warmth while honoring reality.',
      'Start with one low-stakes pause this week: wait two hours before agreeing to any new commitment, take three slow exhales, and ask whether your future self will thank you for saying yes.',
    ],
  },
  {
    id: 'well-2',
    topic: 'Stress Recovery',
    title: 'The 4-4-6 Exhale Reset for Overwhelmed Afternoons',
    format: 'Guided Breathing',
    duration: '4 min practice',
    author: 'ReSlay Peace Sanctuary',
    summary:
      'Why lengthening your exhale signals physical safety to the nervous system during demanding workdays and caregiving.',
    body: [
      'When your inbox, household responsibilities, and inner critic all speak at once, breathing tends to grow shallow and high in the chest.',
      'By inhaling gently for 4 seconds, pausing softly for 4 seconds, and exhaling steadily for 6 seconds, you activate the body’s parasympathetic calming response within just a few cycles.',
      'Use the interactive pacer beside this guide whenever you transition between meetings, before an interview, or right before sleep.',
    ],
    breathingPattern: { inhale: 4, hold: 4, exhale: 6, rest: 2 },
  },
  {
    id: 'well-3',
    topic: 'Restorative Sleep',
    title: 'A 20-Minute Screen-Free Wind-Down for Deeper Sleep',
    format: 'Guided Relaxation',
    duration: '6 min read',
    author: 'Camille Laurent',
    summary:
      'Simple sensory cues—warm lighting, three-line brain dumps, and gentle stretching—to help a racing mind settle at night.',
    body: [
      'Sleep rarely responds to willpower. When you carry unfinished mental checklists to bed, your mind keeps rehearsing tomorrow instead of resting.',
      'Twenty minutes before sleep, dim overhead lights and write three quick lines on paper: one thing completed today, one concern parked for tomorrow morning, and one small moment of gratitude.',
      'Closing your notebook becomes a physical signal to your nervous system that tonight’s shift is done.',
    ],
  },
  {
    id: 'well-4',
    topic: 'Preventive Vitality',
    title: 'Nourishing Energy Through Steady Mornings & Hydration',
    format: 'Article',
    duration: '4 min read',
    author: 'Dr. Mei-Ling Chen',
    summary:
      'Small, realistic nutrition and movement habits tailored for busy women rebuilding stamina and hormonal balance.',
    body: [
      'Sustainable energy comes less from dramatic detoxes and more from steady morning foundations: water before caffeine, protein alongside fiber, and ten minutes of daylight movement.',
      'Consistency beats intensity every time. A ten-minute walk after lunch steadies afternoon focus far more reliably than an exhausting plan you abandon by Thursday.',
    ],
  },
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'prod-1',
    name: 'ReSlay Comeback & Reflection Hardcover Journal',
    category: 'Journals & Stationery',
    price: 28,
    badge: 'Community Favorite',
    description:
      'Lay-flat linen hardcover journal featuring 180 guided prompts for career reinvention, gratitude, and quiet courage.',
    image: '/src/assets/images/shop_empowerment_journal_1796168731456.jpg',
    accentColor: '#C2185B',
    details: [
      '120gsm archival cream fountain-friendly paper',
      'Weekly reflection & career milestone spreads',
      'Gold-foil embossed ReSlay Life emblem',
    ],
  },
  {
    id: 'prod-2',
    name: 'Her Peace Morning Affirmation Card Deck (52 Cards)',
    category: 'Mindfulness Tools',
    price: 24,
    badge: 'Gift Ready',
    description:
      'Heavyweight botanical-printed affirmation cards crafted to anchor your desk or bedside table with grounded daily encouragement.',
    image: '/src/assets/images/gallery_wellness_mindfulness_1796168730354.jpg',
    accentColor: '#0D9488',
    details: [
      '52 original affirmations from ReSlay mentors',
      'Includes solid beechwood desktop display stand',
      'Printed with soy-based inks on recycled stock',
    ],
  },
  {
    id: 'prod-3',
    name: 'Sisterhood Ceramic Tea Mug & Coaster Set',
    category: 'Wellness Rituals',
    price: 32,
    badge: 'Limited Batch',
    description:
      'Warm stoneware mug inscribed with “Because Her Story Isn’t Over Yet,” paired with a cork-backed botanical coaster.',
    image: '/src/assets/images/gallery_community_sisterhood_1796168730818.jpg',
    accentColor: '#5B21B6',
    details: [
      '12 oz hand-glazed speckled cream ceramic',
      'Dishwasher and microwave safe',
      'Supports free ReSlay Learning Hub scholarships',
    ],
  },
  {
    id: 'prod-4',
    name: 'Rise Stronger Cotton Canvas Editorial Tote',
    category: 'Everyday Carry',
    price: 26,
    badge: 'Ethically Made',
    description:
      'Structured heavyweight organic canvas tote roomy enough for a 15-inch laptop, journal, and daily essentials.',
    image: '/src/assets/images/hero_women_empowerment_1796168728939.jpg',
    accentColor: '#EA580C',
    details: [
      '14 oz Fair-Trade organic cotton canvas',
      'Interior zippered pocket & key clasp',
      'Reinforced shoulder straps for daily commute',
    ],
  },
];
