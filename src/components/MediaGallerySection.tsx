import { useMemo, useState } from 'react';
import {
  Heart,
  Bookmark,
  Share2,
  Maximize2,
  Upload,
  Play,
  X,
  Film,
  Image as ImageIcon,
} from 'lucide-react';
import type { PhotoItem, VideoItem } from '../types/reslay';
import { ResilientImage } from './ResilientImage';

interface MediaGallerySectionProps {
  photos: PhotoItem[];
  videos: VideoItem[];
  savedPhotoIds: string[];
  likedPhotoIds: string[];
  onToggleLikePhoto: (id: string) => void;
  onToggleSavePhoto: (id: string) => void;
  onSubmitPhoto: (payload: {
    title: string;
    caption: string;
    theme: string;
    photographer: string;
    country: string;
    image: string;
  }) => Promise<void>;
  onNotify: (msg: string) => void;
}

const PHOTO_THEMES = [
  'All Themes',
  "Women's Achievements",
  'Professional Success',
  'Confidence',
  'Self-Love',
  'Cultural Diversity',
  'Motherhood',
  'Fitness and Wellness',
  'Personal Transformation',
  'Women Supporting Women',
  'Everyday Happiness',
  'New Beginnings',
];

export function MediaGallerySection({
  photos,
  videos,
  savedPhotoIds,
  likedPhotoIds,
  onToggleLikePhoto,
  onToggleSavePhoto,
  onSubmitPhoto,
  onNotify,
}: MediaGallerySectionProps) {
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [photoTheme, setPhotoTheme] = useState('All Themes');
  const [videoCategory, setVideoCategory] = useState('All Videos');
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoItem | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);

  const [form, setForm] = useState({
    title: '',
    caption: '',
    theme: 'New Beginnings',
    photographer: '',
    country: '',
    image: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const approvedPhotos = useMemo(
    () => photos.filter((p) => p.status === 'Approved'),
    [photos]
  );

  const filteredPhotos = useMemo(
    () =>
      approvedPhotos.filter(
        (p) => photoTheme === 'All Themes' || p.theme === photoTheme
      ),
    [approvedPhotos, photoTheme]
  );

  const videoCategories = useMemo(
    () => ['All Videos', ...Array.from(new Set(videos.map((v) => v.category)))],
    [videos]
  );

  const filteredVideos = useMemo(
    () =>
      videos.filter(
        (v) => videoCategory === 'All Videos' || v.category === videoCategory
      ),
    [videos, videoCategory]
  );

  const handlePhotoUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.photographer.trim()) return;
    setSubmitting(true);
    try {
      await onSubmitPhoto(form);
      setForm({
        title: '',
        caption: '',
        theme: 'New Beginnings',
        photographer: '',
        country: '',
        image: '',
      });
      setUploadOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#0D9488]">
            Faces of Courage · Her Voice, Her Journey
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2">
            {activeTab === 'photos'
              ? 'Every Face Has a Story. Every Smile Has a Journey.'
              : 'Her Voice, Her Journey — Video Stories & Guided Practices.'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex p-1 rounded-lg bg-stone-200/70">
            <button
              type="button"
              onClick={() => setActiveTab('photos')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'photos'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Photo Gallery ({approvedPhotos.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('videos')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'videos'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Video Gallery ({videos.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#C2185B] text-white hover:bg-[#9D174D] transition-colors whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            Upload Your Picture
          </button>
        </div>
      </div>

      {activeTab === 'photos' ? (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            {PHOTO_THEMES.map((theme) => (
              <button
                key={theme}
                type="button"
                onClick={() => setPhotoTheme(theme)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  photoTheme === theme
                    ? 'bg-[#5B21B6] text-white'
                    : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((photo) => {
              const liked = likedPhotoIds.includes(photo.id);
              const saved = savedPhotoIds.includes(photo.id);
              return (
                <figure
                  key={photo.id}
                  className="break-inside-avoid rounded-2xl overflow-hidden bg-white border border-stone-200"
                >
                  <div className="relative group">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ResilientImage
                        src={photo.image}
                        alt={photo.title}
                        title={photo.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxPhoto(photo)}
                      aria-label={`View ${photo.title} full screen`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/75 transition-colors"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                  <figcaption className="p-5">
                    <p className="text-xs text-stone-500">
                      {photo.theme} · {photo.country}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-stone-900 mt-1">
                      {photo.title}
                    </h3>
                    <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">
                      {photo.caption}
                    </p>
                    <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                      <span>By {photo.photographer}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleLikePhoto(photo.id)}
                          aria-label="Like photograph"
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md transition-colors tabular-nums ${
                            liked ? 'text-[#C2185B] bg-rose-50 font-semibold' : 'hover:bg-stone-100'
                          }`}
                        >
                          <Heart className="w-3.5 h-3.5" fill={liked ? 'currentColor' : 'none'} />
                          {photo.likes + (liked ? 1 : 0)}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSavePhoto(photo.id)}
                          aria-label="Save photograph"
                          className={`p-1.5 rounded-md transition-colors ${
                            saved ? 'text-[#5B21B6] bg-violet-50' : 'hover:bg-stone-100'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onNotify(`Shared photo "${photo.title}" link copied.`)}
                          aria-label="Share photograph"
                          className="p-1.5 rounded-md hover:bg-stone-100 transition-colors"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            {videoCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setVideoCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  videoCategory === cat
                    ? 'bg-[#0D9488] text-white'
                    : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredVideos.map((vid) => (
              <article
                key={vid.id}
                className="rounded-2xl overflow-hidden bg-white border border-stone-200 flex flex-col"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-stone-900">
                  <ResilientImage
                    src={vid.thumbnail}
                    alt={vid.title}
                    title={vid.title}
                    accentColor={vid.accentColor}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end justify-between p-5">
                    <div className="text-white">
                      <p className="text-xs text-amber-200 font-medium">
                        {vid.category} · {vid.duration}
                      </p>
                      <h3 className="font-serif text-xl font-semibold mt-1">{vid.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      aria-label={`Play ${vid.title}`}
                      className="w-12 h-12 rounded-full bg-white text-stone-900 flex items-center justify-center hover:scale-105 transition-transform shrink-0"
                    >
                      <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                    </button>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-stone-500">Featuring {vid.speaker}</p>
                    <p className="mt-2 text-sm text-stone-700 leading-relaxed">{vid.description}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-xs text-stone-500">
                      {vid.youtubeId ? 'YouTube & Web Player' : 'ReSlay Guided Video'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className="px-4 py-2 rounded-lg text-xs font-semibold bg-stone-900 text-white hover:bg-[#5B21B6] transition-colors"
                    >
                      Watch Session
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Close full-screen photo"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-4xl w-full bg-stone-950 rounded-2xl overflow-hidden border border-white/10">
            <div className="aspect-[4/3] w-full">
              <ResilientImage
                src={lightboxPhoto.image}
                alt={lightboxPhoto.title}
                title={lightboxPhoto.title}
                className="w-full h-full object-contain bg-black"
              />
            </div>
            <div className="p-6 text-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-stone-400">
                  {lightboxPhoto.theme} · {lightboxPhoto.country} · By {lightboxPhoto.photographer}
                </p>
                <h3 className="font-serif text-xl font-semibold mt-1">{lightboxPhoto.title}</h3>
                <p className="text-sm text-stone-300 mt-1">{lightboxPhoto.caption}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleLikePhoto(lightboxPhoto.id)}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20"
                >
                  Like ({lightboxPhoto.likes + (likedPhotoIds.includes(lightboxPhoto.id) ? 1 : 0)})
                </button>
                <button
                  type="button"
                  onClick={() => onToggleSavePhoto(lightboxPhoto.id)}
                  className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#C2185B]"
                >
                  {savedPhotoIds.includes(lightboxPhoto.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#FBF8F3] rounded-2xl max-w-3xl w-full overflow-hidden border border-stone-200">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
              <div>
                <p className="text-xs text-stone-500">
                  {activeVideo.category} · {activeVideo.duration}
                </p>
                <h3 className="font-serif text-xl font-semibold text-stone-900">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="aspect-video rounded-xl overflow-hidden bg-stone-900 relative">
                {activeVideo.youtubeId ? (
                  <iframe
                    title={activeVideo.title}
                    src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full h-full relative">
                    <ResilientImage
                      src={activeVideo.thumbnail}
                      alt={activeVideo.title}
                      className="w-full h-full object-cover opacity-55"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center bg-black/40">
                      <p className="text-xs uppercase tracking-widest text-amber-300">
                        Guided Practice Session
                      </p>
                      <p className="font-serif text-2xl font-semibold mt-2 max-w-md">
                        {activeVideo.title}
                      </p>
                      <p className="text-sm text-stone-200 mt-2">
                        Speaker: {activeVideo.speaker}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                  Key Takeaways
                </h4>
                <ul className="space-y-1.5 text-sm text-stone-700">
                  {activeVideo.highlights.map((h) => (
                    <li key={h}>· {h}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {uploadOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handlePhotoUpload}
            className="bg-[#FBF8F3] rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-stone-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold text-stone-900">
                Upload Your Picture
              </h3>
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-stone-600">
              All contributed photographs are reviewed by Mamata Pinapaty and the editorial team before public gallery publication.
            </p>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Photo Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., First Day Launching My Studio"
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Theme</label>
                <select
                  value={form.theme}
                  onChange={(e) => setForm({ ...form, theme: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                >
                  {PHOTO_THEMES.slice(1).map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">Country</label>
                <input
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  placeholder="Optional"
                  className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">Your Name *</label>
              <input
                required
                value={form.photographer}
                onChange={(e) => setForm({ ...form, photographer: e.target.value })}
                placeholder="Display name"
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Story Behind the Photo
              </label>
              <textarea
                rows={3}
                value={form.caption}
                onChange={(e) => setForm({ ...form, caption: e.target.value })}
                placeholder="Share what this moment represents..."
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Image URL (optional)
              </label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium border border-stone-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 rounded-lg text-sm font-semibold bg-[#C2185B] text-white hover:bg-[#9D174D]"
              >
                {submitting ? 'Submitting...' : 'Submit for Editorial Approval'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
