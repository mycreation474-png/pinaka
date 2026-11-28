import { ShapeKind, ShapeToken, StickerItem, SubjectInfo } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_study_desk_1795847171592.jpg';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'words',
    title: 'Words & Phonics',
    subtitle: 'Build 3- and 4-letter words, hear letter sounds, and match rhymes.',
    meta: 'Ages 5–7 · Spelling & Rhymes',
    image: '/src/assets/images/subject_words_illustration_1795847172154.jpg',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-200',
  },
  {
    id: 'math',
    title: 'Counting & Math',
    subtitle: 'Tap apples and stars to count, add, and take away up to 20.',
    meta: 'Ages 5–7 · Addition & Counting',
    image: '/src/assets/images/subject_math_illustration_1795847171669.jpg',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    accentBorder: 'border-emerald-200',
  },
  {
    id: 'shapes',
    title: 'Shapes & Patterns',
    subtitle: 'Complete colorful shape trains and spot sides and corners.',
    meta: 'Ages 5–7 · Geometry & Logic',
    image: '/src/assets/images/subject_shapes_illustration_1795847172759.jpg',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200',
  },
  {
    id: 'clock',
    title: 'Time & Clock',
    subtitle: 'Move the clock hands to learn o’clock, half past, and daily routines.',
    meta: 'Ages 5–7 · Analog & Digital',
    image: '/src/assets/images/subject_clock_illustration_1795847173376.jpg',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    accentBorder: 'border-indigo-200',
  },
  {
    id: 'world',
    title: 'Nature & World',
    subtitle: 'Discover animals, sprouting plants, weather, and our solar system.',
    meta: 'Ages 5–7 · Science Stories',
    image: '/src/assets/images/subject_world_illustration_1795847172879.jpg',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
    accentBorder: 'border-rose-200',
  },
];

export const STICKERS: StickerItem[] = [
  {
    id: 'sticker_fox',
    title: 'Clever Fox',
    subject: 'words',
    description: 'Complete a Words & Phonics round',
    color: '#EA580C',
    iconKey: 'fox',
  },
  {
    id: 'sticker_book',
    title: 'Story Reader',
    subject: 'words',
    description: 'Complete 2 rounds in Words & Phonics',
    color: '#0284C7',
    iconKey: 'book',
  },
  {
    id: 'sticker_owl',
    title: 'Wise Owl',
    subject: 'words',
    description: 'Complete 3 rounds in Words & Phonics',
    color: '#7C3AED',
    iconKey: 'owl',
  },
  {
    id: 'sticker_apple',
    title: 'Crisp Apple',
    subject: 'math',
    description: 'Complete a Counting & Math round',
    color: '#E11D48',
    iconKey: 'apple',
  },
  {
    id: 'sticker_abacus',
    title: 'Counter Star',
    subject: 'math',
    description: 'Complete 2 rounds in Counting & Math',
    color: '#059669',
    iconKey: 'abacus',
  },
  {
    id: 'sticker_star',
    title: 'Golden Star',
    subject: 'math',
    description: 'Complete 3 rounds in Counting & Math',
    color: '#D97706',
    iconKey: 'star',
  },
  {
    id: 'sticker_rocket',
    title: 'Shape Rocket',
    subject: 'shapes',
    description: 'Complete a Shapes & Patterns round',
    color: '#2563EB',
    iconKey: 'rocket',
  },
  {
    id: 'sticker_rainbow',
    title: 'Pattern Rainbow',
    subject: 'shapes',
    description: 'Complete 2 rounds in Shapes & Patterns',
    color: '#DB2777',
    iconKey: 'rainbow',
  },
  {
    id: 'sticker_sun',
    title: 'Morning Sun',
    subject: 'clock',
    description: 'Complete a Time & Clock round',
    color: '#D97706',
    iconKey: 'sun',
  },
  {
    id: 'sticker_moon',
    title: 'Sleepy Moon',
    subject: 'clock',
    description: 'Complete 2 rounds in Time & Clock',
    color: '#4F46E5',
    iconKey: 'moon',
  },
  {
    id: 'sticker_sprout',
    title: 'Little Sprout',
    subject: 'world',
    description: 'Complete a Nature & World round',
    color: '#059669',
    iconKey: 'sprout',
  },
  {
    id: 'sticker_butterfly',
    title: 'Monarch Wing',
    subject: 'world',
    description: 'Complete 2 rounds in Nature & World',
    color: '#EA580C',
    iconKey: 'butterfly',
  },
  {
    id: 'sticker_planet',
    title: 'Ringed Saturn',
    subject: 'world',
    description: 'Complete 3 rounds in Nature & World',
    color: '#0284C7',
    iconKey: 'planet',
  },
  {
    id: 'sticker_crown',
    title: 'Curiosity Crown',
    subject: 'milestone',
    description: 'Explore 3 different subjects in one day',
    color: '#D97706',
    iconKey: 'crown',
  },
  {
    id: 'sticker_trophy',
    title: 'Studio Champion',
    subject: 'milestone',
    description: 'Earn 8 or more stickers in your book',
    color: '#059669',
    iconKey: 'trophy',
  },
];

