import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EMOJIS = ['🌟', '🌈', '🦋', '🌸', '🍀', '🎈', '⭐', '🌺'];
const PAIRS = 4; // 8 cards

export function GameMemoryMatch({ onScore, onComplete }) {
  const [cards, setCards] = useState(() => {
    const emojis = EMOJIS.slice(0, PAIRS);
    const doubled = [...emojis, ...emojis];
    return doubled
      .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
      .sort(() => Math.random() - 0.5);
  });
  const [flippedIds, setFlippedIds] = useState([]);
  const [moves, setMoves] = useState(0);
  const [lock, setLock] = useState(false);

  const handleFlip = (id) => {
    if (lock) return;
    const card = cards.find((c) => c.id === id);
    if (!card || card.flipped || card.matched) return;

    const newCards = cards.map((c) =>
      c.id === id ? { ...c, flipped: true } : c
    );
    setCards(newCards);
    const next = [...flippedIds, id];

    if (next.length === 2) {
      setLock(true);
      setMoves((m) => m + 1);
      const [a, b] = next;
      const cardA = newCards.find((c) => c.id === a);
      const cardB = newCards.find((c) => c.id === b);

      if (cardA.emoji === cardB.emoji) {
        const updated = newCards.map((c) =>
          c.id === a || c.id === b ? { ...c, matched: true } : c
        );
        setCards(updated);
        setFlippedIds([]);
        setLock(false);
        if (updated.every((c) => c.matched)) {
          onScore?.(moves + 1);
          onComplete?.();
        }
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.id === a || c.id === b ? { ...c, flipped: false } : c))
          );
          setFlippedIds([]);
          setLock(false);
        }, 800);
      }
    } else {
      setFlippedIds(next);
    }
  };

  const allMatched = cards.every((c) => c.matched);

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-300">
        Moves: <span className="font-semibold">{moves}</span>
        {allMatched && (
          <span className="ml-2 text-foster-teal">Done! Great memory.</span>
        )}
      </p>
      <div className="grid grid-cols-4 gap-2">
        {cards.map((card) => (
          <motion.button
            key={card.id}
            type="button"
            disabled={card.matched || lock}
            className={`flex h-14 w-full items-center justify-center rounded-2xl border-2 text-2xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-foster-teal ${
              card.matched
                ? 'border-foster-teal/60 bg-foster-teal/20 opacity-90'
                : card.flipped
                ? 'border-foster-purple/60 bg-slate-800'
                : 'border-slate-600 bg-slate-800/80 hover:border-slate-500'
            }`}
            onClick={() => handleFlip(card.id)}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {card.flipped || card.matched ? (
                <motion.span
                  key="face"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  {card.emoji}
                </motion.span>
              ) : (
                <motion.span
                  key="back"
                  initial={{ scale: 1 }}
                  className="text-slate-500"
                >
                  ?
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
