export const dummySubjects = [
  {
    id: 'math',
    name: 'Math',
    gradeLevels: [1, 2, 3, 4, 5],
    totalLessons: 20,
    completion: 65
  },
  {
    id: 'english',
    name: 'English',
    gradeLevels: [1, 2, 3, 4, 5],
    totalLessons: 18,
    completion: 52
  },
  {
    id: 'science',
    name: 'Science',
    gradeLevels: [2, 3, 4, 5],
    totalLessons: 16,
    completion: 40
  },
  {
    id: 'social',
    name: 'Social Studies',
    gradeLevels: [3, 4, 5],
    totalLessons: 14,
    completion: 30
  },
  {
    id: 'gk',
    name: 'General Knowledge',
    gradeLevels: [1, 2, 3, 4, 5],
    totalLessons: 10,
    completion: 75
  }
];

export const dummyLessons = [
  {
    id: 'l1',
    subjectId: 'math',
    title: 'Number Ninjas: 1–10',
    grade: 1,
    difficulty: 'Easy',
    description: 'Count, compare, and play with numbers from 1 to 10.',
    youtubeUrl: 'https://www.youtube.com/watch?v=9SmaA6ErWKE',
    completed: false
  },
  {
    id: 'l2',
    subjectId: 'english',
    title: 'Story Time: The Lost Kite',
    grade: 2,
    difficulty: 'Medium',
    description: 'Improve reading and listening with a short, fun story.',
    youtubeUrl: '',
    completed: false
  },
  {
    id: 'l3',
    subjectId: 'science',
    title: 'Curious Plants',
    grade: 3,
    difficulty: 'Medium',
    description: 'Discover how plants drink water and grow.',
    youtubeUrl: '',
    completed: true
  },
  {
    id: 'l4',
    subjectId: 'social',
    title: 'My Friendly Neighborhood',
    grade: 4,
    difficulty: 'Hard',
    description: 'Learn about helpers in your community.',
    youtubeUrl: '',
    completed: false
  },
  {
    id: 'l5',
    subjectId: 'gk',
    title: 'Animal Explorers',
    grade: 1,
    difficulty: 'Easy',
    description: 'Match animals with their homes.',
    youtubeUrl: 'https://www.youtube.com/watch?v=9SmaA6ErWKE',
    completed: false
  }
];

export const dummyGames = [
  {
    id: 'memory-match',
    name: 'Memory Match',
    category: 'Memory',
    difficulty: 'Easy',
    ageRange: '6-8',
    description: 'Flip cards and remember where pairs are hiding.',
    bestScore: 15
  },
  {
    id: 'attention-speed',
    name: 'Attention Speed Challenge',
    category: 'Speed',
    difficulty: 'Medium',
    ageRange: '7-10',
    description: 'Tap the target color as fast as you can.',
    bestScore: 22
  },
  {
    id: 'pattern-recognition',
    name: 'Pattern Recognition',
    category: 'Thinking',
    difficulty: 'Medium',
    ageRange: '7-11',
    description: 'Spot and continue visual patterns.',
    bestScore: 18
  },
  {
    id: 'focus-builder',
    name: 'Focus Builder Puzzle',
    category: 'Focus',
    difficulty: 'Hard',
    ageRange: '8-11',
    description: 'Drag pieces into place to complete the picture.',
    bestScore: 9
  }
];

export const dummyProgress = {
  weeklyMinutes: 145,
  lessonsCompleted: 12,
  gamesPlayed: 23,
  rewardPoints: 320,
  weeklySeries: [
    { day: 'Mon', minutes: 20 },
    { day: 'Tue', minutes: 25 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 15 },
    { day: 'Fri', minutes: 25 },
    { day: 'Sat', minutes: 20 },
    { day: 'Sun', minutes: 10 }
  ],
  subjectBreakdown: [
    { subject: 'Math', completed: 8, pending: 4 },
    { subject: 'English', completed: 6, pending: 6 },
    { subject: 'Science', completed: 4, pending: 8 },
    { subject: 'Social', completed: 3, pending: 7 },
    { subject: 'GK', completed: 5, pending: 5 }
  ],
  attentionTrend: [
    { label: 'Week 1', score: 58 },
    { label: 'Week 2', score: 64 },
    { label: 'Week 3', score: 70 },
    { label: 'Week 4', score: 72 }
  ]
};

