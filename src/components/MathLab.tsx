import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { MATH_QUESTIONS } from '../data/curriculum';
import { StickerItem } from '../types';
import {
  playGentleRetrySound,
  playSuccessSound,
  playTapSound,
  speakText,
} from '../utils/audio';
import { ActivityShell } from './ActivityShell';
import { MathManipulativeIcon } from './Illustrations';

interface MathLabProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackHome: () => void;
  onRoundComplete: () => StickerItem | null;
  onOpenStickerBook: () => void;
}

const ROUND_SIZE = 5;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const MathLab: React.FC<MathLabProps> = ({
  soundEnabled,
  onToggleSound,
  onBackHome,
  onRoundComplete,
  onOpenStickerBook,
}) => {
  const [mode, setMode] = useState<'operations' | 'counting'>('operations');
  const [roundSeed, setRoundSeed] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [earnedSticker, setEarnedSticker] = useState<StickerItem | null>(null);

  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');

  const deck = useMemo(() => {
    const pool = MATH_QUESTIONS.filter((q) =>
      mode === 'operations' ? q.mode !== 'count' : q.mode === 'count'
    );
    const shuffled = shuffleArray(pool);
    // Ensure we always have ROUND_SIZE items
    while (shuffled.length < ROUND_SIZE) {
      shuffled.push(...shuffleArray(pool));
    }
    return shuffled.slice(0, ROUND_SIZE);
  }, [mode, roundSeed]);

  const current = deck[stepIndex] || deck[0];

  React.useEffect(() => {
    setCountedIndices([]);
    setSelectedChoice(null);
    setFeedback('idle');
  }, [stepIndex, mode, roundSeed]);

  const handleToggleItemCount = (idx: number) => {
    playTapSound(soundEnabled);
    setCountedIndices((prev) => {
      if (prev.includes(idx)) {
        return prev.filter((item) => item !== idx);
      }
      const next = [...prev, idx];
      speakText(String(next.length), soundEnabled, 1.0);
      return next;
    });
  };

  const handleAnswerPick = (val: number) => {
    if (feedback === 'correct') return;
    setSelectedChoice(val);
    if (val === current.answer) {
      setFeedback('correct');
      playSuccessSound(soundEnabled);
      speakText(`Correct! The answer is ${val}.`, soundEnabled);
    } else {
      setFeedback('retry');
      playGentleRetrySound(soundEnabled);
      speakText(`Not ${val}. Tap the pictures to count them!`, soundEnabled);
    }
  };

  const handleNext = () => {
    if (stepIndex + 1 >= ROUND_SIZE) {
      const sticker = onRoundComplete();
      setEarnedSticker(sticker);
      setIsComplete(true);
    } else {
      setStepIndex((s) => s + 1);
    }
  };

  const handleRestart = () => {
    setRoundSeed((s) => s + 1);
    setStepIndex(0);
    setIsComplete(false);
    setEarnedSticker(null);
  };

  const handleModeChange = (nextMode: string) => {
    setMode(nextMode as 'operations' | 'counting');
    setStepIndex(0);
    setIsComplete(false);
    setEarnedSticker(null);
  };

  const totalVisualItems = current.mode === 'add' ? current.a + current.b : current.a;

  return (
    <ActivityShell
      title="Counting & Math"
      subtitle="Tap objects to count aloud, then choose the matching number."
      modes={[
        { id: 'operations', label: 'Add & Subtract' },
        { id: 'counting', label: 'Count & Spot' },
      ]}
      activeMode={mode}
      onModeChange={handleModeChange}
      stepIndex={stepIndex}
      totalSteps={ROUND_SIZE}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onSpeakPrompt={() => speakText(current.story, true)}
      onBackHome={onBackHome}
      isComplete={isComplete}
      newlyEarnedSticker={earnedSticker}
      onPlayAgain={handleRestart}
      onOpenStickerBook={onOpenStickerBook}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Interactive Counting Stage */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-500">
                Tap items to count · {countedIndices.length} tapped
              </span>
              {countedIndices.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCountedIndices([])}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1 rounded-lg hover:bg-slate-100"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Count</span>
                </button>
              )}
            </div>

            <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-3 leading-snug">
              {current.story}
            </p>
          </div>

          {/* Manipulative Tray */}
          <div className="my-6 p-5 bg-slate-50 border border-slate-200 rounded-2xl">
            {current.mode === 'add' ? (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-[220px]">
                  {Array.from({ length: current.a }).map((_, idx) => {
                    const isCounted = countedIndices.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleToggleItemCount(idx)}
                        aria-label={`Item ${idx + 1}`}
                        className="p-1.5 rounded-xl hover:bg-white transition-colors min-w-[48px] min-h-[48px] flex items-center justify-center"
                      >
                        <MathManipulativeIcon type={current.itemType} counted={isCounted} />
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-3xl font-bold text-slate-400">+</span>
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-[220px]">
                  {Array.from({ length: current.b }).map((_, idx) => {
                    const globalIdx = current.a + idx;
                    const isCounted = countedIndices.includes(globalIdx);
                    return (
                      <button
                        key={globalIdx}
                        type="button"
                        onClick={() => handleToggleItemCount(globalIdx)}
                        aria-label={`Item ${globalIdx + 1}`}
                        className="p-1.5 rounded-xl hover:bg-white transition-colors min-w-[48px] min-h-[48px] flex items-center justify-center"
                      >
                        <MathManipulativeIcon type={current.itemType} counted={isCounted} />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {Array.from({ length: totalVisualItems }).map((_, idx) => {
                  const isDimmed = current.mode === 'subtract' && idx >= current.a - current.b;
                  const isCounted = countedIndices.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => !isDimmed && handleToggleItemCount(idx)}
                      aria-label={isDimmed ? `Taken away item` : `Count item ${idx + 1}`}
                      className={`p-1.5 rounded-xl transition-colors min-w-[48px] min-h-[48px] flex items-center justify-center ${
                        isDimmed ? 'cursor-default' : 'hover:bg-white'
                      }`}
                    >
                      <MathManipulativeIcon
                        type={current.itemType}
                        counted={isCounted}
                        dimmed={isDimmed}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Interactive Number Line Helper (0 - 15) */}
          <div>
            <div className="text-xs font-semibold text-slate-500 mb-2">
              Number Line Helper
            </div>
            <div className="grid grid-cols-8 sm:grid-cols-16 gap-1">
              {Array.from({ length: 16 }).map((_, n) => {
                const active = n === countedIndices.length && countedIndices.length > 0;
                const answerMatch = feedback === 'correct' && n === current.answer;
                return (
                  <div
                    key={n}
                    className={`h-8 rounded-md font-mono text-xs font-semibold tabular-nums flex items-center justify-center border ${
                      answerMatch
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : active
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {n}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Equation & Answer Deck */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="text-sm font-medium text-slate-500">
              {current.mode === 'add'
                ? 'Addition Equation'
                : current.mode === 'subtract'
                ? 'Subtraction Equation'
                : 'How many altogether?'}
            </div>

            <div className="mt-4 p-5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center font-mono text-4xl font-bold text-slate-900 tabular-nums gap-3">
              {current.mode === 'add' && (
                <>
                  <span>{current.a}</span>
                  <span className="text-sky-600">+</span>
                  <span>{current.b}</span>
                  <span className="text-slate-400">=</span>
                  <span className="w-14 h-14 rounded-xl bg-white border-2 border-slate-300 flex items-center justify-center text-sky-700">
                    {feedback === 'correct' ? current.answer : '?'}
                  </span>
                </>
              )}
              {current.mode === 'subtract' && (
                <>
                  <span>{current.a}</span>
                  <span className="text-rose-600">−</span>
                  <span>{current.b}</span>
                  <span className="text-slate-400">=</span>
                  <span className="w-14 h-14 rounded-xl bg-white border-2 border-slate-300 flex items-center justify-center text-emerald-700">
                    {feedback === 'correct' ? current.answer : '?'}
                  </span>
                </>
              )}
              {current.mode === 'count' && (
                <span>
                  Total:{' '}
                  <span className="text-sky-700">
                    {feedback === 'correct' ? current.answer : '?'}
                  </span>
                </span>
              )}
            </div>

            <div className="mt-6">
              <div className="text-sm font-semibold text-slate-700 mb-3">
                Pick the right number:
              </div>
              <div className="grid grid-cols-2 gap-3">
                {current.choices.map((num) => {
                  const chosen = selectedChoice === num;
                  const good = chosen && feedback === 'correct';
                  const retry = chosen && feedback === 'retry';
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleAnswerPick(num)}
                      className={`h-16 rounded-xl font-mono text-2xl font-bold tabular-nums border-2 transition-all duration-150 ${
                        good
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                          : retry
                          ? 'bg-amber-50 border-amber-400 text-amber-900'
                          : 'bg-white border-slate-200 text-slate-900 hover:border-sky-500 hover:bg-sky-50/40'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-3">
            <div className="text-sm font-medium">
              {feedback === 'correct' && (
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Spot on!</span>
                </span>
              )}
              {feedback === 'retry' && (
                <span className="text-amber-800">
                  Count the pictures again and try!
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={feedback !== 'correct'}
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]"
            >
              <span>{stepIndex + 1 === ROUND_SIZE ? 'Finish Round' : 'Next Problem'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </ActivityShell>
  );
};
