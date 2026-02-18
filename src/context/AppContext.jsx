import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { dummyLessons, dummySubjects, dummyGames, dummyProgress } from '../utils/dummyData';
import { calculateNewAttentionScore } from '../utils/attentionUtils';
import { loadProgress, saveProgress, saveAttentionHistory } from '../utils/firestoreService';
import { useAuth } from '../hooks/useAuth';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const { user } = useAuth();
  const [subjects] = useState(dummySubjects);
  const [lessons, setLessons] = useState(dummyLessons);
  const [games, setGames] = useState(dummyGames);
  const [progress, setProgress] = useState(dummyProgress);
  const [attentionScore, setAttentionScore] = useState(72);
  const [lastAttentionSource, setLastAttentionSource] = useState(null);
  const [socialScore, setSocialScore] = useState(null);
  const [socialTips, setSocialTips] = useState([]);
  const [progressLoaded, setProgressLoaded] = useState(false);

  useEffect(() => {
    if (!user?.id) {
      setProgressLoaded(true);
      return;
    }
    let cancelled = false;
    loadProgress(user.id).then((data) => {
      if (cancelled || !data) {
        setProgressLoaded(true);
        return;
      }
      setProgress((prev) => ({
        ...prev,
        lessonsCompleted: data.lessonsCompleted ?? prev.lessonsCompleted,
        gamesPlayed: data.gamesPlayed ?? prev.gamesPlayed,
        rewardPoints: data.rewardPoints ?? prev.rewardPoints,
        weeklyMinutes: data.weeklyMinutes ?? prev.weeklyMinutes
      }));
      if (data.attentionScore != null) setAttentionScore(data.attentionScore);
      setProgressLoaded(true);
    });
    return () => { cancelled = true; };
  }, [user?.id]);

  const persistProgress = useMemo(() => {
    return (payload) => {
      if (!user?.id) return;
      saveProgress(user.id, payload).catch(console.error);
    };
  }, [user?.id]);

  const completeLesson = (lessonId) => {
    setLessons((prev) =>
      prev.map((l) => (l.id === lessonId ? { ...l, completed: true } : l))
    );

    const newProgress = {
      ...progress,
      lessonsCompleted: progress.lessonsCompleted + 1,
      rewardPoints: progress.rewardPoints + 20,
      weeklyMinutes: progress.weeklyMinutes + 15
    };
    setProgress(newProgress);

    const newScore = calculateNewAttentionScore(attentionScore);
    setAttentionScore(newScore);
    setLastAttentionSource('lesson');

    if (user?.id) {
      persistProgress({
        lessonsCompleted: newProgress.lessonsCompleted,
        rewardPoints: newProgress.rewardPoints,
        weeklyMinutes: newProgress.weeklyMinutes,
        attentionScore: newScore
      });
      saveAttentionHistory(user.id, newScore, 'lesson').catch(console.error);
    }
    return newScore;
  };

  const recordGamePlay = (gameId, scoreDelta = 5) => {
    setGames((prev) =>
      prev.map((g) =>
        g.id === gameId
          ? { ...g, bestScore: g.bestScore + scoreDelta }
          : g
      )
    );

    const newProgress = {
      ...progress,
      gamesPlayed: progress.gamesPlayed + 1,
      rewardPoints: progress.rewardPoints + 10
    };
    setProgress(newProgress);

    const newScore = Math.min(100, attentionScore + 4);
    setAttentionScore(newScore);
    setLastAttentionSource('game');

    if (user?.id) {
      persistProgress({
        gamesPlayed: newProgress.gamesPlayed,
        rewardPoints: newProgress.rewardPoints,
        attentionScore: newScore
      });
      saveAttentionHistory(user.id, newScore, 'game').catch(console.error);
    }
  };

  const updateSocialResults = (score, tips) => {
    setSocialScore(score);
    setSocialTips(tips);
  };

  const value = useMemo(
    () => ({
      subjects,
      lessons,
      games,
      progress,
      attentionScore,
      lastAttentionSource,
      progressLoaded,
      completeLesson,
      recordGamePlay,
      socialScore,
      socialTips,
      updateSocialResults
    }),
    [
      subjects,
      lessons,
      games,
      progress,
      attentionScore,
      lastAttentionSource,
      progressLoaded,
      socialScore,
      socialTips
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return ctx;
};
