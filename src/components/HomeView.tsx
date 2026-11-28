import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { HERO_IMAGE, STICKERS, SUBJECTS } from '../data/curriculum';
import { AppView, ProgressState, SubjectId } from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  progress: ProgressState;
  onSelectSubject: (subject: SubjectId) => void;
  onNavigate: (view: AppView) => void;
  onOpenParentGuide: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  progress,
  onSelectSubject,
  onNavigate,
  onOpenParentGuide,
}) => {
  const nextSuggestedSubject =
    SUBJECTS.find((s) => !progress.exploredToday.includes(s.id)) || SUBJECTS[0];

  const greetingName = progress.childName.trim()
    ? `Hi, ${progress.childName.trim()}!`
    : 'Ready to learn & play?';

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      {/* Two-Column Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="text-sm font-medium text-slate-500">
              Age 6 Learning Studio · 5 Interactive Subjects
            </div>

            <h1
              className="font-display text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mt-3 leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              {greetingName}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed max-w-xl">
              Explore phonics, counting, shapes, telling time, and nature stories
              at your own pace. Finish a short 5-step round to earn a new sticker
              for your collection.
            </p>
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectSubject(nextSuggestedSubject.id)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors min-h-[52px]"
              >
                <span>Start {nextSuggestedSubject.title}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenParentGuide}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors min-h-[48px]"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Parent Guide</span>
              </button>

              <PWAInstallButton />
            </div>

            {/* Quiet unboxed metadata with typographic separators */}
            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-2 text-sm text-slate-600 tabular-nums">
              <span>{progress.exploredToday.length} of 5 subjects explored today</span>
              <span aria-hidden="true">·</span>
              <span>
                {progress.earnedStickers.length} of {STICKERS.length} stickers collected
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200 bg-white min-h-[280px]">
          <SafeImage
            src={HERO_IMAGE}
            alt="Sunlit children's wooden study desk by a garden window with blocks, books, and a globe"
            fallbackTitle="Sprout Studio Desk"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </section>

      {/* Subject Cards Grid */}
      <section aria-labelledby="subjects-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2
              id="subjects-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
            >
              Choose a Study Activity
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Every activity includes gentle voice read-aloud and tactile step-by-step play.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('stickers')}
            className="text-sm font-semibold text-sky-700 hover:text-sky-800 hover:underline whitespace-nowrap shrink-0"
          >
            View Sticker Book ({progress.earnedStickers.length}/{STICKERS.length})
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUBJECTS.map((subject) => {
            const doneToday = progress.exploredToday.includes(subject.id);
            const completedCount = progress.roundsCompleted[subject.id] || 0;

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className="group bg-white border border-slate-200 rounded-2xl overflow-hidden text-left hover:border-sky-400 transition-all duration-150 flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <div className="aspect-[4/3] w-full bg-slate-50 overflow-hidden border-b border-slate-200">
                  <SafeImage
                    src={subject.image}
                    alt={subject.title}
                    fallbackTitle={subject.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      {subject.meta}
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 mt-1 group-hover:text-sky-700 transition-colors">
                      {subject.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {subject.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-600 tabular-nums">
                    {doneToday ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Explored today</span>
                      </span>
                    ) : (
                      <span>{completedCount} rounds finished</span>
                    )}
                    <span className="inline-flex items-center gap-1 text-sky-700 font-semibold">
                      <span>Play</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
