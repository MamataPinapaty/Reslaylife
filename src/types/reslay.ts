export type NavSection =
  | 'home'
  | 'stories'
  | 'media'
  | 'inspiration'
  | 'careers'
  | 'learning'
  | 'live'
  | 'wellness'
  | 'shop'
  | 'contribute'
  | 'editor'
  | 'contact';

export type PillarKey =
  | 'Inspire'
  | 'Educate'
  | 'Empower'
  | 'Connect'
  | 'Heal'
  | 'Transform';

export type UserRole = 'guest' | 'member' | 'contributor' | 'employer' | 'editor';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  country?: string;
}

export type ContributionStatus =
  | 'Draft'
  | 'Submitted'
  | 'Under Review'
  | 'Approved'
  | 'Published'
  | 'Changes Requested'
  | 'Declined';

export type ContributionType =
  | 'Personal Story'
  | 'Blog'
  | 'Photograph'
  | 'Video'
  | 'Motivational Slogan'
  | 'Positive Phrase'
  | 'Inspirational Quote'
  | 'Career Comeback Experience'
  | 'Personal Achievement'
  | 'Wellness Experience'
  | 'Life Lesson';

export interface Story {
  id: string;
  title: string;
  authorName: string;
  isPseudonym?: boolean;
  country: string;
  ageGroup: '20s' | '30s' | '40s' | '50s' | '60+';
  category: string;
  image?: string;
  accentColor: string;
  publishedAt: string;
  readTime: string;
  verificationLabel: 'Sample Editorial Story' | 'Contributor Approved';
  summary: string;
  personalJourney: string;
  challengesFaced: string;
  turningPoints: string;
  achievements: string;
  lessonsLearned: string;
  messageToWomen: string;
  relatedVideoTitle?: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  caption: string;
  theme: string;
  photographer: string;
  country: string;
  image?: string;
  palette: 'magenta' | 'royal' | 'coral' | 'emerald' | 'turquoise' | 'sunshine';
  likes: number;
  status: 'Approved' | 'Submitted' | 'Declined';
  createdAt: string;
}

export interface VideoItem {
  id: string;
  title: string;
  speaker: string;
  category: string;
  duration: string;
  description: string;
  thumbnail?: string;
  youtubeId?: string;
  accentColor: string;
  highlights: string[];
}

export interface DailyQuote {
  id: string;
  kind:
    | 'Quote of the Day'
    | 'Positive Thought of the Day'
    | 'Daily Affirmation'
    | 'Gratitude Message'
    | 'Motivational Slogan'
    | 'Self-Love Reminder'
    | 'Inspirational Phrase'
    | 'Daily Wellness Tip';
  message: string;
  author: string;
  dateLabel: string;
  palette: 'magenta' | 'royal' | 'sunshine' | 'coral' | 'turquoise' | 'emerald';
  status: 'Published' | 'Submitted';
}

export interface Contribution {
  id: string;
  displayName: string;
  email: string;
  country: string;
  type: ContributionType;
  title: string;
  content: string;
  mediaUrl: string;
  socialProfile: string;
  consentToPublish: boolean;
  ownershipConfirmed: boolean;
  status: ContributionStatus;
  editorialNote?: string;
  editOrRemovalRequest?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobListing {
  id: string;
  companyName: string;
  companyLogo?: string;
  officialWebsite: string;
  title: string;
  description: string;
  requiredSkills: string[];
  experience: string;
  location: string;
  employmentType:
    | 'Returnship'
    | 'Career Restart'
    | 'Work from Home'
    | 'Remote'
    | 'Part-Time'
    | 'Flexible'
    | 'Full-Time'
    | 'Freelance'
    | 'Consulting'
    | 'Re-entry Internship';
  industry: string;
  salaryRange: string;
  deadline: string;
  applicationLink: string;
  employerContact: string;
  verifiedEmployer: boolean;
  status: 'Approved' | 'Pending Review' | 'Flagged';
  createdAt: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  applicantName: string;
  applicantEmail: string;
  note: string;
  submittedAt: string;
}

export interface TrainingSession {
  id: string;
  title: string;
  topic: string;
  trainerName: string;
  trainerBio: string;
  trainerInitials: string;
  trainerColor: string;
  description: string;
  skillsCovered: string[];
  date: string;
  time: string;
  timezone: string;
  duration: string;
  totalSeats: number;
  seatsAvailable: number;
  registrationDeadline: string;
  platform: string;
  zoomLink: string;
  certificateEligible: boolean;
  completionRequirement?: string;
  status: 'Upcoming' | 'Completed';
}

export interface TrainingEnrollment {
  id: string;
  trainingId: string;
  trainingTitle: string;
  participantName: string;
  email: string;
  country: string;
  background: string;
  interests: string;
  zoomLink: string;
  reminder24hScheduled: boolean;
  reminder1hScheduled: boolean;
  attended: boolean;
  feedbackRating?: number;
  feedbackComment?: string;
  certificateIssued: boolean;
  enrolledAt: string;
}

export interface LiveSession {
  id: string;
  category:
    | 'Education – Learn and Grow'
    | 'Friendly Conversations – Let’s Talk'
    | 'Mental and Physical Well-Being – Mind, Body and Soul';
  title: string;
  host: string;
  hostCredentials: string;
  date: string;
  time: string;
  timezone: string;
  dayOfMonth: number;
  status: 'Upcoming' | 'Newly Announced' | 'Completed';
  summary: string;
  zoomLink: string;
  moderatedNote?: string;
}

export interface LiveSessionRegistration {
  id: string;
  sessionId: string;
  sessionTitle: string;
  name: string;
  email: string;
  registeredAt: string;
}

export interface WellnessResource {
  id: string;
  topic: string;
  title: string;
  format: 'Article' | 'Guided Breathing' | 'Guided Relaxation';
  duration: string;
  author: string;
  summary: string;
  body: string[];
  breathingPattern?: {
    inhale: number;
    hold: number;
    exhale: number;
    rest: number;
  };
}

export interface ShopProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  badge: string;
  description: string;
  image?: string;
  accentColor: string;
  details: string[];
}

export interface CartItem {
  product: ShopProduct;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  items: { productId: string; name: string; quantity: number; price: number }[];
  total: number;
  createdAt: string;
}

export interface EmailNotificationLog {
  id: string;
  recipient: string;
  subject: string;
  trigger: string;
  sentAt: string;
}

export interface CommunityMember {
  id: string;
  name: string;
  email: string;
  country: string;
  interests: string[];
  joinedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  country: string;
  topic: string;
  message: string;
  createdAt: string;
}
