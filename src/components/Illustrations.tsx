import React from 'react';
import { ShapeKind, ShapeToken, StickerItem } from '../types';

export const WordIllustration: React.FC<{
  name: string;
  className?: string;
}> = ({ name, className = 'w-24 h-24' }) => {
  switch (name) {
    case 'cat':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="22,40 28,15 44,32" fill="#F97316" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="78,40 72,15 56,32" fill="#F97316" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="50" cy="56" r="28" fill="#FB923C" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="50" cy="64" rx="14" ry="10" fill="#FFF7ED" />
          <circle cx="39" cy="50" r="3.5" fill="#1E293B" />
          <circle cx="61" cy="50" r="3.5" fill="#1E293B" />
          <polygon points="46,59 54,59 50,64" fill="#E11D48" />
          <line x1="18" y1="58" x2="34" y2="60" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="18" y1="65" x2="34" y2="64" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="82" y1="58" x2="66" y2="60" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="82" y1="65" x2="66" y2="64" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="50"
              x2={50 + 40 * Math.cos((deg * Math.PI) / 180)}
              y2={50 + 40 * Math.sin((deg * Math.PI) / 180)}
              stroke="#F59E0B"
              strokeWidth="6"
              strokeLinecap="round"
            />
          ))}
          <circle cx="50" cy="50" r="24" fill="#FBBF24" stroke="#1E293B" strokeWidth="3" />
          <circle cx="42" cy="46" r="2.8" fill="#1E293B" />
          <circle cx="58" cy="46" r="2.8" fill="#1E293B" />
          <path d="M42 56 Q50 63 58 56" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'fox':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="20,42 25,14 44,32" fill="#EA580C" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="80,42 75,14 56,32" fill="#EA580C" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M20 46 Q50 24 80 46 L50 84 Z" fill="#F97316" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M26 50 L50 84 L42 52 Z" fill="#FFF7ED" />
          <path d="M74 50 L50 84 L58 52 Z" fill="#FFF7ED" />
          <circle cx="38" cy="49" r="3.2" fill="#1E293B" />
          <circle cx="62" cy="49" r="3.2" fill="#1E293B" />
          <circle cx="50" cy="79" r="4.5" fill="#1E293B" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon
            points="50,12 61,36 88,39 68,57 73,84 50,71 27,84 32,57 12,39 39,36"
            fill="#FACC15"
            stroke="#1E293B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="43" cy="48" r="2.8" fill="#1E293B" />
          <circle cx="57" cy="48" r="2.8" fill="#1E293B" />
          <path d="M44 56 Q50 61 56 56" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'tree':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="42" y="58" width="16" height="28" rx="3" fill="#92400E" stroke="#1E293B" strokeWidth="3" />
          <circle cx="50" cy="40" r="22" fill="#22C55E" stroke="#1E293B" strokeWidth="3" />
          <circle cx="34" cy="48" r="14" fill="#16A34A" stroke="#1E293B" strokeWidth="3" />
          <circle cx="66" cy="48" r="14" fill="#16A34A" stroke="#1E293B" strokeWidth="3" />
          <circle cx="46" cy="36" r="3.5" fill="#EF4444" />
          <circle cx="60" cy="44" r="3.5" fill="#EF4444" />
        </svg>
      );
    case 'fish':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="72,50 90,34 90,66" fill="#0284C7" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="46" cy="50" rx="28" ry="19" fill="#38BDF8" stroke="#1E293B" strokeWidth="3" />
          <path d="M45 31 Q52 20 60 32" fill="#0284C7" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="31" cy="46" r="3.5" fill="#1E293B" />
          <path d="M26 55 Q33 59 38 55" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M62 18 A32 32 0 1 0 82 70 A24 24 0 1 1 62 18 Z"
            fill="#FDE047"
            stroke="#1E293B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="76" cy="26" r="3" fill="#6366F1" />
          <circle cx="84" cy="40" r="2" fill="#6366F1" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M16 26 Q34 22 50 30 L50 76 Q34 68 16 72 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <path d="M84 26 Q66 22 50 30 L50 76 Q66 68 84 72 Z" fill="#F1F5F9" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <line x1="24" y1="40" x2="42" y2="42" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
          <line x1="24" y1="50" x2="42" y2="52" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="58" y1="42" x2="76" y2="40" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="58" y1="52" x2="76" y2="50" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'bird':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <polygon points="75,44 90,48 75,54" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="48" cy="54" rx="26" ry="20" fill="#0EA5E9" stroke="#1E293B" strokeWidth="3" />
          <path d="M36 48 Q48 64 62 50" fill="#BAE6FD" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="64" cy="45" r="3" fill="#1E293B" />
          <line x1="42" y1="74" x2="42" y2="85" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <line x1="54" y1="74" x2="54" y2="85" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'frog':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="34" cy="34" r="10" fill="#4ADE80" stroke="#1E293B" strokeWidth="3" />
          <circle cx="66" cy="34" r="10" fill="#4ADE80" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="50" cy="58" rx="30" ry="22" fill="#22C55E" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="50" cy="66" rx="18" ry="10" fill="#BBF7D0" />
          <circle cx="34" cy="34" r="4" fill="#1E293B" />
          <circle cx="66" cy="34" r="4" fill="#1E293B" />
          <path d="M36 56 Q50 66 64 56" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="46" y="18" width="8" height="16" fill="#FDE047" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="50" cy="14" rx="4" ry="6" fill="#F97316" />
          <rect x="22" y="34" width="56" height="44" rx="8" fill="#FBCFE8" stroke="#1E293B" strokeWidth="3" />
          <path d="M22 48 Q34 56 44 48 Q56 56 66 48 Q74 54 78 48 L78 36 Q78 34 70 34 L30 34 Q22 34 22 36 Z" fill="#F43F5E" stroke="#1E293B" strokeWidth="2.5" />
        </svg>
      );
    case 'rain':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path
            d="M28 52 H72 A14 14 0 0 0 70 25 A18 18 0 0 0 36 22 A14 14 0 0 0 28 52 Z"
            fill="#E2E8F0"
            stroke="#1E293B"
            strokeWidth="3"
          />
          <line x1="34" y1="62" x2="29" y2="76" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="62" x2="45" y2="76" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <line x1="66" y1="62" x2="61" y2="76" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'hat':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M28 60 L34 26 Q50 20 66 26 L72 60 Z" fill="#6366F1" stroke="#1E293B" strokeWidth="3" />
          <rect x="29" y="50" width="42" height="10" fill="#F59E0B" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="50" cy="64" rx="36" ry="8" fill="#4F46E5" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
    case 'log':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="18" y="38" width="60" height="28" rx="12" fill="#92400E" stroke="#1E293B" strokeWidth="3" />
          <ellipse cx="74" cy="52" rx="9" ry="14" fill="#FDE68A" stroke="#1E293B" strokeWidth="3" />
          <circle cx="74" cy="52" r="3" fill="#92400E" />
        </svg>
      );
    case 'spoon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="50" cy="28" rx="16" ry="20" fill="#CBD5E1" stroke="#1E293B" strokeWidth="3" />
          <rect x="46" y="48" width="8" height="40" rx="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <path d="M22 54 L32 34 H68 L78 54 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          <rect x="14" y="50" width="72" height="20" rx="6" fill="#EF4444" stroke="#1E293B" strokeWidth="3" />
          <circle cx="32" cy="70" r="9" fill="#334155" stroke="#1E293B" strokeWidth="3" />
          <circle cx="68" cy="70" r="9" fill="#334155" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
    case 'bee':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <ellipse cx="42" cy="30" rx="12" ry="16" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="58" cy="30" rx="12" ry="16" fill="#E0F2FE" stroke="#1E293B" strokeWidth="2.5" />
          <ellipse cx="50" cy="56" rx="26" ry="18" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
          <line x1="42" y1="39" x2="42" y2="73" stroke="#1E293B" strokeWidth="5" />
          <line x1="56" y1="39" x2="56" y2="73" stroke="#1E293B" strokeWidth="5" />
          <circle cx="32" cy="52" r="3" fill="#1E293B" />
        </svg>
      );
    case 'dish':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="34" fill="#E2E8F0" stroke="#1E293B" strokeWidth="3" />
          <circle cx="50" cy="50" r="22" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
        </svg>
      );
    case 'train':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <rect x="22" y="34" width="56" height="34" rx="6" fill="#0284C7" stroke="#1E293B" strokeWidth="3" />
          <rect x="52" y="20" width="14" height="14" fill="#F59E0B" stroke="#1E293B" strokeWidth="3" />
          <circle cx="34" cy="72" r="8" fill="#334155" stroke="#1E293B" strokeWidth="3" />
          <circle cx="66" cy="72" r="8" fill="#334155" stroke="#1E293B" strokeWidth="3" />
        </svg>
      );
  }
};

