import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

const SIZE = 3; // 3x3
const TOTAL = SIZE * SIZE;

export function GameFocusBuilder({ onScore, onComplete }) {
  const [tiles, setTiles] = useState(() => {
    const arr = Array.from({ length: TOTAL }, (_, i) => i);
    let shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  });
  const [moves, setMoves] = useState(0);
  const [emptyIdx, setEmptyIdx] = useState(TOTAL - 1);

  const isSolved = useMemo(() => {
    return tiles.every((v, i) => v === i);
  }, [tiles]);

  const getNeighbors = (idx) => {
    const row = Math.floor(idx / SIZE);
    const col = idx % SIZE;
    const n = [];
    if (row > 0) n.push(idx - SIZE);
    if (row < SIZE - 1) n.push(idx + SIZE);
    if (col > 0) n.push(idx - 1);
    if (col < SIZE - 1) n.push(idx + 1);
    return n;
  };

  const handleTile = (clickedIdx) => {
    const neighbors = getNeighbors(emptyIdx);
    if (!neighbors.includes(clickedIdx)) return;

    const newTiles = [...tiles];
    newTiles[emptyIdx] = newTiles[clickedIdx];
    newTiles[clickedIdx] = TOTAL - 1; // empty = last value
    setTiles(newTiles);
    setEmptyIdx(clickedIdx);
    setMoves((m) => m + 1);

    const nowSolved = newTiles.every((v, i) => v === i);
    if (nowSolved) {
      onScore?.(moves + 1);
      onComplete?.();
    }
  };

  return (
    <div className="space-y-3">
      <p className="text-xs text-slate-300">
        Moves: <span className="font-semibold">{moves}</span>
        {isSolved && (
          <span className="ml-2 text-foster-teal">Puzzle solved!</span>
        )}
      </p>
      <div
        className="inline-grid gap-1 rounded-2xl border-2 border-slate-700 bg-slate-900 p-2"
        style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}
      >
        {tiles.map((value, idx) => (
          <motion.button
            key={idx}
            type="button"
            disabled={value === TOTAL - 1}
            className={`flex h-14 w-14 items-center justify-center rounded-xl text-lg font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-foster-teal ${
              value === TOTAL - 1
                ? 'bg-slate-800/50'
                : 'bg-foster-teal/20 text-slate-100 hover:bg-foster-teal/30'
            }`}
            onClick={() => handleTile(idx)}
            whileTap={{ scale: 0.95 }}
          >
            {value === TOTAL - 1 ? '' : value + 1}
          </motion.button>
        ))}
      </div>
      <p className="text-[11px] text-slate-400">
        Slide the number next to the empty space to solve the puzzle.
      </p>
    </div>
  );
}
