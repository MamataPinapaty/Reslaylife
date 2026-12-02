import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_BANNERS, PILLARS } from '../data/seedData';
import type { NavSection } from '../types/reslay';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigate: (section: NavSection) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const active = HERO_BANNERS[index];

  return (
    <section className="border-b border-stone-200/80 bg-[#FBF8F3]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-6 pb-10 lg:pt-8 lg:pb-12">
        <div className="relative rounded-2xl overflow-hidden bg-stone-900 min-h-[500px] lg:min-h-[560px] grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:p-12 bg-gradient-to-br from-[#23103A] via-[#3B1349] to-[#1C1917] text-white">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-amber-300 mb-3">
                {active.kicker}
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.12] tracking-tight text-white">
                {active.title}
              </h1>

              <p className="mt-3 font-serif italic text-lg sm:text-xl text-rose-200">
                {active.subheadline}
              </p>

              <p className="mt-4 text-sm sm:text-base text-stone-200 leading-relaxed max-w-xl">
                {active.description}
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('stories')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#C2185B] text-white hover:bg-[#AD1457] transition-colors whitespace-nowrap"
                >
                  Explore Her Stories
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-white text-stone-900 hover:bg-stone-100 transition-colors whitespace-nowrap"
                >
                  Restart Your Career
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contribute')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border border-white/35 text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  Share Your Journey
                </button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/15">
                <div className="flex items-center gap-2">
                  {HERO_BANNERS.map((banner, idx) => (
                    <button
                      key={banner.id}
                      type="button"
                      onClick={() => setIndex(idx)}
                      aria-label={`View banner ${idx + 1}: ${banner.title}`}
                      className={`h-8 px-2.5 rounded-md text-xs font-medium tabular-nums transition-colors ${
                        idx === index
                          ? 'bg-white text-stone-900 font-semibold'
                          : 'text-stone-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? 'Resume banner rotation' : 'Pause banner rotation'}
                    className="w-8 h-8 rounded-md flex items-center justify-center text-stone-200 hover:bg-white/10 transition-colors"
                  >
                    {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setIndex((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length)
                    }
                    aria-label="Previous banner"
                    className="w-8 h-8 rounded-md flex items-center justify-center text-stone-200 hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndex((prev) => (prev + 1) % HERO_BANNERS.length)}
                    aria-label="Next banner"
                    className="w-8 h-8 rounded-md flex items-center justify-center text-stone-200 hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-full">
            <ResilientImage
              src={active.image}
              alt={active.title}
              title={active.subheadline}
              accentColor={active.accent}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-end p-6 sm:p-8">
              <div className="text-white">
                <p className="text-xs tracking-wider uppercase text-amber-200">
                  Rediscover · Reinvent · Rise
                </p>
                <p className="font-serif text-lg sm:text-xl font-medium mt-1">
                  Because Her Story Isn’t Over Yet.
                </p>
                <p className="text-xs text-stone-200 mt-1">
                  Founded by Mamata Pinapaty · Global Women’s Empowerment Journal
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Inspiring Founder's Wall */}
        <div
          className="mt-8 rounded-2xl overflow-hidden text-white border border-purple-900/30 shadow-xl relative"
          style={{
            background:
              'radial-gradient(circle at 22% 30%, rgba(194, 24, 91, 0.28) 0%, transparent 45%), radial-gradient(circle at 78% 20%, rgba(245, 158, 11, 0.18) 0%, transparent 42%), linear-gradient(135deg, #240B3B 0%, #3B1261 48%, #4C1D95 100%)',
          }}
        >
          {/* Subtle architectural gallery wall molding lines */}
          <div className="absolute inset-x-0 top-5 h-px bg-amber-200/15 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-5 h-px bg-amber-200/15 pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-12 items-stretch gap-7 lg:gap-10 p-6 sm:p-8 lg:p-10">
            {/* Gallery-Framed Founder Portrait (Left-Aligned Horizontal Frame) */}
            <div className="lg:col-span-5 flex items-center justify-start">
              <div className="w-full rounded-2xl p-2.5 bg-gradient-to-br from-[#E7C666] via-[#B45309] to-[#F59E0B] shadow-[0_24px_50px_rgba(10,4,20,0.55)]">
                <div className="w-full rounded-xl bg-[#FBF8F3] p-2.5 shadow-inner">
                  <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#1D0D2E] relative border border-stone-300">
                    <img
                      src="/assets/aistudio/image_924e2656.png"
                      alt="Mamata Pinapaty, Founder of ReSlay Life"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[50%_85%]"
                    />
                  </div>
                  <div className="pt-3 pb-1 px-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="text-left">
                      <p className="font-serif text-lg font-bold text-stone-900 leading-tight">
                        Mamata Pinapaty
                      </p>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5B21B6] mt-0.5">
                        Founder · ReSlay Life
                      </p>
                    </div>
                    <span className="font-serif italic text-xs text-stone-500">
                      Est. Global Journal
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Founder's Wall: Manifesto + Framed Positive Quotes */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6 py-1">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-amber-300">
                  Founder’s Wall · Because Her Story Isn’t Over Yet
                </p>
                <h2 className="font-serif text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-semibold leading-snug text-white mt-2">
                  “You don’t need permission to begin again. Every chapter you have survived has prepared you to rise.”
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-purple-100/90 leading-relaxed max-w-2xl">
                  I founded ReSlay Life so no woman—whether navigating a career break, reinventing herself after forty, building a venture, or healing silently—ever walks her next chapter alone.
                </p>
              </div>

              {/* Three Framed Positive Quotes Hung on the Founder's Wall */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-xl p-[2.5px] bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#B45309] shadow-lg">
                  <div className="h-full rounded-[10px] bg-[#FBF8F3] p-4 border border-stone-300/90 flex flex-col justify-between">
                    <p className="font-serif italic text-sm font-semibold text-stone-900 leading-snug">
                      “She faced the storm, found her strength, and rose again.”
                    </p>
                    <span className="mt-3 pt-2 border-t border-stone-200 text-[11px] font-semibold tracking-wider uppercase text-[#C2185B]">
                      Resilience
                    </span>
                  </div>
                </div>

                <div className="rounded-xl p-[2.5px] bg-gradient-to-br from-[#FBCFE8] via-[#C2185B] to-[#831843] shadow-lg">
                  <div className="h-full rounded-[10px] bg-[#FFFDF9] p-4 border border-stone-300/90 flex flex-col justify-between">
                    <p className="font-serif italic text-sm font-semibold text-stone-900 leading-snug">
                      “Your career pause is not the end—it is your bold comeback.”
                    </p>
                    <span className="mt-3 pt-2 border-t border-stone-200 text-[11px] font-semibold tracking-wider uppercase text-[#5B21B6]">
                      Reinvention
                    </span>
                  </div>
                </div>

                <div className="rounded-xl p-[2.5px] bg-gradient-to-br from-[#99F6E4] via-[#0D9488] to-[#065F46] shadow-lg">
                  <div className="h-full rounded-[10px] bg-[#FBF8F3] p-4 border border-stone-300/90 flex flex-col justify-between">
                    <p className="font-serif italic text-sm font-semibold text-stone-900 leading-snug">
                      “Empowered women empower women across every generation.”
                    </p>
                    <span className="mt-3 pt-2 border-t border-stone-200 text-[11px] font-semibold tracking-wider uppercase text-[#0D9488]">
                      Sisterhood
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/15">
                <div>
                  <p className="font-serif italic text-base text-rose-200">
                    Rediscover. Reinvent. Rise.
                  </p>
                  <p className="text-xs text-purple-200/80 mt-0.5">
                    — Mamata Pinapaty, Founder
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('editor')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-white text-stone-900 hover:bg-amber-50 transition-colors whitespace-nowrap"
                  >
                    Read Founder’s Note
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contribute')}
                    className="px-4 py-2.5 rounded-lg text-xs font-semibold bg-[#C2185B] text-white hover:bg-[#AD1457] transition-colors whitespace-nowrap"
                  >
                    Share Your Story
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Six Pillars Row */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {PILLARS.map((pillar) => (
            <button
              key={pillar.key}
              type="button"
              onClick={() => onNavigate(pillar.targetSection)}
              className="group text-left p-4 rounded-xl bg-white border border-stone-200/80 hover:border-stone-300 hover:-translate-y-0.5 transition-all"
            >
              <div
                className="w-8 h-1 rounded-full mb-3"
                style={{ backgroundColor: pillar.color }}
              />
              <h2 className="font-serif text-lg font-semibold text-stone-900 group-hover:text-[#5B21B6] transition-colors">
                {pillar.key}
              </h2>
              <p className="mt-1 text-xs text-stone-600 leading-relaxed line-clamp-2">
                {pillar.summary}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
