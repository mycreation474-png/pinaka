import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Moon, Sun, Volume2 } from 'lucide-react';
import { CLOCK_QUESTIONS, CLOCK_ROUTINES } from '../data/curriculum';
import { StickerItem } from '../types';
import {
  playGentleRetrySound,
  playSuccessSound,
  playTapSound,
  speakText,
} from '../utils/audio';
import { ActivityShell } from './ActivityShell';

interface ClockLabProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackHome: () => void;
  onRoundComplete: () => StickerItem | null;
  onOpenStickerBook: () => void;
}

const ROUND_SIZE = CLOCK_QUESTIONS.length;

function formatClockText(hour: number, minute: 0 | 30): string {
  const minStr = minute === 0 ? '00' : '30';
  return `${hour}:${minStr}`;
}

function speakClockTime(hour: number, minute: 0 | 30, enabled: boolean, extra?: string) {
  const spoken = minute === 0 ? `${hour} o'clock` : `half past ${hour}, or ${hour} thirty`;
  speakText(extra ? `${spoken}. ${extra}` : spoken, enabled);
}

const AnalogClockFace: React.FC<{ hour: number; minute: 0 | 30 }> = ({
  hour,
  minute,
}) => {
  const hourAngle = (hour % 12) * 30 + (minute === 30 ? 15 : 0);
  const minuteAngle = minute === 30 ? 180 : 0;

  return (
    <svg viewBox="0 0 240 240" className="w-64 h-64 sm:w-72 sm:h-72 mx-auto" aria-label={`Analog clock showing ${formatClockText(hour, minute)}`}>
      {/* Outer Frame */}
      <circle cx="120" cy="120" r="112" fill="#FFFFFF" stroke="#1E293B" strokeWidth="6" />
      <circle cx="120" cy="120" r="102" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />

      {/* Tick Marks */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = ((i + 1) * 30 * Math.PI) / 180;
        const x1 = 120 + 88 * Math.sin(angle);
        const y1 = 120 - 88 * Math.cos(angle);
        const x2 = 120 + 96 * Math.sin(angle);
        const y2 = 120 - 96 * Math.cos(angle);
        const numX = 120 + 74 * Math.sin(angle);
        const numY = 120 - 74 * Math.cos(angle);

        return (
          <g key={i}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#64748B"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <text
              x={numX}
              y={numY + 6}
              textAnchor="middle"
              className="font-display font-bold fill-slate-800"
              style={{ fontSize: '18px' }}
            >
              {i + 1}
            </text>
          </g>
        );
      })}

      {/* Long Minute Hand (Coral) */}
      <g
        style={{
          transform: `rotate(${minuteAngle}deg)`,
          transformOrigin: '120px 120px',
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <line
          x1="120"
          y1="120"
          x2="120"
          y2="34"
          stroke="#E11D48"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </g>

      {/* Short Hour Hand (Blue) */}
      <g
        style={{
          transform: `rotate(${hourAngle}deg)`,
          transformOrigin: '120px 120px',
          transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <line
          x1="120"
          y1="120"
          x2="120"
          y2="62"
          stroke="#0284C7"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </g>

      {/* Center Pin */}
      <circle cx="120" cy="120" r="8" fill="#1E293B" />
      <circle cx="120" cy="120" r="3" fill="#FFFFFF" />
    </svg>
  );
};

export const ClockLab: React.FC<ClockLabProps> = ({
  soundEnabled,
  onToggleSound,
  onBackHome,
  onRoundComplete,
  onOpenStickerBook,
}) => {
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore');
  const [hour, setHour] = useState<number>(7);
  const [minute, setMinute] = useState<0 | 30>(0);
  const [period, setPeriod] = useState<'AM' | 'PM'>('AM');
  const [activeNote, setActiveNote] = useState<string>('Wake Up & Breakfast');

  // Quiz state
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [isComplete, setIsComplete] = useState(false);
  const [earnedSticker, setEarnedSticker] = useState<StickerItem | null>(null);

  const currentQ = CLOCK_QUESTIONS[stepIndex] || CLOCK_QUESTIONS[0];

  const handleExploreHour = (h: number) => {
    playTapSound(soundEnabled);
    setHour(h);
    setActiveNote('');
    speakClockTime(h, minute, soundEnabled);
  };

  const handleExploreMinute = (m: 0 | 30) => {
    playTapSound(soundEnabled);
    setMinute(m);
    setActiveNote('');
    speakClockTime(hour, m, soundEnabled);
  };

  const handleRoutineClick = (r: (typeof CLOCK_ROUTINES)[number]) => {
    playTapSound(soundEnabled);
    setHour(r.hour);
    setMinute(r.minute);
    setPeriod(r.period);
    setActiveNote(`${r.title} — ${r.description}`);
    speakClockTime(r.hour, r.minute, soundEnabled, `${r.title}. ${r.description}`);
  };

  const handleQuizAnswer = (choice: string) => {
    if (feedback === 'correct') return;
    playTapSound(soundEnabled);
    setSelectedTime(choice);

    if (choice === currentQ.answerLabel) {
      setFeedback('correct');
      playSuccessSound(soundEnabled);
      speakClockTime(currentQ.hour, currentQ.minute, soundEnabled, 'Great reading!');
    } else {
      setFeedback('retry');
      playGentleRetrySound(soundEnabled);
      speakText('Look at the short blue hand first for the hour.', soundEnabled);
    }
  };

  const handleNext = () => {
    if (stepIndex + 1 >= ROUND_SIZE) {
      const sticker = onRoundComplete();
      setEarnedSticker(sticker);
      setIsComplete(true);
    } else {
      setStepIndex((s) => s + 1);
      setSelectedTime(null);
      setFeedback('idle');
    }
  };

  const handleRestart = () => {
    setStepIndex(0);
    setSelectedTime(null);
    setFeedback('idle');
    setIsComplete(false);
    setEarnedSticker(null);
  };

  const handleModeChange = (nextMode: string) => {
    setMode(nextMode as 'explore' | 'quiz');
    setStepIndex(0);
    setSelectedTime(null);
    setFeedback('idle');
    setIsComplete(false);
    setEarnedSticker(null);
  };

  return (
    <ActivityShell
      title="Time & Clock"
      subtitle="Short blue hand shows the hour. Long coral hand shows the minutes."
      modes={[
        { id: 'explore', label: 'Explore the Clock' },
        { id: 'quiz', label: 'Clock Quiz' },
      ]}
      activeMode={mode}
      onModeChange={handleModeChange}
      stepIndex={mode === 'quiz' ? stepIndex : 0}
      totalSteps={mode === 'quiz' ? ROUND_SIZE : 0}
      soundEnabled={soundEnabled}
      onToggleSound={onToggleSound}
      onSpeakPrompt={() =>
        mode === 'explore'
          ? speakClockTime(hour, minute, true)
          : speakText(currentQ.prompt, true)
      }
      onBackHome={onBackHome}
      isComplete={isComplete}
      newlyEarnedSticker={earnedSticker}
      onPlayAgain={handleRestart}
      onOpenStickerBook={onOpenStickerBook}
    >
      {mode === 'explore' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Clock Visual Stage */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
                {period === 'AM' ? (
                  <Sun className="w-4 h-4 text-amber-500" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                )}
                <span>{period === 'AM' ? 'Morning / Daytime' : 'Afternoon / Evening'}</span>
              </div>
              <button
                type="button"
                onClick={() => setPeriod((p) => (p === 'AM' ? 'PM' : 'AM'))}
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Switch AM / PM
              </button>
            </div>

            <div className="my-6">
              <AnalogClockFace hour={hour} minute={minute} />
            </div>

            {/* Digital Readout + Hand Legend */}
            <div className="w-full flex flex-col items-center gap-3">
              <div className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-mono text-3xl sm:text-4xl font-bold tabular-nums tracking-tight">
                {formatClockText(hour, minute)} <span className="text-sky-300 text-xl">{period}</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1.5 rounded bg-sky-600 inline-block" aria-hidden="true" />
                  Short Blue = Hour
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-1.5 rounded bg-rose-600 inline-block" aria-hidden="true" />
                  Long Coral = Minutes
                </span>
              </div>
              {activeNote && (
                <p className="text-sm font-medium text-indigo-900 bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-2.5 text-center mt-1">
                  {activeNote}
                </p>
              )}
            </div>
          </div>

          {/* Right Controls & Daily Routines */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Set Hour & Minutes
              </h2>
              <div className="grid grid-cols-6 gap-2 mt-3">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => handleExploreHour(h)}
                    className={`h-12 rounded-xl font-mono text-lg font-bold tabular-nums border transition-colors ${
                      hour === h
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => handleExploreMinute(0)}
                  className={`h-12 rounded-xl text-sm font-semibold border transition-colors ${
                    minute === 0
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  :00 (O’Clock)
                </button>
                <button
                  type="button"
                  onClick={() => handleExploreMinute(30)}
                  className={`h-12 rounded-xl text-sm font-semibold border transition-colors ${
                    minute === 30
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  :30 (Half Past)
                </button>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Daily Routine Times
                </h3>
                <button
                  type="button"
                  onClick={() => speakClockTime(hour, minute, true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800"
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Say Time</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CLOCK_ROUTINES.map((r) => (
                  <button
                    key={r.title}
                    type="button"
                    onClick={() => handleRoutineClick(r)}
                    className="p-3 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-left transition-colors min-h-[56px]"
                  >
                    <div className="font-mono text-xs font-semibold text-indigo-700 tabular-nums">
                      {formatClockText(r.hour, r.minute)} {r.period}
                    </div>
                    <div className="font-display font-semibold text-sm text-slate-900 mt-0.5">
                      {r.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Clock Quiz Mode */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center">
            <AnalogClockFace hour={currentQ.hour} minute={currentQ.minute} />
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-1.5 rounded bg-sky-600 inline-block" aria-hidden="true" />
                Short Blue = Hour
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-1.5 rounded bg-rose-600 inline-block" aria-hidden="true" />
                Long Coral = Minutes
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 leading-snug">
                {currentQ.prompt}
              </h2>

              <div className="grid grid-cols-2 gap-3 mt-6">
                {currentQ.choices.map((choice) => {
                  const chosen = selectedTime === choice;
                  const good = chosen && feedback === 'correct';
                  const retry = chosen && feedback === 'retry';

                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => handleQuizAnswer(choice)}
                      className={`h-16 rounded-xl font-mono text-2xl font-bold tabular-nums border-2 transition-colors ${
                        good
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                          : retry
                          ? 'bg-amber-50 border-amber-400 text-amber-900'
                          : 'bg-white border-slate-200 text-slate-900 hover:border-indigo-500 hover:bg-indigo-50/40'
                      }`}
                    >
                      {choice}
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
                    <span>Yes! It is {currentQ.answerLabel}!</span>
                  </span>
                )}
                {feedback === 'retry' && (
                  <span className="text-amber-800">
                    Check which number the short blue hand points to!
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleNext}
                disabled={feedback !== 'correct'}
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]"
              >
                <span>{stepIndex + 1 === ROUND_SIZE ? 'Finish Round' : 'Next Clock'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ActivityShell>
  );
};
