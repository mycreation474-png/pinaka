export type SubjectId = 'words' | 'math' | 'shapes' | 'clock' | 'world';

export type AppView = 'home' | SubjectId | 'stickers';

export interface SubjectInfo {
  id: SubjectId;
  title: string;
  subtitle: string;
  meta: string;
  image: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

export interface StickerItem {
  id: string;
  title: string;
  subject: SubjectId | 'milestone';
  description: string;
  color: string;
  iconKey:
    | 'fox'
    | 'apple'
    | 'book'
    | 'abacus'
    | 'rocket'
    | 'star'
    | 'sun'
    | 'moon'
    | 'butterfly'
    | 'sprout'
    | 'planet'
    | 'owl'
    | 'rainbow'
    | 'crown'
    | 'trophy';
}

export type ShapeKind = 'circle' | 'triangle' | 'square' | 'star' | 'hexagon' | 'diamond';

export interface ShapeToken {
  shape: ShapeKind;
  color: 'sky' | 'rose' | 'amber' | 'emerald' | 'indigo';
}

export interface ProgressState {
  earnedStickers: string[];
  roundsCompleted: Record<SubjectId, number>;
  exploredToday: SubjectId[];
  lastActiveDate: string;
  soundEnabled: boolean;
  childName: string;
}