export interface WordPrompt {
  word: string;
  hint: string;
  phoneticHint: string;
  illustrationKey:
    | 'cat'
    | 'sun'
    | 'fox'
    | 'star'
    | 'tree'
    | 'fish'
    | 'moon'
    | 'book'
    | 'bird'
    | 'frog'
    | 'cake'
    | 'rain';
  extraLetters: string[];
}

export const WORD_PROMPTS: WordPrompt[] = [
  {
    word: 'CAT',
    hint: 'A soft furry pet that says meow.',
    phoneticHint: 'kuh - ah - tuh',
    illustrationKey: 'cat',
    extraLetters: ['B', 'M', 'O'],
  },
  {
    word: 'SUN',
    hint: 'Shines bright and warm in the daytime sky.',
    phoneticHint: 'sss - uh - nnn',
    illustrationKey: 'sun',
    extraLetters: ['R', 'A', 'T'],
  },
  {
    word: 'FOX',
    hint: 'An orange woodland animal with a bushy tail.',
    phoneticHint: 'fff - ah - ks',
    illustrationKey: 'fox',
    extraLetters: ['B', 'I', 'P'],
  },
  {
    word: 'STAR',
    hint: 'Twinkles high in the night sky.',
    phoneticHint: 'st - ar',
    illustrationKey: 'star',
    extraLetters: ['P', 'N', 'O'],
  },
  {
    word: 'TREE',
    hint: 'Tall plant with a wooden trunk and green leaves.',
    phoneticHint: 'tr - ee',
    illustrationKey: 'tree',
    extraLetters: ['B', 'A', 'S'],
  },
  {
    word: 'FISH',
    hint: 'Swims in rivers and oceans using fins.',
    phoneticHint: 'fff - ih - sh',
    illustrationKey: 'fish',
    extraLetters: ['D', 'O', 'M'],
  },
  {
    word: 'MOON',
    hint: 'Glows silver in the nighttime sky.',
    phoneticHint: 'mmm - oo - nnn',
    illustrationKey: 'moon',
    extraLetters: ['S', 'A', 'T'],
  },
  {
    word: 'BOOK',
    hint: 'Has pages full of stories and pictures to read.',
    phoneticHint: 'buh - oo - kuh',
    illustrationKey: 'book',
    extraLetters: ['L', 'A', 'P'],
  },
  {
    word: 'BIRD',
    hint: 'Has wings and feathers and sings in the morning.',
    phoneticHint: 'buh - er - duh',
    illustrationKey: 'bird',
    extraLetters: ['C', 'A', 'T'],
  },
  {
    word: 'FROG',
    hint: 'A green hopper that lives near ponds and says ribbit.',
    phoneticHint: 'fr - ah - guh',
    illustrationKey: 'frog',
    extraLetters: ['L', 'E', 'D'],
  },
  {
    word: 'CAKE',
    hint: 'A sweet birthday treat with frosting and candles.',
    phoneticHint: 'kuh - ay - kuh',
    illustrationKey: 'cake',
    extraLetters: ['B', 'I', 'T'],
  },
  {
    word: 'RAIN',
    hint: 'Water drops that fall gently from gray clouds.',
    phoneticHint: 'rrr - ay - nnn',
    illustrationKey: 'rain',
    extraLetters: ['S', 'O', 'P'],
  },
];

