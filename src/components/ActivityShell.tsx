import React from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { StickerItem } from '../types';
import { StickerGraphic } from './Illustrations';

interface ModeTab {
  id: string;
  label: string;
}

interface ActivityShellProps {
  title: string;
  subtitle: string;
  modes: ModeTab[];
  activeMode: string;
  onModeChange: (modeId: string) => void;
  stepIndex: number;
  totalSteps: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSpeakPrompt?: () => void;
  onBackHome: () => void;
  isComplete?: boolean;
  newlyEarnedSticker?: StickerItem | null;
  onPlayAgain?: () => void;
  onOpenStickerBook?: () => void;
  children: React.ReactNode;
}

export const ActivityShell: React.FC<ActivityShellProps> = ({
  title,
  subtitle,
  modes,
  activeMode,
  onModeChange,
  stepIndex,
  totalSteps,
  soundEnabled,
  onToggleSound,
  onSpeakPrompt,
  onBackHome,
  isComplete = false,
  newlyEarnedSticker = null,
  onPlayAgain,
  onOpenStickerBook,
  children,
}) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Workspace Control Strip (below the global top bar) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex items-start sm:items-center gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Home</span>
          </button>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {title}
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">{subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {modes.length > 1 && (
            <div
              role="tablist"
              aria-label={`${title} modes`}
              className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-xl"
            >
              {modes.map((m) => {
                const active = m.id === activeMode;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onModeChange(m.id)}
                    className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          )}

          {onSpeakPrompt && (
            <button
              type="button"
              onClick={onSpeakPrompt}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-xl hover:bg-sky-100 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Read Aloud</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Sound Off</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Step Progress Trail */}
      {totalSteps > 0 && (
        <div className="flex items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-2 flex-1 max-w-md" aria-label={`Step ${Math.min(stepIndex + 1, totalSteps)} of ${totalSteps}`}>
            {Array.from({ length: totalSteps }).map((_, idx) => {
              const done = isComplete || idx < stepIndex;
              const current = !isComplete && idx === stepIndex;
              return (
                <div
                  key={idx}
                  className={`h-3 flex-1 rounded-full transition-colors duration-200 ${
                    done
                      ? 'bg-emerald-500'
                      : current
                      ? 'bg-sky-600'
                      : 'bg-slate-200'
                  }`}
                />
              );
            })}
          </div>
          <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums whitespace-nowrap shrink-0">
            {isComplete ? `${totalSteps} / ${totalSteps} Done` : `Question ${stepIndex + 1} of ${totalSteps}`}
          </span>
        </div>
      )}

      {/* Main Content or Completion Screen */}
      {isComplete ? (
        <div className="mt-4 bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-sm mb-3">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span>Round Complete</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-slate-900">
            Wonderful work today!
          </h2>
          <p className="text-slate-600 mt-2 text-base">
            You finished all {totalSteps} challenges in {title}.
          </p>

          {newlyEarnedSticker && (
            <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-2xl inline-flex flex-col items-center">
              <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-3">
                New Sticker Earned
              </span>
              <StickerGraphic
                iconKey={newlyEarnedSticker.iconKey}
                color={newlyEarnedSticker.color}
                earned={true}
              />
              <div className="font-display font-bold text-lg text-slate-900 mt-3">
                {newlyEarnedSticker.title}
              </div>
              <div className="text-sm text-slate-600 mt-0.5">
                {newlyEarnedSticker.description}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {onPlayAgain && (
              <button
                type="button"
                onClick={onPlayAgain}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors min-h-[48px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Play Another Round</span>
              </button>
            )}
            {onOpenStickerBook && (
              <button
                type="button"
                onClick={onOpenStickerBook}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors min-h-[48px]"
              >
                <span>Open Sticker Book</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-2">{children}</div>
      )}
    </section>
  );
};
