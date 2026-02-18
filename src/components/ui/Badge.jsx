import React from 'react';
import clsx from 'clsx';

export const Badge = ({ children, color = 'teal', className }) => {
  const colorMap = {
    teal: 'bg-foster-teal/15 text-foster-teal border-foster-teal/40',
    pink: 'bg-foster-pink/20 text-foster-pink border-foster-pink/40',
    purple: 'bg-foster-purple/20 text-foster-purple border-foster-purple/40',
    yellow: 'bg-foster-yellow/15 text-foster-yellow border-foster-yellow/40',
    blue: 'bg-foster-blue/15 text-foster-blue border-foster-blue/40'
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold',
        colorMap[color],
        className
      )}
    >
      {children}
    </span>
  );
};