export interface RhymePrompt {
  targetWord: string;
  targetIllustration: WordPrompt['illustrationKey'];
  question: string;
  options: {
    word: string;
    illustration: WordPrompt['illustrationKey'] | 'hat' | 'log' | 'spoon' | 'coat' | 'car' | 'bee' | 'dish' | 'train';
    isCorrect: boolean;
  }[];
}

export const RHYME_PROMPTS: RhymePrompt[] = [
  {
    targetWord: 'CAT',
    targetIllustration: 'cat',
    question: 'Which word rhymes with CAT?',
    options: [
      { word: 'HAT', illustration: 'hat', isCorrect: true },
      { word: 'SUN', illustration: 'sun', isCorrect: false },
      { word: 'BOOK', illustration: 'book', isCorrect: false },
    ],
  },
  {
    targetWord: 'FROG',
    targetIllustration: 'frog',
    question: 'Which word rhymes with FROG?',
    options: [
      { word: 'FISH', illustration: 'fish', isCorrect: false },
      { word: 'LOG', illustration: 'log', isCorrect: true },
      { word: 'CAKE', illustration: 'cake', isCorrect: false },
    ],
  },
  {
    targetWord: 'MOON',
    targetIllustration: 'moon',
    question: 'Which word rhymes with MOON?',
    options: [
      { word: 'TREE', illustration: 'tree', isCorrect: false },
      { word: 'STAR', illustration: 'star', isCorrect: false },
      { word: 'SPOON', illustration: 'spoon', isCorrect: true },
    ],
  },
  {
    targetWord: 'STAR',
    targetIllustration: 'star',
    question: 'Which word rhymes with STAR?',
    options: [
      { word: 'CAR', illustration: 'car', isCorrect: true },
      { word: 'BIRD', illustration: 'bird', isCorrect: false },
      { word: 'MOON', illustration: 'moon', isCorrect: false },
    ],
  },
  {
    targetWord: 'TREE',
    targetIllustration: 'tree',
    question: 'Which word rhymes with TREE?',
    options: [
      { word: 'FOX', illustration: 'fox', isCorrect: false },
      { word: 'BEE', illustration: 'bee', isCorrect: true },
      { word: 'RAIN', illustration: 'rain', isCorrect: false },
    ],
  },
  {
    targetWord: 'FISH',
    targetIllustration: 'fish',
    question: 'Which word rhymes with FISH?',
    options: [
      { word: 'DISH', illustration: 'dish', isCorrect: true },
      { word: 'CAT', illustration: 'cat', isCorrect: false },
      { word: 'SUN', illustration: 'sun', isCorrect: false },
    ],
  },
  {
    targetWord: 'RAIN',
    targetIllustration: 'rain',
    question: 'Which word rhymes with RAIN?',
    options: [
      { word: 'FROG', illustration: 'frog', isCorrect: false },
      { word: 'BOOK', illustration: 'book', isCorrect: false },
      { word: 'TRAIN', illustration: 'train', isCorrect: true },
    ],
  },
];

export interface MathQuestion {
  id: string;
  mode: 'add' | 'subtract' | 'count';
  a: number;
  b: number;
  answer: number;
  itemType: 'apple' | 'star' | 'ladybug' | 'block';
  story: string;
  choices: number[];
}

