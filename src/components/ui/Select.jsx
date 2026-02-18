import React from 'react';

export const Select = ({ label, options, value, onChange, className }) => {
  return (
    <label className={`flex flex-col gap-1 text-xs text-slate-300 ${className || ''}`}>
      <span>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-2xl bg-slate-900/80 border border-slate-700/70 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal"
      >
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
    </label>
  );
};

