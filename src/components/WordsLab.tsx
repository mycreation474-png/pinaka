import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, Volume2 } from 'lucide-react';
import { RHYME_PROMPTS, WORD_PROMPTS } from '../data/curriculum';
import { StickerItem } from '../types';
import {
  playGentleRetrySound,
  playSuccessSound,
  playTapSound,
  speakText,
} from '../utils/audio';
import { ActivityShell } from './ActivityShell';
import { WordIllustration } from './Illustrations';

interface WordsLabProps {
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

export const WordsLab: React.FC<WordsLabProps> = ({
  soundEnabled,
  onToggleSound,
  onBackHome,
  onRoundComplete,
  onOpenStickerBook,
}) => {
  const [mode, setMode] = useState<'spell' | 'rhyme'>('spell');
  const [roundSeed, setRoundSeed] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [earnedSticker, setEarnedSticker] = useState<StickerItem | null>(null);

  // Spell mode state
  const [placedTileIndices, setPlacedTileIndices] = useState<(number | null)[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [showSoundHint, setShowSoundHint] = useState(false);

  // Rhyme mode state
  const [selectedRhyme, setSelectedRhyme] = useState<string | null>(null);

  const spellDeck = useMemo(() => {
    return shuffleArray(WORD_PROMPTS).slice(0, ROUND_SIZE);
  }, [roundSeed]);

  const rhymeDeck = useMemo(() => {
    return shuffleArray(RHYME_PROMPTS).slice(0, ROUND_SIZE);
  }, [roundSeed]);

  const currentSpell = spellDeck[stepIndex] || spellDeck[0];
  const currentRhyme = rhymeDeck[stepIndex] || rhymeDeck[0];

  const letterBank = useMemo(() => {
    const letters = [...currentSpell.word.split(''), ...currentSpell.extraLetters];
    return shuffleArray(
      letters.map((char, idx) => ({
        id: `${currentSpell.word}-${roundSeed}-${stepIndex}-${idx}`,
        char,
      }))
    );
  }, [currentSpell, roundSeed, stepIndex]);

  // Reset slot array when word changes
  React.useEffect(() => {
    setPlacedTileIndices(Array(currentSpell.word.length).fill(null));
    setFeedback('idle');
    setShowSoundHint(false);
    setSelectedRhyme(null);
  }, [stepIndex, mode, roundSeed, currentSpell.word.length]);

  const handleSpeakPrompt = () => {
    if (mode === 'spell') {
      speakText(`${currentSpell.word}. ${currentSpell.hint}`, true);
    } else {
      speakText(currentRhyme.question, true);
    }
  };

  const handleTilePick = (bankIdx: number) => {
    if (feedback === 'correct') return;
    if (placedTileIndices.includes(bankIdx)) return;

    const char = letterBank[bankIdx].char;
    playTapSound(soundEnabled);
    speakText(char.toLowerCase(), soundEnabled, 0.95);

    const nextEmpty = placedTileIndices.findIndex((val) => val === null);
    if (nextEmpty === -1) return;

    const updated = [...placedTileIndices];
    updated[nextEmpty] = bankIdx;
    setPlacedTileIndices(updated);
    setFeedback('idle');

    // Check automatically if all slots are filled
    if (updated.every((v) => v !== null)) {
      const builtWord = updated.map((idx) => letterBank[idx!].char).join('');
      if (builtWord === currentSpell.word) {
        setFeedback('correct');
        playSuccessSound(soundEnabled);
        speakText(`Great job! ${currentSpell.word}!`, soundEnabled);
      } else {
        setFeedback('retry');
        playGentleRetrySound(soundEnabled);
      }
    }
  };

  const handleSlotClear = (slotIdx: number) => {
    if (feedback === 'correct') return;
    if (placedTileIndices[slotIdx] === null) return;
    playTapSound(soundEnabled);
    const updated = [...placedTileIndices];
    updated[slotIdx] = null;
    setPlacedTileIndices(updated);
    setFeedback('idle');
  };

  const handleClearAll = () => {
    if (feedback === 'correct') return;
    playTapSound(soundEnabled);
    setPlacedTileIndices(Array(currentSpell.word.length).fill(null));
    setFeedback('idle');
  };

  const handleRhymeChoice = (word: string, isCorrect: boolean) => {
    if (feedback === 'correct') return;
    setSelectedRhyme(word);
    if (isCorrect) {
      setFeedback('correct');
      playSuccessSound(soundEnabled);
      speakText(`Yes! ${currentRhyme.targetWord} and ${word} rhyme!`, soundEnabled);
    } else {
      setFeedback('retry');
      playGentleRetrySound(soundEnabled);
      speakText(`${word}. Try listening to the ending sound.`, soundEnabled);
    }
  };

  const handleNextStep = () => {
    if (stepIndex + 1 >= ROUND_SIZE) {
      const sticker = onRoundComplete();
      setEarnedSticker(sticker);
      setIsComplete(true);
    } else {
      setStepIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setRoundSeed((s) => s + 1);
    setStepIndex(0);
    setIsComplete(false);
    setEarnedSticker(null);
  };

  const handleModeChange = (nextMode: string) => {
    setMode(nextMode as 'spell' | 'rhyme');
    setStepIndex(0);
    setIsComplete(false);
    setEarnedSticker(null);
  };

  return (
    <ActivityShell
      title="Words & Phonics"
      subtitle="Tap letter tiles to spell words or match rhyming sounds."
      modes={[
        { id: 'spell', label: 'Build the Word' },
        { id: 'rhyme', label: 'Rhyme Match' },
      ]}
      activeMode={mode}
      onModeChange={handleModeChange}
      stepIndex={stepIndex}
      totalSteps={ROUND_SIZE}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onSpeakPrompt={handleSpeakPrompt}
      onBackHome={onBackHome}
      isComplete={isComplete}
      newlyEarnedSticker={earnedSticker}
      onPlayAgain={handleRestart}
      onOpenStickerBook={onOpenStickerBook}
    >
      {mode === 'spell' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Stage: Picture & Letter Slots */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-500">
                Picture Clue · {currentSpell.word.length} Letters
              </span>
              <button
                type="button"
                onClick={() => {
                  setShowSoundHint((prev) => !prev);
                  speakText(currentSpell.phoneticHint, soundEnabled, 0.78);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 px-3 py-1.5 rounded-lg hover:bg-sky-50 transition-colors"
              >
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                <span>Sound Hint</span>
              </button>
            </div>

            <div className="my-6 flex flex-col items-center text-center">
              <div className="w-36 h-36 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-center justify-center p-4">
                <WordIllustration name={currentSpell.illustrationKey} className="w-28 h-28" />
              </div>
              <p className="mt-4 text-lg font-medium text-slate-800 max-w-md">
                {currentSpell.hint}
              </p>
              {showSoundHint && (
                <p className="mt-2 font-mono text-sm font-semibold text-sky-700 bg-sky-50 px-3 py-1.5 rounded-lg">
                  Sounds: {currentSpell.phoneticHint}
                </p>
              )}
            </div>

            {/* Word Slots */}
            <div className="flex flex-wrap items-center justify-center gap-3 my-2">
              {placedTileIndices.map((bankIdx, slotIdx) => {
                const char = bankIdx !== null ? letterBank[bankIdx].char : '';
                const isCorrect = feedback === 'correct';
                const isRetry = feedback === 'retry';
                return (
                  <button
                    key={slotIdx}
                    type="button"
                    onClick={() => handleSlotClear(slotIdx)}
                    aria-label={char ? `Remove letter ${char}` : `Empty letter slot ${slotIdx + 1}`}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl font-display text-3xl sm:text-4xl font-bold flex items-center justify-center border-2 transition-all duration-150 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : isRetry
                        ? 'bg-amber-50 border-amber-400 text-amber-900'
                        : char
                        ? 'bg-white border-sky-600 text-slate-900 hover:bg-slate-50'
                        : 'bg-slate-50 border-dashed border-slate-300 text-slate-300'
                    }`}
                  >
                    {char}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 min-h-[48px] flex items-center justify-center">
              {feedback === 'correct' && (
                <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-base">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Nice! You spelled {currentSpell.word}!</span>
                </div>
              )}
              {feedback === 'retry' && (
                <span className="text-amber-800 font-medium text-sm">
                  Almost! Tap a letter above to swap it and try again.
                </span>
              )}
            </div>
          </div>

          {/* Right Control Deck: Letter Tiles & Next */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Letter Tiles
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Tap a wooden letter tile to put it in the next box.
              </p>

              <div className="grid grid-cols-3 gap-3 mt-6">
                {letterBank.map((tile, idx) => {
                  const used = placedTileIndices.includes(idx);
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      disabled={used || feedback === 'correct'}
                      onClick={() => handleTilePick(idx)}
                      className={`h-16 sm:h-20 rounded-xl font-display text-3xl font-bold border transition-all duration-150 ${
                        used
                          ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed'
                          : 'bg-amber-50/70 border-amber-300 text-slate-900 hover:bg-amber-100 hover:-translate-y-0.5 active:translate-y-0 shadow-xs'
                      }`}
                    >
                      {tile.char}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleClearAll}
                disabled={feedback === 'correct'}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors disabled:opacity-40 min-h-[48px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Clear</span>
              </button>

              <button
                type="button"
                onClick={handleNextStep}
                disabled={feedback !== 'correct'}
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]"
              >
                <span>{stepIndex + 1 === ROUND_SIZE ? 'Finish Round' : 'Next Word'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Rhyme Match Mode */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center text-center">
            <span className="text-sm font-medium text-slate-500 mb-4">
              Target Word
            </span>
            <div className="w-36 h-36 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center p-4">
              <WordIllustration name={currentRhyme.targetIllustration} className="w-28 h-28" />
            </div>
            <div className="font-display text-4xl font-bold text-slate-900 mt-4 tracking-wide">
              {currentRhyme.targetWord}
            </div>
            <button
              type="button"
              onClick={() => speakText(currentRhyme.targetWord, true)}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-sky-700 bg-sky-50 rounded-xl hover:bg-sky-100 transition-colors min-h-[44px]"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Hear Word</span>
            </button>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {currentRhyme.question}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Rhyming words end with the same sound. Tap the picture that rhymes!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                {currentRhyme.options.map((opt) => {
                  const chosen = selectedRhyme === opt.word;
                  const showGood = chosen && feedback === 'correct';
                  const showTry = chosen && feedback === 'retry';
                  return (
                    <button
                      key={opt.word}
                      type="button"
                      onClick={() => handleRhymeChoice(opt.word, opt.isCorrect)}
                      className={`p-5 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all duration-150 min-h-[160px] ${
                        showGood
                          ? 'bg-emerald-50 border-emerald-500'
                          : showTry
                          ? 'bg-amber-50 border-amber-400'
                          : 'bg-white border-slate-200 hover:border-sky-400 hover:bg-sky-50/40'
                      }`}
                    >
                      <WordIllustration name={opt.illustration} className="w-20 h-20" />
                      <span className="font-display text-xl font-bold text-slate-900">
                        {opt.word}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
              <div className="text-sm font-medium">
                {feedback === 'correct' && (
                  <span className="inline-flex items-center gap-2 text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Yes! They sound alike at the end!</span>
                  </span>
                )}
                {feedback === 'retry' && (
                  <span className="text-amber-800">
                    Listen to the ending sound and try another word.
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleNextStep}
                disabled={feedback !== 'correct'}
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]"
              >
                <span>{stepIndex + 1 === ROUND_SIZE ? 'Finish Round' : 'Next Rhyme'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ActivityShell>
  );
};