export const MATH_QUESTIONS: MathQuestion[] = [
  {
    id: 'm1',
    mode: 'add',
    a: 3,
    b: 2,
    answer: 5,
    itemType: 'apple',
    story: 'You have 3 red apples and pick 2 green apples. How many apples altogether?',
    choices: [4, 5, 6, 7],
  },
  {
    id: 'm2',
    mode: 'add',
    a: 4,
    b: 4,
    answer: 8,
    itemType: 'star',
    story: 'Count 4 golden stars on the left and 4 blue stars on the right.',
    choices: [6, 7, 8, 9],
  },
  {
    id: 'm3',
    mode: 'subtract',
    a: 6,
    b: 2,
    answer: 4,
    itemType: 'ladybug',
    story: '6 ladybugs are resting on a leaf. 2 fly away! How many are left?',
    choices: [3, 4, 5, 8],
  },
  {
    id: 'm4',
    mode: 'add',
    a: 5,
    b: 4,
    answer: 9,
    itemType: 'block',
    story: 'Stack 5 yellow blocks and 4 blue blocks together.',
    choices: [8, 9, 10, 11],
  },
  {
    id: 'm5',
    mode: 'subtract',
    a: 8,
    b: 3,
    answer: 5,
    itemType: 'apple',
    story: 'There are 8 apples in a basket. You share 3 with a friend. How many remain?',
    choices: [4, 5, 6, 7],
  },
  {
    id: 'm6',
    mode: 'add',
    a: 6,
    b: 5,
    answer: 11,
    itemType: 'star',
    story: '6 bright stars appear at dusk, then 5 more appear. How many stars in total?',
    choices: [10, 11, 12, 13],
  },
  {
    id: 'm7',
    mode: 'subtract',
    a: 10,
    b: 4,
    answer: 6,
    itemType: 'block',
    story: 'A tower has 10 blocks. Take away 4 blocks from the top.',
    choices: [5, 6, 7, 8],
  },
  {
    id: 'm8',
    mode: 'add',
    a: 7,
    b: 5,
    answer: 12,
    itemType: 'ladybug',
    story: '7 ladybugs in the garden meet 5 more ladybugs.',
    choices: [11, 12, 13, 14],
  },
  {
    id: 'm9',
    mode: 'count',
    a: 9,
    b: 0,
    answer: 9,
    itemType: 'apple',
    story: 'Tap each apple to count them carefully. How many apples do you see?',
    choices: [7, 8, 9, 10],
  },
  {
    id: 'm10',
    mode: 'count',
    a: 12,
    b: 0,
    answer: 12,
    itemType: 'star',
    story: 'Tap each star one by one as you count! How many stars are there?',
    choices: [10, 11, 12, 13],
  },
  {
    id: 'm11',
    mode: 'count',
    a: 7,
    b: 0,
    answer: 7,
    itemType: 'ladybug',
    story: 'Count all the little spotted ladybugs in the meadow.',
    choices: [6, 7, 8, 9],
  },
  {
    id: 'm12',
    mode: 'count',
    a: 14,
    b: 0,
    answer: 14,
    itemType: 'block',
    story: 'Count all the colorful wooden blocks in the tray!',
    choices: [12, 13, 14, 15],
  },
];

export interface PatternQuestion {
  id: string;
  ruleLabel: string;
  sequence: (ShapeToken | null)[]; // null marks missing spot
  answer: ShapeToken;
  options: ShapeToken[];
}

