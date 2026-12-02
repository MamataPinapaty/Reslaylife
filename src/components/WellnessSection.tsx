import { useEffect, useState } from 'react';
import { Wind, Play, Pause, RotateCcw, BookOpen, X } from 'lucide-react';
import { WELLNESS_RESOURCES } from '../data/seedData';
import type { WellnessResource } from '../types/reslay';

interface WellnessSectionProps {
  compactPreview?: boolean;
  onViewAll?: () => void;
}

export function WellnessSection({ compactPreview = false, onViewAll }: WellnessSectionProps) {
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<'calm' | 'box'>('calm');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [activeArticle, setActiveArticle] = useState<WellnessResource | null>(null);

  const pattern =
    mode === 'calm'
      ? { inhale: 4, hold: 4, exhale: 6, rest: 2 }
      : { inhale: 4, hold: 4, exhale: 4, rest: 4 };
  const cycleLength = pattern.inhale + pattern.hold + pattern.exhale + pattern.rest;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  const cyclePos = elapsedSec % cycleLength;
  let phaseLabel = 'Ready to Breathe';
  let phaseSecondsLeft = 0;
  let circleScale = 1;

  if (running) {
    if (cyclePos < pattern.inhale) {
      phaseLabel = 'Inhale Gently';
      phaseSecondsLeft = pattern.inhale - cyclePos;
      circleScale = 1.18;
    } else if (cyclePos < pattern.inhale + pattern.hold) {
      phaseLabel = 'Hold Softly';
      phaseSecondsLeft = pattern.inhale + pattern.hold - cyclePos;
      circleScale = 1.18;
    } else if (cyclePos < pattern.inhale + pattern.hold + pattern.exhale) {
      phaseLabel = 'Exhale Slowly';
      phaseSecondsLeft = pattern.inhale + pattern.hold + pattern.exhale - cyclePos;
      circleScale = 0.92;
    } else {
      phaseLabel = 'Rest & Soften';
      phaseSecondsLeft = cycleLength - cyclePos;
      circleScale = 0.92;
    }
  }

  const resources = compactPreview ? WELLNESS_RESOURCES.slice(0, 2) : WELLNESS_RESOURCES;

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="pb-6 border-b border-stone-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#059669]">
            Her Peace · Women’s Mental & Emotional Well-Being
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 mt-2">
            A Healthy Mind. A Rested Body. A Stronger You.
          </h2>
        </div>

        {compactPreview && onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="px-4 py-2.5 rounded-lg text-xs font-semibold border border-stone-300 text-stone-800 hover:bg-stone-100 whitespace-nowrap"
          >
            Explore Her Peace Sanctuary
          </button>
        )}
      </div>

      <div className="mt-8 grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Breathing Pacer */}
        <div className="lg:col-span-5 rounded-2xl p-7 bg-gradient-to-br from-[#F0FDFA] via-white to-[#ECFDF5] border border-[#99F6E4] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                <Wind className="w-4 h-4" />
                Guided 5-Minute Breathing Pacer
              </span>
              <div className="inline-flex p-0.5 rounded-lg bg-white border border-stone-200 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setMode('calm');
                    setElapsedSec(0);
                  }}
                  className={`px-2.5 py-1 rounded-md font-medium ${
                    mode === 'calm' ? 'bg-[#0D9488] text-white' : 'text-stone-600'
                  }`}
                >
                  4-4-6 Calm
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('box');
                    setElapsedSec(0);
                  }}
                  className={`px-2.5 py-1 rounded-md font-medium ${
                    mode === 'box' ? 'bg-[#0D9488] text-white' : 'text-stone-600'
                  }`}
                >
                  4-4-4-4 Box
                </button>
              </div>
            </div>

            <div className="my-8 flex flex-col items-center justify-center">
              <div
                className="w-40 h-40 rounded-full bg-[#0D9488]/15 border-2 border-[#0D9488] flex flex-col items-center justify-center text-center transition-transform duration-700"
                style={{ transform: `scale(${circleScale})` }}
              >
                <p className="font-serif text-lg font-semibold text-[#134E4A]">{phaseLabel}</p>
                {running && (
                  <p className="text-2xl font-bold tabular-nums text-[#0D9488] mt-1">
                    {phaseSecondsLeft}s
                  </p>
                )}
              </div>
              <p className="mt-5 text-xs text-stone-600 tabular-nums">
                Elapsed Calm Time: {Math.floor(elapsedSec / 60)}:
                {String(elapsedSec % 60).padStart(2, '0')}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#0D9488] text-white hover:bg-[#0F766E] transition-colors"
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {running ? 'Pause Pacer' : 'Start Guided Breath'}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setElapsedSec(0);
              }}
              aria-label="Reset timer"
              className="p-2.5 rounded-lg border border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Wellness Guides */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {resources.map((res) => (
            <article
              key={res.id}
              className="p-6 rounded-2xl bg-white border border-stone-200 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-stone-500">
                  <span className="font-semibold text-[#059669]">{res.topic}</span> · {res.format} ·{' '}
                  {res.duration}
                </p>
                <h3 className="font-serif text-xl font-semibold text-stone-900 mt-2 leading-snug">
                  {res.title}
                </h3>
                <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">{res.summary}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                <span className="text-xs text-stone-500 truncate">{res.author}</span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(res)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-stone-900 text-white hover:bg-[#059669] transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Read Guide
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-[#FBF8F3] rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-stone-200 space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#059669]">
                  {activeArticle.topic} · {activeArticle.duration}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-stone-900 mt-1">
                  {activeArticle.title}
                </h3>
                <p className="text-xs text-stone-500 mt-1">By {activeArticle.author}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4 text-stone-700 leading-relaxed pt-2">
              {activeArticle.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
