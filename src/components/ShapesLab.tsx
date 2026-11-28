import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PATTERN_QUESTIONS, SHAPE_RIDDLES } from '../data/curriculum';
import { ShapeKind, ShapeToken, StickerItem } from '../types';
import {
  playGentleRetrySound,
  playSuccessSound,
  playTapSound,
  speakText,
} from '../utils/audio';
import { ActivityShell } from './ActivityShell';
import { GeometricShapeSvg } from './Illustrations';

interface ShapesLabProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackHome: () => void;
  onRoundComplete: () => StickerItem | null;
  onOpenStickerBook: () => void;
}

const ROUND_SIZE = 5;

const SHAPE_LABELS: Record<ShapeKind, string> = {
  circle: 'Circle',
  triangle: 'Triangle',
  square: 'Square',
  star: 'Star',
  hexagon: 'Hexagon',
  diamond: 'Diamond',
};

export const ShapesLab: React.FC<ShapesLabProps> = ({
  soundEnabled,
  onToggleSound,
  onBackHome,
  onRoundComplete,
  onOpenStickerBook,
}) => {
  const [mode, setMode] = useState<'patterns' | 'riddles'>('patterns');
  const [stepIndex, setStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [earnedSticker, setEarnedSticker] = useState<StickerItem | null>(null);

  const [selectedPatternOption, setSelectedPatternOption] = useState<ShapeToken | null>(null);
  const [selectedShape, setSelectedShape] = useState<ShapeKind | null>(null);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');

  const currentPattern = PATTERN_QUESTIONS[stepIndex % PATTERN_QUESTIONS.length];
  const currentRiddle = SHAPE_RIDDLES[stepIndex % SHAPE_RIDDLES.length];

  React.useEffect(() => {
    setSelectedPatternOption(null);
    setSelectedShape(null);
    setFeedback('idle');
  }, [stepIndex, mode]);

  const handlePatternChoice = (opt: ShapeToken) => {
    if (feedback === 'correct') return;
    playTapSound(soundEnabled);
    setSelectedPatternOption(opt);

    const match =
      opt.shape === currentPattern.answer.shape &&
      opt.color === currentPattern.answer.color;

    if (match) {
      setFeedback('correct');
      playSuccessSound(soundEnabled);
      speakText(`Yes! ${SHAPE_LABELS[opt.shape]} completes the pattern!`, soundEnabled);
    } else {
      setFeedback('retry');
      playGentleRetrySound(soundEnabled);
      speakText(`Try saying the pattern out loud from left to right.`, soundEnabled);
    }
  };

  const handleRiddleChoice = (shape: ShapeKind) => {
    if (feedback === 'correct') return;
    playTapSound(soundEnabled);
    setSelectedShape(shape);

    if (shape === currentRiddle.answer) {
      setFeedback('correct');
      playSuccessSound(soundEnabled);
      speakText(`That is right! ${currentRiddle.fact}`, soundEnabled);
    } else {
      setFeedback('retry');
      playGentleRetrySound(soundEnabled);
      speakText(`That is a ${SHAPE_LABELS[shape]}. Listen to the clue again.`, soundEnabled);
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
    setStepIndex(0);
    setIsComplete(false);
    setEarnedSticker(null);
  };

  const handleModeChange = (nextMode: string) => {
    setMode(nextMode as 'patterns' | 'riddles');
    setStepIndex(0);
    setIsComplete(false);
    setEarnedSticker(null);
  };

  const speakCurrent = () => {
    if (mode === 'patterns') {
      const seqWords = currentPattern.sequence
        .map((item) => (item ? SHAPE_LABELS[item.shape] : 'missing shape'))
        .join(', ');
      speakText(`Complete the pattern: ${seqWords}`, true);
    } else {
      speakText(currentRiddle.question, true);
    }
  };

  return (
    <ActivityShell
      title="Shapes & Patterns"
      subtitle="Spot repeating patterns and discover shapes by their sides and corners."
      modes={[
        { id: 'patterns', label: 'Pattern Train' },
        { id: 'riddles', label: 'Shape Detective' },
      ]}
      activeMode={mode}
      onModeChange={handleModeChange}
      stepIndex={stepIndex}
      totalSteps={ROUND_SIZE}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onSpeakPrompt={speakCurrent}
      onBackHome={onBackHome}
      isComplete={isComplete}
      newlyEarnedSticker={earnedSticker}
      onPlayAgain={handleRestart}
      onOpenStickerBook={onOpenStickerBook}
    >
      {mode === 'patterns' ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-sm font-medium text-slate-500">
                {currentPattern.ruleLabel}
              </span>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                Which shape fits in the empty spot?
              </h2>
            </div>
          </div>

          {/* Pattern Train Track */}
          <div className="my-8 p-5 sm:p-6 bg-slate-50 border border-slate-200 rounded-2xl">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {currentPattern.sequence.map((token, idx) => {
                const isBlank = token === null;
                const filledToken =
                  isBlank && feedback === 'correct' ? currentPattern.answer : token;

                return (
                  <div
                    key={idx}
                    className={`h-24 sm:h-28 rounded-2xl flex flex-col items-center justify-center border-2 transition-colors ${
                      isBlank
                        ? feedback === 'correct'
                          ? 'bg-emerald-50 border-emerald-500'
                          : 'bg-white border-dashed border-sky-500'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    {filledToken ? (
                      <>
                        <GeometricShapeSvg
                          shape={filledToken.shape}
                          color={filledToken.color}
                          className="w-12 h-12 sm:w-14 sm:h-14"
                        />
                        <span className="text-xs font-medium text-slate-600 mt-1">
                          {SHAPE_LABELS[filledToken.shape]}
                        </span>
                      </>
                    ) : (
                      <span className="font-display text-2xl font-bold text-sky-600">
                        ?
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Options */}
          <div>
            <div className="text-sm font-semibold text-slate-700 mb-3">
              Choose the missing shape:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {currentPattern.options.map((opt, idx) => {
                const chosen =
                  selectedPatternOption?.shape === opt.shape &&
                  selectedPatternOption?.color === opt.color;
                const good = chosen && feedback === 'correct';
                const retry = chosen && feedback === 'retry';

                return (
                  <button
                    key={`${opt.shape}-${opt.color}-${idx}`}
                    type="button"
                    onClick={() => handlePatternChoice(opt)}
                    className={`p-5 rounded-2xl border-2 flex items-center justify-center gap-4 transition-all duration-150 min-h-[88px] ${
                      good
                        ? 'bg-emerald-50 border-emerald-500'
                        : retry
                        ? 'bg-amber-50 border-amber-400'
                        : 'bg-white border-slate-200 hover:border-sky-500 hover:bg-sky-50/40'
                    }`}
                  >
                    <GeometricShapeSvg
                      shape={opt.shape}
                      color={opt.color}
                      className="w-14 h-14"
                    />
                    <span className="font-display text-xl font-bold text-slate-900">
                      {SHAPE_LABELS[opt.shape]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm font-medium">
              {feedback === 'correct' && (
                <span className="inline-flex items-center gap-2 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Great pattern spotting!</span>
                </span>
              )}
              {feedback === 'retry' && (
                <span className="text-amber-800">
                  Say the shapes out loud in order to hear what comes next.
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={feedback !== 'correct'}
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]"
            >
              <span>{stepIndex + 1 === ROUND_SIZE ? 'Finish Round' : 'Next Pattern'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        /* Shape Detective Mode */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-sm font-medium text-slate-500">
                Shape Clue {stepIndex + 1}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 leading-snug">
                {currentRiddle.question}
              </h2>
            </div>

            {feedback === 'correct' && (
              <div className="mt-6 p-5 bg-emerald-50 border border-emerald-200 rounded-2xl">
                <div className="inline-flex items-center gap-2 text-emerald-800 font-semibold text-sm mb-1">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>You found the {SHAPE_LABELS[currentRiddle.answer]}!</span>
                </div>
                <p className="text-sm text-emerald-900 mt-1">{currentRiddle.fact}</p>
              </div>
            )}

            {feedback === 'retry' && (
              <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl text-sm text-amber-900">
                Count the straight sides on each shape and try again!
              </div>
            )}
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-4">
              {currentRiddle.options.map((shape, idx) => {
                const colors: ShapeToken['color'][] = ['sky', 'amber', 'emerald', 'indigo'];
                const chosen = selectedShape === shape;
                const good = chosen && feedback === 'correct';
                const retry = chosen && feedback === 'retry';

                return (
                  <button
                    key={shape}
                    type="button"
                    onClick={() => handleRiddleChoice(shape)}
                    className={`p-6 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 transition-all duration-150 min-h-[150px] ${
                      good
                        ? 'bg-emerald-50 border-emerald-500'
                        : retry
                        ? 'bg-amber-50 border-amber-400'
                        : 'bg-white border-slate-200 hover:border-sky-500 hover:bg-sky-50/40'
                    }`}
                  >
                    <GeometricShapeSvg
                      shape={shape}
                      color={colors[idx % colors.length]}
                      className="w-16 h-16"
                    />
                    <span className="font-display text-xl font-bold text-slate-900">
                      {SHAPE_LABELS[shape]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                disabled={feedback !== 'correct'}
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]"
              >
                <span>{stepIndex + 1 === ROUND_SIZE ? 'Finish Round' : 'Next Clue'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ActivityShell>
  );
};