export const PATTERN_QUESTIONS: PatternQuestion[] = [
  {
    id: 'p1',
    ruleLabel: 'AB Pattern',
    sequence: [
      { shape: 'circle', color: 'sky' },
      { shape: 'triangle', color: 'amber' },
      { shape: 'circle', color: 'sky' },
      { shape: 'triangle', color: 'amber' },
      { shape: 'circle', color: 'sky' },
      null,
    ],
    answer: { shape: 'triangle', color: 'amber' },
    options: [
      { shape: 'triangle', color: 'amber' },
      { shape: 'circle', color: 'sky' },
      { shape: 'square', color: 'emerald' },
    ],
  },
  {
    id: 'p2',
    ruleLabel: 'AAB Pattern',
    sequence: [
      { shape: 'star', color: 'amber' },
      { shape: 'star', color: 'amber' },
      { shape: 'square', color: 'indigo' },
      { shape: 'star', color: 'amber' },
      { shape: 'star', color: 'amber' },
      null,
    ],
    answer: { shape: 'square', color: 'indigo' },
    options: [
      { shape: 'star', color: 'amber' },
      { shape: 'square', color: 'indigo' },
      { shape: 'diamond', color: 'rose' },
    ],
  },
  {
    id: 'p3',
    ruleLabel: 'ABC Pattern',
    sequence: [
      { shape: 'circle', color: 'rose' },
      { shape: 'square', color: 'emerald' },
      { shape: 'triangle', color: 'sky' },
      { shape: 'circle', color: 'rose' },
      null,
      { shape: 'triangle', color: 'sky' },
    ],
    answer: { shape: 'square', color: 'emerald' },
    options: [
      { shape: 'circle', color: 'rose' },
      { shape: 'square', color: 'emerald' },
      { shape: 'hexagon', color: 'indigo' },
    ],
  },
  {
    id: 'p4',
    ruleLabel: 'Color & Shape',
    sequence: [
      { shape: 'diamond', color: 'rose' },
      { shape: 'hexagon', color: 'emerald' },
      { shape: 'diamond', color: 'rose' },
      { shape: 'hexagon', color: 'emerald' },
      null,
      { shape: 'hexagon', color: 'emerald' },
    ],
    answer: { shape: 'diamond', color: 'rose' },
    options: [
      { shape: 'diamond', color: 'rose' },
      { shape: 'hexagon', color: 'emerald' },
      { shape: 'star', color: 'amber' },
    ],
  },
  {
    id: 'p5',
    ruleLabel: 'ABB Pattern',
    sequence: [
      { shape: 'hexagon', color: 'indigo' },
      { shape: 'circle', color: 'amber' },
      { shape: 'circle', color: 'amber' },
      { shape: 'hexagon', color: 'indigo' },
      { shape: 'circle', color: 'amber' },
      null,
    ],
    answer: { shape: 'circle', color: 'amber' },
    options: [
      { shape: 'hexagon', color: 'indigo' },
      { shape: 'circle', color: 'amber' },
      { shape: 'triangle', color: 'rose' },
    ],
  },
];

export interface ShapeRiddle {
  id: string;
  question: string;
  fact: string;
  answer: ShapeKind;
  options: ShapeKind[];
}

export const SHAPE_RIDDLES: ShapeRiddle[] = [
  {
    id: 'sr1',
    question: 'Which shape has 3 straight sides and 3 pointy corners?',
    fact: 'A triangle always has 3 sides and 3 corners—like a slice of pizza or a roof!',
    answer: 'triangle',
    options: ['circle', 'triangle', 'square', 'hexagon'],
  },
  {
    id: 'sr2',
    question: 'Which shape is completely round with zero straight sides?',
    fact: 'A circle is smooth and round all the way around—like a wheel or the full moon!',
    answer: 'circle',
    options: ['square', 'diamond', 'circle', 'star'],
  },
  {
    id: 'sr3',
    question: 'Which shape has 4 equal straight sides and 4 square corners?',
    fact: 'A square has 4 sides that are all the exact same length!',
    answer: 'square',
    options: ['triangle', 'square', 'circle', 'hexagon'],
  },
  {
    id: 'sr4',
    question: 'Which shape has 6 straight sides like a honeycomb cell?',
    fact: 'Bees build honeycombs out of hexagons because 6-sided tiles fit together with no gaps!',
    answer: 'hexagon',
    options: ['hexagon', 'diamond', 'triangle', 'square'],
  },
  {
    id: 'sr5',
    question: 'Which shape has 5 bright points and sparkles in the sky?',
    fact: 'A 5-pointed star has 10 edges going in and out around its points!',
    answer: 'star',
    options: ['diamond', 'circle', 'star', 'triangle'],
  },
];

