import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Volume2 } from 'lucide-react';
import { WORLD_TOPICS, WorldTopic } from '../data/curriculum';
import { StickerItem } from '../types';
import {
  playGentleRetrySound,
  playSuccessSound,
  playTapSound,
  speakText,
} from '../utils/audio';
import { ActivityShell } from './ActivityShell';

interface WorldLabProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackHome: () => void;
  onRoundComplete: () => StickerItem | null;
  onOpenStickerBook: () => void;
}

const WorldTopicVisual: React.FC<{ visualKey: WorldTopic['visualKey'] }> = ({
  visualKey,
}) => {
  switch (visualKey) {
    case 'butterfly':
      return (
        <svg viewBox="0 0 180 140" className="w-48 h-36 mx-auto" aria-hidden="true">
          <path d="M90 68 C52 24, 14 36, 26 72 C34 94, 68 88, 90 74 Z" fill="#F97316" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M90 68 C128 24, 166 36, 154 72 C146 94, 112 88, 90 74 Z" fill="#F97316" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M90 74 C56 80, 36 108, 56 120 C74 128, 86 102, 90 86 Z" fill="#FB923C" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M90 74 C124 80, 144 108, 124 120 C106 128, 94 102, 90 86 Z" fill="#FB923C" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="48" cy="60" r="6" fill="#FEF3C7" />
          <circle cx="132" cy="60" r="6" fill="#FEF3C7" />
          <rect x="86" y="42" width="8" height="58" rx="4" fill="#1E293B" />
          <path d="M88 42 Q78 24 68 24" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M92 42 Q102 24 112 24" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg viewBox="0 0 180 140" className="w-48 h-36 mx-auto" aria-hidden="true">
          <rect x="86" y="72" width="8" height="56" rx="4" fill="#16A34A" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="68" cy="102" rx="18" ry="9" fill="#22C55E" stroke="#1E293B" strokeWidth="2.5" transform="rotate(-18 68 102)" />
          <ellipse cx="112" cy="96" rx="18" ry="9" fill="#22C55E" stroke="#1E293B" strokeWidth="2.5" transform="rotate(18 112 96)" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="90"
              cy="28"
              rx="8"
              ry="18"
              fill="#FACC15"
              stroke="#1E293B"
              strokeWidth="2"
              transform={`rotate(${i * 30} 90 56)`}
            />
          ))}
          <circle cx="90" cy="56" r="20" fill="#78350F" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
    case 'saturn':
      return (
        <svg viewBox="0 0 180 140" className="w-48 h-36 mx-auto" aria-hidden="true">
          <rect x="16" y="12" width="148" height="116" rx="18" fill="#0F172A" />
          <circle cx="38" cy="34" r="2" fill="#FDE047" />
          <circle cx="144" cy="30" r="2.5" fill="#FDE047" />
          <circle cx="136" cy="106" r="2" fill="#E2E8F0" />
          <ellipse cx="90" cy="70" rx="54" ry="15" fill="none" stroke="#FCD34D" strokeWidth="8" transform="rotate(-18 90 70)" />
          <circle cx="90" cy="70" r="26" fill="#F59E0B" stroke="#FDE68A" strokeWidth="2.5" />
          <path d="M39 87 A54 15 -18 0 0 141 53" fill="none" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'rainbow':
      return (
        <svg viewBox="0 0 180 140" className="w-48 h-36 mx-auto" aria-hidden="true">
          <path d="M26 108 A64 64 0 0 1 154 108" fill="none" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" />
          <path d="M34 108 A56 56 0 0 1 146 108" fill="none" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
          <path d="M42 108 A48 48 0 0 1 138 108" fill="none" stroke="#FACC15" strokeWidth="8" strokeLinecap="round" />
          <path d="M50 108 A40 40 0 0 1 130 108" fill="none" stroke="#22C55E" strokeWidth="8" strokeLinecap="round" />
          <path d="M58 108 A32 32 0 0 1 122 108" fill="none" stroke="#0EA5E9" strokeWidth="8" strokeLinecap="round" />
          <path d="M66 108 A24 24 0 0 1 114 108" fill="none" stroke="#6366F1" strokeWidth="8" strokeLinecap="round" />
          <circle cx="32" cy="108" r="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <circle cx="148" cy="108" r="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
        </svg>
      );
    case 'whale':
      return (
        <svg viewBox="0 0 180 140" className="w-48 h-36 mx-auto" aria-hidden="true">
          <path d="M18 96 Q45 86 72 96 T126 96 T166 96" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          <path d="M36 86 C36 48, 96 40, 122 70 L146 56 L140 80 L152 94 L122 88 C98 98, 44 98, 36 86 Z" fill="#0284C7" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="56" cy="70" r="3.5" fill="#1E293B" />
          <path d="M74 44 Q68 26 56 26" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M76 44 Q82 26 94 26" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'oak':
    default:
      return (
        <svg viewBox="0 0 180 140" className="w-48 h-36 mx-auto" aria-hidden="true">
          <rect x="78" y="76" width="24" height="48" rx="5" fill="#92400E" stroke="#1E293B" strokeWidth="3" />
          <circle cx="90" cy="52" r="34" fill="#16A34A" stroke="#1E293B" strokeWidth="3" />
          <circle cx="62" cy="64" r="22" fill="#22C55E" stroke="#1E293B" strokeWidth="3" />
          <circle cx="118" cy="64" r="22" fill="#22C55E" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
  }
};

export const WorldLab: React.FC<WorldLabProps> = ({
  soundEnabled,
  onToggleSound,
  onBackHome,
  onRoundComplete,
  onOpenStickerBook,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | WorldTopic['category']>('All');
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [isComplete, setIsComplete] = useState(false);
  const [earnedSticker, setEarnedSticker] = useState<StickerItem | null>(null);

  const topics = useMemo(() => {
    if (categoryFilter === 'All') return WORLD_TOPICS;
    return WORLD_TOPICS.filter((t) => t.category === categoryFilter);
  }, [categoryFilter]);

  const currentTopic = topics[stepIndex % topics.length] || WORLD_TOPICS[0];

  const handleCategoryChange = (cat: string) => {
    setCategoryFilter(cat as 'All' | WorldTopic['category']);
    setStepIndex(0);
    setSelectedChoice(null);
    setFeedback('idle');
    setIsComplete(false);
    setEarnedSticker(null);
  };

  const handleAnswer = (choice: string) => {
    if (feedback === 'correct') return;
    playTapSound(soundEnabled);
    setSelectedChoice(choice);

    if (choice === currentTopic.quizAnswer) {
      setFeedback('correct');
      playSuccessSound(soundEnabled);
      speakText(`Yes! ${choice}!`, soundEnabled);
    } else {
      setFeedback('retry');
      playGentleRetrySound(soundEnabled);
      speakText('Read the three fun facts on the left and try again.', soundEnabled);
    }
  };

  const handleNext = () => {
    if (stepIndex + 1 >= topics.length) {
      const sticker = onRoundComplete();
      setEarnedSticker(sticker);
      setIsComplete(true);
    } else {
      setStepIndex((s) => s + 1);
      setSelectedChoice(null);
      setFeedback('idle');
    }
  };

  const handleRestart = () => {
    setStepIndex(0);
    setSelectedChoice(null);
    setFeedback('idle');
    setIsComplete(false);
    setEarnedSticker(null);
  };

  return (
    <ActivityShell
      title="Nature & World"
      subtitle="Tap a fact card to hear how nature works, then answer the curiosity check."
      modes={[
        { id: 'All', label: 'All Topics' },
        { id: 'Animals', label: 'Animals' },
        { id: 'Plants', label: 'Plants' },
        { id: 'Space', label: 'Space' },
        { id: 'Weather', label: 'Weather' },
      ]}
      activeMode={categoryFilter}
      onModeChange={handleCategoryChange}
      stepIndex={stepIndex}
      totalSteps={topics.length}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onSpeakPrompt={() =>
        speakText(`${currentTopic.title}. ${currentTopic.summary}`, true)
      }
      onBackHome={onBackHome}
      isComplete={isComplete}
      newlyEarnedSticker={earnedSticker}
      onPlayAgain={handleRestart}
      onOpenStickerBook={onOpenStickerBook}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Picture-Book Story & Discovery Cards */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="text-sm font-medium text-slate-500">
              {currentTopic.category} · Story Card
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {currentTopic.title}
            </h2>
            <p className="text-base text-slate-700 mt-2 leading-relaxed">
              {currentTopic.summary}
            </p>
          </div>

          <div className="my-6 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
            <WorldTopicVisual visualKey={currentTopic.visualKey} />
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-500">
              Tap any card to hear it read aloud:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {currentTopic.funFacts.map((fact) => (
                <button
                  key={fact.label}
                  type="button"
                  onClick={() => speakText(`${fact.label}. ${fact.detail}`, true)}
                  className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-rose-400 hover:bg-rose-50/40 text-left transition-colors flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm text-slate-900">
                      {fact.label}
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-rose-600 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {fact.detail}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Curiosity Quiz */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="text-sm font-medium text-slate-500">
              Curiosity Check
            </span>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-2 leading-snug">
              {currentTopic.quizQuestion}
            </h3>

            <div className="space-y-3 mt-6">
              {currentTopic.quizChoices.map((choice) => {
                const chosen = selectedChoice === choice;
                const good = chosen && feedback === 'correct';
                const retry = chosen && feedback === 'retry';

                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => handleAnswer(choice)}
                    className={`w-full p-4 rounded-xl border-2 text-left font-display text-lg font-semibold transition-colors min-h-[60px] ${
                      good
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                        : retry
                        ? 'bg-amber-50 border-amber-400 text-amber-900'
                        : 'bg-white border-slate-200 text-slate-900 hover:border-rose-400 hover:bg-rose-50/40'
                    }`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-3">
            <div className="text-sm font-medium">
              {feedback === 'correct' && (
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Great discovery!</span>
                </span>
              )}
              {feedback === 'retry' && (
                <span className="text-amber-800">
                  Check the story cards and try again!
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={feedback !== 'correct'}
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]"
            >
              <span>{stepIndex + 1 === topics.length ? 'Finish Round' : 'Next Topic'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </ActivityShell>
  );
};
