import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../hooks/useAuth';
import { useAppData } from '../hooks/useAppData';

const ParentTeacherDashboardPage = () => {
  const { user } = useAuth();
  const { progress, attentionScore } = useAppData();

  const isTeacher = user?.role === 'teacher';

  const badges = [
    {
      id: 'starter',
      title: 'First Step Hero',
      unlocked: progress.lessonsCompleted >= 1
    },
    {
      id: 'focus10',
      title: '10-Minute Focus',
      unlocked: progress.weeklyMinutes >= 10
    },
    {
      id: 'games10',
      title: 'Playful Brain',
      unlocked: progress.gamesPlayed >= 10
    },
    {
      id: 'streak',
      title: 'Gentle Streak',
      unlocked: progress.weeklySeries.filter((d) => d.minutes > 0).length >= 3
    }
  ];

  return (
    <>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge color="teal">Admin</Badge>
          <h1 className="mt-2 font-display text-2xl font-semibold">
            {isTeacher ? 'Teacher' : 'Parent'} – Student overview
          </h1>
          <p className="text-xs md:text-sm text-slate-300">
            View progress level and achievements only. Students access lessons and games
            on their own login.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="space-y-2">
          <h2 className="font-display text-base font-semibold">Lessons completed</h2>
          <p className="text-2xl font-bold text-foster-teal">
            {progress.lessonsCompleted}
          </p>
          <p className="text-xs text-slate-300">
            Total lessons the student has completed. No access to lesson videos from this
            view.
          </p>
        </Card>

        <Card className="space-y-2">
          <h2 className="font-display text-base font-semibold">Progress level</h2>
          <p className="text-xs text-slate-300">
            Weekly learning time:{' '}
            <span className="font-semibold text-slate-50">{progress.weeklyMinutes} min</span>
          </p>
          <p className="text-xs text-slate-300">
            Reward points: <span className="font-semibold">{progress.rewardPoints}</span>
          </p>
          <p className="text-xs text-slate-300">
            Attention score:{' '}
            <span className="font-semibold text-foster-teal">{attentionScore}%</span>
          </p>
        </Card>

        <Card className="space-y-2">
          <h2 className="font-display text-base font-semibold">Activity summary</h2>
          <p className="text-xs text-slate-300">
            Focus games played (student only):{' '}
            <span className="font-semibold">{progress.gamesPlayed}</span>
          </p>
          <p className="text-[11px] text-slate-400">
            You can see how many games were played; playing games is for students only.
          </p>
        </Card>
      </div>

      <Card className="mt-4 space-y-3">
        <h2 className="font-display text-base font-semibold">Achievements</h2>
        <p className="text-xs text-slate-300">
          Badges the student has unlocked. Achievement details are view-only here.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`flex flex-col items-center gap-1 rounded-2xl border px-3 py-2 text-center ${
                b.unlocked
                  ? 'border-foster-teal/50 bg-foster-teal/10'
                  : 'border-slate-700/70 bg-slate-900/60 opacity-70'
              }`}
            >
              <span className="text-xl">{b.unlocked ? '🏅' : '🔒'}</span>
              <span className="text-xs font-semibold text-slate-100">{b.title}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-4 border-slate-700/80 bg-slate-900/50">
        <p className="text-xs text-slate-400">
          Use <strong>Progress</strong> and <strong>Achievements</strong> in the menu for
          detailed charts and reward history. Lessons and games are not available in
          parent/teacher view.
        </p>
      </Card>
    </>
  );
};

export default ParentTeacherDashboardPage;
