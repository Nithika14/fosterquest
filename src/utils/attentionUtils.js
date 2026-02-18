export const calculateNewAttentionScore = (current) => {
  const noise = Math.round((Math.random() - 0.5) * 20); // -10 to +10
  const base = current + noise;
  return Math.max(25, Math.min(100, base));
};