export interface ClockRoutine {
  hour: number;
  minute: 0 | 30;
  period: 'AM' | 'PM';
  title: string;
  description: string;
}

export const CLOCK_ROUTINES: ClockRoutine[] = [
  { hour: 7, minute: 0, period: 'AM', title: 'Wake Up & Breakfast', description: 'The sun rises! Time for warm oats and fruit.' },
  { hour: 8, minute: 30, period: 'AM', title: 'Morning Reading', description: 'Open a storybook and practice new words.' },
  { hour: 12, minute: 0, period: 'PM', title: 'Lunchtime', description: 'Both clock hands point straight up to 12!' },
  { hour: 3, minute: 30, period: 'PM', title: 'Garden Playtime', description: 'Afternoon sunshine for drawing and playing outside.' },
  { hour: 6, minute: 0, period: 'PM', title: 'Family Dinner', description: 'Share stories from the day around the table.' },
  { hour: 8, minute: 0, period: 'PM', title: 'Bedtime Story', description: 'The sleepy moon comes out—time to rest and dream.' },
];

export interface ClockQuestion {
  id: string;
  hour: number;
  minute: 0 | 30;
  prompt: string;
  choices: string[];
  answerLabel: string;
}

export const CLOCK_QUESTIONS: ClockQuestion[] = [
  {
    id: 'c1',
    hour: 3,
    minute: 0,
    prompt: 'Look at the blue hour hand and coral minute hand. What time is it?',
    choices: ['3:00', '6:00', '12:00', '3:30'],
    answerLabel: '3:00',
  },
  {
    id: 'c2',
    hour: 7,
    minute: 0,
    prompt: 'What time does the clock show for breakfast?',
    choices: ['5:00', '7:00', '7:30', '12:00'],
    answerLabel: '7:00',
  },
  {
    id: 'c3',
    hour: 2,
    minute: 30,
    prompt: 'The long coral hand points down to 6! What time is it?',
    choices: ['2:00', '6:30', '2:30', '3:30'],
    answerLabel: '2:30',
  },
  {
    id: 'c4',
    hour: 9,
    minute: 0,
    prompt: 'Look closely at the short blue hand. What time is it?',
    choices: ['9:00', '12:00', '9:30', '6:00'],
    answerLabel: '9:00',
  },
  {
    id: 'c5',
    hour: 5,
    minute: 30,
    prompt: 'Half past the hour! Which digital time matches this clock?',
    choices: ['5:00', '6:00', '5:30', '11:30'],
    answerLabel: '5:30',
  },
];

export interface WorldTopic {
  id: string;
  category: 'Animals' | 'Plants' | 'Space' | 'Weather';
  title: string;
  summary: string;
  funFacts: { label: string; detail: string }[];
  quizQuestion: string;
  quizChoices: string[];
  quizAnswer: string;
  visualKey: 'sunflower' | 'butterfly' | 'saturn' | 'whale' | 'rainbow' | 'oak';
}

