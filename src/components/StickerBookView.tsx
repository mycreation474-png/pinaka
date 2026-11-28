import React, { useState } from 'react';
import { ArrowLeft, Check, RotateCcw } from 'lucide-react';
import { STICKERS, SUBJECTS } from '../data/curriculum';
import { ProgressState } from '../types';
import { StickerGraphic } from './Illustrations';

interface StickerBookViewProps {
  progress: ProgressState;
  onBackHome: () => void;
  onUpdateChildName: (name: string) => void;
  onResetProgress: () => void;
}

export const StickerBookView: React.FC<StickerBookViewProps> = ({
  progress,
  onBackHome,
  onUpdateChildName,
  onResetProgress,
}) => {
  const [nameInput, setNameInput] = useState(progress.childName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateChildName(nameInput.trim());
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </button>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {progress.childName.trim()
                ? `${progress.childName.trim()}’s Sticker Book`
                : 'My Sticker Book'}
            </h1>
            <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
              {progress.earnedStickers.length} of {STICKERS.length} stickers collected
            </p>
          </div>
        </div>
      </div>

      {/* Sticker Grid */}
      <section aria-label="Sticker collection">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {STICKERS.map((sticker) => {
            const earned = progress.earnedStickers.includes(sticker.id);
            return (
              <div
                key={sticker.id}
                className={`p-5 rounded-2xl border flex flex-col items-center text-center transition-colors ${
                  earned
                    ? 'bg-white border-slate-200'
                    : 'bg-slate-50/70 border-slate-200/80'
                }`}
              >
                <StickerGraphic
                  iconKey={sticker.iconKey}
                  color={sticker.color}
                  earned={earned}
                />
                <div className="font-display font-bold text-base text-slate-900 mt-3">
                  {sticker.title}
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {earned ? 'Earned' : sticker.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Parent Progress & Personalization Panel */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Parent Progress Summary
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Completed study rounds saved on this device.
          </p>

          <div className="mt-5 divide-y divide-slate-100 border-t border-b border-slate-100">
            {SUBJECTS.map((subj) => {
              const count = progress.roundsCompleted[subj.id] || 0;
              return (
                <div
                  key={subj.id}
                  className="py-3 flex items-center justify-between text-sm"
                >
                  <span className="font-medium text-slate-800">{subj.title}</span>
                  <span className="font-mono font-semibold text-slate-700 tabular-nums">
                    {count} {count === 1 ? 'round' : 'rounds'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <form onSubmit={handleSaveName}>
            <label
              htmlFor="child-name-input"
              className="block font-display text-lg font-bold text-slate-900"
            >
              Personalize Greeting
            </label>
            <p className="text-xs text-slate-600 mt-1">
              Optional first name shown on the home welcome card.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <input
                id="child-name-input"
                type="text"
                maxLength={24}
                placeholder="e.g. Maya"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-sky-600 min-h-[44px]"
              />
              <button
                type="submit"
                className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors min-h-[44px] whitespace-nowrap shrink-0"
              >
                {savedNotice ? (
                  <span className="inline-flex items-center gap-1">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Saved
                  </span>
                ) : (
                  'Save'
                )}
              </button>
            </div>
          </form>

          <div className="pt-5 border-t border-slate-200">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-rose-700 transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset saved stickers and progress</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-medium text-slate-700">
                  Clear all stickers on this device?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setNameInput('');
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg"
                >
                  Yes, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
