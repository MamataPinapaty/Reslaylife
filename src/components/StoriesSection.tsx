import { useMemo, useState } from 'react';
import { BookOpen, Globe, Share2, X, Check } from 'lucide-react';
import type { Story } from '../types/reslay';
import { STORY_CATEGORIES } from '../data/seedData';
import { ResilientImage } from './ResilientImage';

interface StoriesSectionProps {
  stories: Story[];
  compactPreview?: boolean;
  onViewAll?: () => void;
  onNotify: (msg: string) => void;
}

export function StoriesSection({
  stories,
  compactPreview = false,
  onViewAll,
  onNotify,
}: StoriesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedCountry, setSelectedCountry] = useState('All Countries');
  const [selectedAge, setSelectedAge] = useState('All Ages');
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const countries = useMemo(
    () => ['All Countries', ...Array.from(new Set(stories.map((s) => s.country)))],
    [stories]
  );

  const filtered = useMemo(() => {
    return stories.filter((story) => {
      const catOk = selectedCategory === 'All Categories' || story.category === selectedCategory;
      const countryOk = selectedCountry === 'All Countries' || story.country === selectedCountry;
      const ageOk = selectedAge === 'All Ages' || story.ageGroup === selectedAge;
      return catOk && countryOk && ageOk;
    });
  }, [stories, selectedCategory, selectedCountry, selectedAge]);

  const displayed = compactPreview ? filtered.slice(0, 4) : filtered;
  const leadStory = displayed[0];
  const secondaryStories = displayed.slice(1);

  const handleShare = async (story: Story) => {
    const shareText = `${story.title} — ${story.authorName} on ReSlay Life`;
    try {
      await navigator.clipboard.writeText(`${shareText} (${window.location.href})`);
      setCopiedId(story.id);
      onNotify('Story link copied for sharing.');
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      onNotify(`Ready to share: "${story.title}"`);
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#C2185B]">
            Her Stories · The Global Women’s Journal
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2 max-w-2xl">
            Behind Every Strong Woman Is a Story Worth Telling.
          </h2>
        </div>

        {compactPreview && onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="px-4 py-2.5 rounded-lg text-sm font-semibold border border-stone-300 text-stone-900 hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
          >
            Browse All Stories ({stories.length})
          </button>
        )}
      </div>

      {!compactPreview && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 bg-white p-4 rounded-xl border border-stone-200">
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm bg-[#FBF8F3] focus:outline-none focus:ring-2 focus:ring-[#5B21B6]"
            >
              {STORY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">
              Country
            </label>
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm bg-[#FBF8F3] focus:outline-none focus:ring-2 focus:ring-[#5B21B6]"
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-600 mb-1">
              Age Group
            </label>
            <select
              value={selectedAge}
              onChange={(e) => setSelectedAge(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 text-sm bg-[#FBF8F3] focus:outline-none focus:ring-2 focus:ring-[#5B21B6]"
            >
              {['All Ages', '20s', '30s', '40s', '50s', '60+'].map((age) => (
                <option key={age} value={age}>
                  {age}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {displayed.length === 0 ? (
        <div className="mt-8 p-10 text-center bg-white rounded-xl border border-stone-200">
          <p className="font-serif text-xl text-stone-800">
            No published stories match that filter yet.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Categories');
              setSelectedCountry('All Countries');
              setSelectedAge('All Ages');
            }}
            className="mt-4 px-4 py-2 rounded-lg text-sm font-semibold bg-[#5B21B6] text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {leadStory && (
            <article className="grid lg:grid-cols-12 rounded-2xl overflow-hidden bg-white border border-stone-200 items-stretch">
              <div className="lg:col-span-6 min-h-[280px] lg:min-h-[380px]">
                <ResilientImage
                  src={leadStory.image}
                  alt={leadStory.title}
                  title={leadStory.title}
                  accentColor={leadStory.accentColor}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                    <span className="font-semibold text-[#5B21B6]">{leadStory.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.country}</span>
                    <span aria-hidden="true">·</span>
                    <span>Age {leadStory.ageGroup}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-stone-700 font-medium">{leadStory.verificationLabel}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 mt-3 leading-snug">
                    {leadStory.title}
                  </h3>

                  <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
                    {leadStory.summary}
                  </p>

                  <p className="mt-4 text-xs text-stone-500">
                    By <strong className="text-stone-800">{leadStory.authorName}</strong> ·{' '}
                    {leadStory.publishedAt} · {leadStory.readTime}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveStory(leadStory)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#5B21B6] text-white hover:bg-[#4C1D95] transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Her Story
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare(leadStory)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    {copiedId === leadStory.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" />
                    )}
                    Share
                  </button>
                </div>
              </div>
            </article>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondaryStories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col rounded-xl overflow-hidden bg-white border border-stone-200 hover:-translate-y-0.5 transition-transform"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={story.image}
                    alt={story.title}
                    title={story.title}
                    accentColor={story.accentColor}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span className="font-semibold" style={{ color: story.accentColor }}>
                        {story.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{story.country}</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.verificationLabel}</span>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-stone-900 mt-2.5 leading-snug">
                      {story.title}
                    </h3>

                    <p className="mt-2 text-sm text-stone-600 leading-relaxed line-clamp-3">
                      {story.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                    <div className="text-xs text-stone-500 truncate">
                      <span className="font-medium text-stone-800">{story.authorName}</span> ·{' '}
                      {story.readTime}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveStory(story)}
                      className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-stone-900 text-white hover:bg-[#C2185B] transition-colors whitespace-nowrap shrink-0"
                    >
                      Read Her Story
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {activeStory && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeStory.title}
        >
          <div className="bg-[#FBF8F3] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 shadow-2xl">
            <div className="sticky top-0 z-10 bg-[#FBF8F3]/95 backdrop-blur-sm px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
              <div className="text-xs text-stone-600 flex items-center gap-2 truncate">
                <Globe className="w-3.5 h-3.5 text-[#5B21B6] shrink-0" />
                <span className="truncate">
                  {activeStory.category} · {activeStory.country} · {activeStory.verificationLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close story"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-stone-200 text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden">
                <ResilientImage
                  src={activeStory.image}
                  alt={activeStory.title}
                  title={activeStory.title}
                  accentColor={activeStory.accentColor}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                  {activeStory.title}
                </h2>
                <p className="mt-2 text-sm text-stone-600">
                  By <strong className="text-stone-900">{activeStory.authorName}</strong> · Age{' '}
                  {activeStory.ageGroup} · Published {activeStory.publishedAt}
                </p>
              </div>

              <div className="space-y-5 text-stone-700 leading-relaxed max-w-prose">
                <div>
                  <h4 className="font-serif text-lg font-semibold text-stone-900 mb-1.5">
                    Personal Journey
                  </h4>
                  <p className="editorial-dropcap">{activeStory.personalJourney}</p>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-semibold text-stone-900 mb-1.5">
                    Challenges Faced
                  </h4>
                  <p>{activeStory.challengesFaced}</p>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-semibold text-stone-900 mb-1.5">
                    Turning Points
                  </h4>
                  <p>{activeStory.turningPoints}</p>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-semibold text-stone-900 mb-1.5">
                    Achievements
                  </h4>
                  <p>{activeStory.achievements}</p>
                </div>

                <div>
                  <h4 className="font-serif text-lg font-semibold text-stone-900 mb-1.5">
                    Lessons Learned
                  </h4>
                  <p>{activeStory.lessonsLearned}</p>
                </div>

                <div className="py-5 border-y border-stone-300">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C2185B] mb-2">
                    Her Message to Other Women
                  </p>
                  <p className="font-serif italic text-xl text-stone-900">
                    “{activeStory.messageToWomen}”
                  </p>
                </div>

                {activeStory.relatedVideoTitle && (
                  <p className="text-sm text-stone-600">
                    Related Session: <strong>{activeStory.relatedVideoTitle}</strong>
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleShare(activeStory)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#C2185B] text-white hover:bg-[#9D174D]"
                >
                  <Share2 className="w-4 h-4" />
                  Share Her Story
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium border border-stone-300 text-stone-700 hover:bg-stone-100"
                >
                  Close Reader
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