export const WORLD_TOPICS: WorldTopic[] = [
  {
    id: 'w_butterfly',
    category: 'Animals',
    title: 'The Monarch Butterfly',
    summary: 'Monarch butterflies start as tiny eggs on milkweed leaves before growing wings.',
    funFacts: [
      { label: '1. Egg & Caterpillar', detail: 'A hungry caterpillar hatches and munches leaves for two weeks.' },
      { label: '2. Chrysalis', detail: 'Inside a green-and-gold chrysalis, it transforms into a butterfly!' },
      { label: '3. Bright Wings', detail: 'Orange and black patterns warn birds that monarchs taste bitter.' },
    ],
    quizQuestion: 'What does a caterpillar turn into inside its chrysalis?',
    quizChoices: ['A butterfly', 'A frog', 'A turtle'],
    quizAnswer: 'A butterfly',
    visualKey: 'butterfly',
  },
  {
    id: 'w_sunflower',
    category: 'Plants',
    title: 'How a Sunflower Grows',
    summary: 'Young sunflowers turn their faces east to west to follow the warm sun across the sky.',
    funFacts: [
      { label: 'Roots Drink Water', detail: 'Underground roots sip water and minerals from the cool soil.' },
      { label: 'Green Leaves Make Food', detail: 'Leaves catch sunlight to make sweet plant food.' },
      { label: 'Seeds for Birds & Bees', detail: 'The center holds hundreds of stripes seeds that feed birds!' },
    ],
    quizQuestion: 'Which part of the plant drinks water from the soil?',
    quizChoices: ['The roots', 'The petals', 'The seeds'],
    quizAnswer: 'The roots',
    visualKey: 'sunflower',
  },
  {
    id: 'w_saturn',
    category: 'Space',
    title: 'Saturn & Its Icy Rings',
    summary: 'Saturn is a giant gas planet famous for its sparkling rings made of ice and rock.',
    funFacts: [
      { label: 'Sparkling Rings', detail: 'Billions of ice chunks and snowballs orbit around Saturn.' },
      { label: 'Lighter Than Water', detail: 'Saturn is made mostly of light gases—it is very fluffy!' },
      { label: 'Many Moons', detail: 'Saturn has more than 140 moons circling around it.' },
    ],
    quizQuestion: 'What are Saturn’s famous rings mostly made of?',
    quizChoices: ['Ice and rock', 'Cotton candy', 'Dry leaves'],
    quizAnswer: 'Ice and rock',
    visualKey: 'saturn',
  },
  {
    id: 'w_rainbow',
    category: 'Weather',
    title: 'How Rainbows Appear',
    summary: 'When sunlight shines through tiny raindrops in the air, white light splits into seven colors.',
    funFacts: [
      { label: 'Sun + Rain Together', detail: 'Stand with the sun behind you and rain ahead to spot one.' },
      { label: 'Seven Colors', detail: 'Red, orange, yellow, green, blue, indigo, and violet!' },
      { label: 'Full Circle in the Sky', detail: 'From an airplane, a rainbow looks like a complete glowing ring.' },
    ],
    quizQuestion: 'What two things do we need in the sky to see a rainbow?',
    quizChoices: ['Sunlight and raindrops', 'Snow and wind', 'Clouds and stars'],
    quizAnswer: 'Sunlight and raindrops',
    visualKey: 'rainbow',
  },
  {
    id: 'w_whale',
    category: 'Animals',
    title: 'The Gentle Blue Whale',
    summary: 'The blue whale is the biggest animal ever to live on Earth, and it sings songs underwater!',
    funFacts: [
      { label: 'Breathes Air', detail: 'Whales are mammals, so they swim up to breathe through a blowhole.' },
      { label: 'Eats Tiny Krill', detail: 'Even though it is huge, it eats tiny shrimp-like krill.' },
      { label: 'Ocean Songs', detail: 'Its low hums can travel for miles through the deep blue sea.' },
    ],
    quizQuestion: 'How does a blue whale breathe air at the ocean surface?',
    quizChoices: ['Through a blowhole', 'With gills like fish', 'Through its tail'],
    quizAnswer: 'Through a blowhole',
    visualKey: 'whale',
  },
  {
    id: 'w_oak',
    category: 'Plants',
    title: 'The Mighty Oak Tree',
    summary: 'A tall oak tree grows from one tiny acorn and gives shade and homes to woodland animals.',
    funFacts: [
      { label: 'Starts as an Acorn', detail: 'Squirrels bury acorns, and forgotten ones sprout into baby oaks.' },
      { label: 'Tree Rings', detail: 'Every year an oak lives, it adds a new wooden ring inside its trunk.' },
      { label: 'Woodland Home', detail: 'Owls, squirrels, and beetles all shelter in oak branches.' },
    ],
    quizQuestion: 'What tiny seed grows into a giant oak tree?',
    quizChoices: ['An acorn', 'A pinecone', 'A dandelion'],
    quizAnswer: 'An acorn',
    visualKey: 'oak',
  },
];
