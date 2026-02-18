import React from 'react';

export const RatingStars = ({ value, onChange, max = 5 }) => {
  const stars = Array.from({ length: max }, (_, i) => i + 1);
  return (
    <div className="flex gap-1" aria-label="Rating">
      {stars.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          className="text-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-foster-teal/80 rounded-full"
        >
          <span className={s <= value ? 'text-yellow-300' : 'text-slate-500'}>★</span>
        </button>
      ))}
    </div>
  );
};

