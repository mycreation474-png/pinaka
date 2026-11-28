import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ClockLab } from './components/ClockLab';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MathLab } from './components/MathLab';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ShapesLab } from './components/ShapesLab';
import { StickerBookView } from './components/StickerBookView';
import { WordsLab } from './components/WordsLab';
import { WorldLab } from './components/WorldLab';
import { STICKERS } from './data/curriculum';
import { AppView, ProgressState, StickerItem, SubjectId } from './types';
import { playCelebrationSound, stopSpeaking } from './utils/audio';

const STORAGE_KEY = 'sprout_studio_progress_v1';

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultProgress(): ProgressState {
  return {
    earnedStickers: [],
    roundsCompleted: {
      words: 0,
      math: 0,
      shapes: 0,
      clock: 0,
      world: 0,
    },
    exploredToday: [],
    lastActiveDate: getTodayKey(),
    soundEnabled: true,
    childName: '',
  };
}

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const today = getTodayKey();
    const isSameDay = parsed.lastActiveDate === today;

    return {
      earnedStickers: Array.isArray(parsed.earnedStickers) ? parsed.earnedStickers : [],
      roundsCompleted: {
        words: parsed.roundsCompleted?.words ?? 0,
        math: parsed.roundsCompleted?.math ?? 0,
        shapes: parsed.roundsCompleted?.shapes ?? 0,
        clock: parsed.roundsCompleted?.clock ?? 0,
        world: parsed.roundsCompleted?.world ?? 0,
      },
      exploredToday: isSameDay && Array.isArray(parsed.exploredToday) ? parsed.exploredToday : [],
      lastActiveDate: today,
      soundEnabled: parsed.soundEnabled ?? true,
      childName: typeof parsed.childName === 'string' ? parsed.childName : '',
    };
  } catch {
    return getDefaultProgress();
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [showParentGuide, setShowParentGuide] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleNavigate = (nextView: AppView) => {
    stopSpeaking();
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubject = (subject: SubjectId) => {
    setProgress((prev) => {
      const explored = prev.exploredToday.includes(subject)
        ? prev.exploredToday
        : [...prev.exploredToday, subject];
      return {
        ...prev,
        exploredToday: explored,
        lastActiveDate: getTodayKey(),
      };
    });
    handleNavigate(subject);
  };

  const handleRoundComplete = (subject: SubjectId): StickerItem | null => {
    playCelebrationSound(progress.soundEnabled);

    let unlockedNow: StickerItem | null = null;

    setProgress((prev) => {
      const nextRounds = {
        ...prev.roundsCompleted,
        [subject]: (prev.roundsCompleted[subject] || 0) + 1,
      };
      const explored = prev.exploredToday.includes(subject)
        ? prev.exploredToday
        : [...prev.exploredToday, subject];

      const earnedSet = new Set(prev.earnedStickers);

      // Unlock next unearned sticker for this subject
      const subjectStickers = STICKERS.filter((s) => s.subject === subject);
      const nextSubjectSticker = subjectStickers.find((s) => !earnedSet.has(s.id));
      if (nextSubjectSticker) {
        earnedSet.add(nextSubjectSticker.id);
        unlockedNow = nextSubjectSticker;
      }

      // Check milestone stickers
      if (explored.length >= 3 && !earnedSet.has('sticker_crown')) {
        earnedSet.add('sticker_crown');
        if (!unlockedNow) {
          unlockedNow = STICKERS.find((s) => s.id === 'sticker_crown') || null;
        }
      }
      if (earnedSet.size >= 8 && !earnedSet.has('sticker_trophy')) {
        earnedSet.add('sticker_trophy');
        if (!unlockedNow) {
          unlockedNow = STICKERS.find((s) => s.id === 'sticker_trophy') || null;
        }
      }

      // Fallback: if all subject stickers were already earned, show one of her earned stickers
      if (!unlockedNow && subjectStickers.length > 0) {
        unlockedNow = subjectStickers[subjectStickers.length - 1];
      }

      return {
        ...prev,
        roundsCompleted: nextRounds,
        exploredToday: explored,
        earnedStickers: Array.from(earnedSet),
        lastActiveDate: getTodayKey(),
      };
    });

    return unlockedNow;
  };

  const handleToggleSound = () => {
    setProgress((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-slate-900">
      <Header currentView={view} onNavigate={(v) => {
        if (v === 'words' || v === 'math' || v === 'shapes' || v === 'clock' || v === 'world') {
          handleSelectSubject(v);
        } else {
          handleNavigate(v);
        }
      }} />

      <div className="flex-1">
        {view === 'home' && (
          <HomeView
            progress={progress}
            onSelectSubject={handleSelectSubject}
            onNavigate={handleNavigate}
            onOpenParentGuide={() => setShowParentGuide(true)}
          />
        )}

        {view === 'words' && (
          <WordsLab
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onBackHome={() => handleNavigate('home')}
            onRoundComplete={() => handleRoundComplete('words')}
            onOpenStickerBook={() => handleNavigate('stickers')}
          />
        )}

        {view === 'math' && (
          <MathLab
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onBackHome={() => handleNavigate('home')}
            onRoundComplete={() => handleRoundComplete('math')}
            onOpenStickerBook={() => handleNavigate('stickers')}
          />
        )}

        {view === 'shapes' && (
          <ShapesLab
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onBackHome={() => handleNavigate('home')}
            onRoundComplete={() => handleRoundComplete('shapes')}
            onOpenStickerBook={() => handleNavigate('stickers')}
          />
        )}

        {view === 'clock' && (
          <ClockLab
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onBackHome={() => handleNavigate('home')}
            onRoundComplete={() => handleRoundComplete('clock')}
            onOpenStickerBook={() => handleNavigate('stickers')}
          />
        )}

        {view === 'world' && (
          <WorldLab
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onBackHome={() => handleNavigate('home')}
            onRoundComplete={() => handleRoundComplete('world')}
            onOpenStickerBook={() => handleNavigate('stickers')}
          />
        )}

        {view === 'stickers' && (
          <StickerBookView
            progress={progress}
            onBackHome={() => handleNavigate('home')}
            onUpdateChildName={(name) =>
              setProgress((prev) => ({ ...prev, childName: name }))
            }
            onResetProgress={() => setProgress(getDefaultProgress())}
          />
        )}
      </div>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>Sprout Studio · Age 6 Early Learning</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setShowParentGuide(true)}
              className="hover:text-slate-800 hover:underline"
            >
              Parent Guide
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('stickers')}
              className="hover:text-slate-800 hover:underline"
            >
              Sticker Book
            </button>
          </div>
        </div>
      </footer>

      {/* Parent Guide Modal */}
      {showParentGuide && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="parent-guide-title"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="parent-guide-title"
                  className="font-display text-2xl font-bold text-slate-900"
                >
                  Parent Guide
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Tips for studying together with your 6-year-old
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowParentGuide(false)}
                aria-label="Close Parent Guide"
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-slate-700 leading-relaxed">
              <div>
                <h3 className="font-display font-bold text-slate-900">
                  Short, Happy Sessions (10–15 Minutes)
                </h3>
                <p className="mt-0.5">
                  Each round has 5 quick challenges. Finishing a round awards a
                  new sticker in her Sticker Book without timers or stressful
                  penalties.
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900">
                  Sound & Read-Aloud Support
                </h3>
                <p className="mt-0.5">
                  Tapping letter tiles, counting apples, or pressing Read Aloud
                  speaks prompts gently aloud so emerging readers can play
                  independently.
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900">
                  Privacy & Offline Progress
                </h3>
                <p className="mt-0.5">
                  All stickers and completed rounds are saved locally in your
                  browser with no ads, external links, or accounts required.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setShowParentGuide(false)}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
      <OfflineIndicator />
    </div>
  );
}