export const MathManipulativeIcon: React.FC<{
  type: 'apple' | 'star' | 'ladybug' | 'block';
  counted?: boolean;
  dimmed?: boolean;
  className?: string;
}> = ({ type, counted = false, dimmed = false, className = 'w-12 h-12' }) => {
  const opacity = dimmed ? 'opacity-25' : 'opacity-100';
  return (
    <div className={`relative inline-flex items-center justify-center transition-transform duration-150 ${opacity} ${counted ? 'scale-110' : ''}`}>
      {type === 'apple' && (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <path d="M30 14 Q36 6 42 10 Q38 18 30 14" fill="#16A34A" stroke="#1E293B" strokeWidth="2" />
          <path
            d="M30 18 C18 14 10 24 12 36 C14 48 22 52 30 48 C38 52 46 48 48 36 C50 24 42 14 30 18 Z"
            fill={counted ? '#10B981' : '#E11D48'}
            stroke="#1E293B"
            strokeWidth="2.5"
          />
        </svg>
      )}
      {type === 'star' && (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <polygon
            points="30,6 37,22 54,24 41,36 45,53 30,44 15,53 19,36 6,24 23,22"
            fill={counted ? '#0EA5E9' : '#FBBF24'}
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {type === 'ladybug' && (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <circle cx="30" cy="18" r="8" fill="#1E293B" />
          <circle cx="30" cy="34" r="16" fill="#EF4444" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="30" y1="18" x2="30" y2="50" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="23" cy="30" r="2.5" fill="#1E293B" />
          <circle cx="37" cy="30" r="2.5" fill="#1E293B" />
          <circle cx="24" cy="40" r="2.5" fill="#1E293B" />
          <circle cx="36" cy="40" r="2.5" fill="#1E293B" />
        </svg>
      )}
      {type === 'block' && (
        <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
          <rect x="10" y="10" width="40" height="40" rx="8" fill={counted ? '#0EA5E9' : '#F59E0B'} stroke="#1E293B" strokeWidth="2.5" />
          <rect x="18" y="18" width="24" height="24" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
        </svg>
      )}
    </div>
  );
};

const SHAPE_FILLS: Record<ShapeToken['color'], string> = {
  sky: '#0EA5E9',
  rose: '#F43F5E',
  amber: '#F59E0B',
  emerald: '#10B981',
  indigo: '#6366F1',
};

export const GeometricShapeSvg: React.FC<{
  shape: ShapeKind;
  color?: ShapeToken['color'];
  className?: string;
}> = ({ shape, color = 'sky', className = 'w-14 h-14' }) => {
  const fill = SHAPE_FILLS[color];
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      {shape === 'circle' && (
        <circle cx="40" cy="40" r="28" fill={fill} stroke="#1E293B" strokeWidth="3" />
      )}
      {shape === 'square' && (
        <rect x="14" y="14" width="52" height="52" rx="6" fill={fill} stroke="#1E293B" strokeWidth="3" />
      )}
      {shape === 'triangle' && (
        <polygon points="40,12 68,64 12,64" fill={fill} stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
      )}
      {shape === 'diamond' && (
        <polygon points="40,10 66,40 40,70 14,40" fill={fill} stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
      )}
      {shape === 'hexagon' && (
        <polygon points="40,10 66,25 66,55 40,70 14,55 14,25" fill={fill} stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
      )}
      {shape === 'star' && (
        <polygon
          points="40,10 49,28 69,31 54,45 58,65 40,56 22,65 26,45 11,31 31,28"
          fill={fill}
          stroke="#1E293B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

export const StickerGraphic: React.FC<{
  iconKey: StickerItem['iconKey'];
  color: string;
  earned: boolean;
}> = ({ iconKey, color, earned }) => {
  const fill = earned ? color : '#CBD5E1';
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill={earned ? '#FFFFFF' : '#F1F5F9'} stroke={fill} strokeWidth="3" strokeDasharray={earned ? undefined : '5 5'} />
      {iconKey === 'fox' && (
        <path d="M22 30 L28 18 L37 27 H43 L52 18 L58 30 L40 58 Z" fill={fill} />
      )}
      {iconKey === 'apple' && (
        <circle cx="40" cy="43" r="17" fill={fill} />
      )}
      {iconKey === 'book' && (
        <rect x="22" y="25" width="36" height="30" rx="4" fill={fill} />
      )}
      {iconKey === 'abacus' && (
        <g stroke={fill} strokeWidth="4" strokeLinecap="round">
          <line x1="22" y1="30" x2="58" y2="30" />
          <line x1="22" y1="42" x2="58" y2="42" />
          <line x1="22" y1="54" x2="58" y2="54" />
        </g>
      )}
      {iconKey === 'rocket' && (
        <path d="M40 16 L52 44 L40 58 L28 44 Z" fill={fill} />
      )}
      {iconKey === 'star' && (
        <polygon points="40,18 46,33 62,35 50,46 53,61 40,54 27,61 30,46 18,35 34,33" fill={fill} />
      )}
      {iconKey === 'sun' && <circle cx="40" cy="40" r="16" fill={fill} />}
      {iconKey === 'moon' && (
        <path d="M48 22 A18 18 0 1 0 58 52 A14 14 0 1 1 48 22 Z" fill={fill} />
      )}
      {iconKey === 'butterfly' && (
        <g fill={fill}>
          <ellipse cx="29" cy="36" rx="11" ry="13" />
          <ellipse cx="51" cy="36" rx="11" ry="13" />
          <rect x="38" y="26" width="4" height="28" rx="2" fill="#1E293B" />
        </g>
      )}
      {iconKey === 'sprout' && (
        <g fill={fill}>
          <ellipse cx="32" cy="34" rx="10" ry="7" />
          <ellipse cx="48" cy="30" rx="10" ry="7" />
          <rect x="38" y="34" width="4" height="24" rx="2" />
        </g>
      )}
      {iconKey === 'planet' && (
        <g>
          <circle cx="40" cy="40" r="14" fill={fill} />
          <ellipse cx="40" cy="40" rx="25" ry="7" fill="none" stroke={fill} strokeWidth="3.5" transform="rotate(-18 40 40)" />
        </g>
      )}
      {iconKey === 'owl' && (
        <g fill={fill}>
          <circle cx="40" cy="42" r="16" />
          <circle cx="34" cy="38" r="4" fill="#FFFFFF" />
          <circle cx="46" cy="38" r="4" fill="#FFFFFF" />
        </g>
      )}
      {iconKey === 'rainbow' && (
        <g fill="none" stroke={fill} strokeWidth="4.5" strokeLinecap="round">
          <path d="M20 50 A20 20 0 0 1 60 50" />
          <path d="M27 50 A13 13 0 0 1 53 50" />
        </g>
      )}
      {iconKey === 'crown' && (
        <polygon points="20,52 24,28 34,40 40,24 46,40 56,28 60,52" fill={fill} />
      )}
      {iconKey === 'trophy' && (
        <path d="M26 24 H54 V38 C54 48 48 54 40 54 C32 54 26 48 26 38 Z" fill={fill} />
      )}
    </svg>
  );
};
