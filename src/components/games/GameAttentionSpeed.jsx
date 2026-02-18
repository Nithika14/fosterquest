import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const COLORS = [
  { name: 'Pink', class: 'bg-foster-pink' },
  { name: 'Teal', class: 'bg-foster-teal' },
  { name: 'Purple', class: 'bg-foster-purple' },
  { name: 'Yellow', class: 'bg-foster-yellow' }
];

export function GameAttentionSpeed({ onScore, onComplete }) {
  const [target, setTarget] = useState(null);
  const [score, setScore] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [wrong, setWrong] = useState(false);
  const MAX_ROUNDS = 10;

  const nextRound = useCallback(() => {
    if (rounds >= MAX_ROUNDS) {
      onScore?.(score);
      onComplete?.();
      return;
    }
    setTarget(COLORS[Math.floor(Math.random() * COLORS.length)]);
    setRounds((r) => r + 1);
    setWrong(false);
  }, [rounds, score, onScore, onComplete]);

  useEffect(() => {
    nextRound();
  }, []);

  const handleClick = (color) => {
    if (!target) return;
    if (color.name === target.name) {
      setScore((s) => s + 1);
      nextRound();
    } else {
      setWrong(true);
      setTimeout(() => setWrong(false), 400);
    }
  };

  if (!target) return null;

  return (
    <div className="space-y-4">
      <p className="text-xs text-slate-300">
        Round {rounds}/{MAX_ROUNDS} – Score: <span className="font-semibold">{score}</span>
      </p>
      <p className="text-sm text-slate-200">
        Tap the <span className="font-bold">{target.name}</span> circle:
      </p>
      <div
        className={`grid grid-cols-2 gap-4 rounded-3xl border-2 p-4 transition-colors ${
          wrong ? 'border-foster-pink/80 bg-foster-pink/10' : 'border-slate-700'
        }`}
      >
        {COLORS.map((c) => (
          <motion.button
            key={c.name}
            type="button"
            className={`h-24 w-full rounded-2xl ${c.class} focus:outline-none focus-visible:ring-2 focus-visible:ring-white`}
            onClick={() => handleClick(c)}
            whileTap={{ scale: 0.92 }}
          />
        ))}
      </div>
    </div>
  );
}
