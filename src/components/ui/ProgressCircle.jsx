import React from 'react';

export const ProgressCircle = ({ value, size = 120, strokeWidth = 10 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size}>
        <circle
          stroke="rgba(148, 163, 184, 0.35)"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <defs>
          <linearGradient id="foster-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FBB1BD" />
            <stop offset="50%" stopColor="#C5B3FF" />
            <stop offset="100%" stopColor="#A0E7E5" />
          </linearGradient>
        </defs>
        <circle
          stroke="url(#foster-grad)"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{ transition: 'stroke-dashoffset 0.4s ease' }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-2xl font-bold text-slate-50">{value}%</div>
        <div className="text-[11px] text-slate-300 uppercase tracking-wide">Focus</div>
      </div>
    </div>
  );
};

