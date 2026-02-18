import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useAppData } from '../hooks/useAppData';

const AchievementsPage = () => {
  const { progress } = useAppData();

  const badges = [
    {
      id: 'starter',
      title: 'First Step Hero',
      description: 'Completed your first lesson.',
      unlocked: progress.lessonsCompleted >= 1
    },
    {
      id: 'focus10',
      title: '10-Minute Focus',
      description: 'Stayed engaged for 10+ minutes in one week.',
      unlocked: progress.weeklyMinutes >= 10
    },
    {
      id: 'games10',
      title: 'Playful Brain',
      description: 'Played 10 focus-building games.',
      unlocked: progress.gamesPlayed >= 10
    },
    {
      id: 'streak',
      title: 'Gentle Streak',
      description: 'Came back at least 3 different days.',
      unlocked: progress.weeklySeries.filter((d) => d.minutes > 0).length >= 3
    }
  ];

  const history = [
    {
      id: 1,
      label: 'Completed "Number Ninjas: 1–10"',
      points: 20,
      type: 'Lesson',
      date: 'Today'
    },
    {
      id: 2,
      label: 'Played Memory Match',
      points: 10,
      type: 'Game',
      date: 'Yesterday'
    },
    {
      id: 3,
      label: 'Finished "Curious Plants"',
      points: 20,
      type: 'Lesson',
      date: '3 days ago'
    }
  ];

  return (
    <>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge color="yellow">Rewards</Badge>
          <h1 className="mt-2 font-display text-2xl font-semibold">
            Achievements & gentle rewards
          </h1>
          <p className="text-xs md:text-sm text-slate-300">
            We celebrate effort and consistency, not perfection. No loud flashes, just soft
            encouragement.
          </p>
        </div>
        <Button variant="secondary" className="text-xs">
          Redeem points (coming soon)
        </Button>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card className="space-y-3">
          <h2 className="font-display text-lg font-semibold">Badge shelf</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`flex flex-col items-center gap-2 rounded-3xl border px-3 py-3 text-center ${
                  b.unlocked
                    ? 'border-foster-teal/50 bg-foster-teal/10'
                    : 'border-slate-700/70 bg-slate-900/60 opacity-70'
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${
                    b.unlocked
                      ? 'bg-gradient-to-tr from-foster-pink via-foster-purple to-foster-teal text-slate-950'
                      : 'bg-slate-800/80 text-slate-300'
                  }`}
                >
                  {b.unlocked ? '🏅' : '🔒'}
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-slate-50">{b.title}</div>
                  <div className="text-[11px] text-slate-300">{b.description}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-display text-lg font-semibold">Reward history</h2>
          <div className="space-y-3">
            {history.map((item) => (
              <div key={item.id} className="flex items-start gap-3 text-xs">
                <div className="mt-1 h-2 w-2 rounded-full bg-foster-teal" />
                <div className="flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-100">{item.label}</span>
                    <span className="text-[11px] text-slate-400">{item.date}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>{item.type}</span>
                    <span className="text-foster-yellow font-semibold">
                      +{item.points} pts
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
};

export default AchievementsPage;

