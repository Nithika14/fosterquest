import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const SHAPES = ['●', '■', '▲'];
const LENGTH = 4;

export function GamePatternRecognition({ onScore, onComplete }) {
  const [pattern, setPattern] = useState([]);
  const [options, setOptions] = useState([]);
  const [round, setRound] = useState(0);
  const [message, setMessage] = useState('');
  const MAX_ROUNDS = 5;

  const nextRound = useCallback(() => {
    if (round >= MAX_ROUNDS) {
      onScore?.(round);
      onComplete?.();
      return;
    }
    const p = Array.from({ length: LENGTH }, () =>
      SHAPES[Math.floor(Math.random() * SHAPES.length)]
    );
    const correctNext = p[0];
    const wrongPool = SHAPES.filter((s) => s !== correctNext);
    const wrong = wrongPool[Math.floor(Math.random() * wrongPool.length)];
    setPattern(p);
    setOptions([correctNext, wrong].sort(() => Math.random() - 0.5));
    setRound((r) => r + 1);
    setMessage('');
  }, [round, onScore, onComplete]);

  useEffect(() => {
    nextRound();
  }, []);

  const correctNext = pattern[0]; // repeating pattern: next is first again
  const handleChoice = (choice) => {
    const isCorrect = choice === correctNext;
    if (isCorrect) {
      setMessage('Correct!');
      setTimeout(() => nextRound(), 600);
    } else {
      setMessage('Try again – the pattern repeats from the start.');
    }
  };

  if (!pattern.length) return null;

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-300">
        Round {round}/{MAX_ROUNDS} – Pick what comes next.
      </p>
      <div className="flex flex-wrap justify-center gap-2 rounded-2xl bg-slate-900/80 p-4">
        {pattern.map((s, i) => (
          <span key={i} className="text-3xl text-slate-100">
            {s}
          </span>
        ))}
        <span className="text-2xl text-slate-400"> → ?</span>
      </div>
      <div className="flex justify-center gap-3">
        {options.map((opt) => (
          <motion.button
            key={opt}
            type="button"
            className="rounded-2xl border-2 border-slate-600 bg-slate-800 px-6 py-3 text-2xl text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-foster-teal"
            onClick={() => handleChoice(opt)}
            whileTap={{ scale: 0.95 }}
          >
            {opt}
          </motion.button>
        ))}
      </div>
      {message && (
        <p className={`text-sm ${message.startsWith('Correct') ? 'text-foster-teal' : 'text-foster-pink'}`}>
          {message}
        </p>
      )}
    </div>
  );
}
