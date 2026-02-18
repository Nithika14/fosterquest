import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressCircle } from '../components/ui/ProgressCircle';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useAppData } from '../hooks/useAppData';

const DashboardPage = () => {
  const { progress, attentionScore, lastAttentionSource } = useAppData();
  const navigate = useNavigate();

  const showFocusModal = attentionScore < 50;

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge color="teal">Student Overview</Badge>
          <h1 className="mt-2 font-display text-2xl md:text-3xl font-semibold">
            Your Focus Journey Dashboard
          </h1>
          <p className="mt-1 max-w-xl text-xs md:text-sm text-slate-300">
            Short bursts, gentle visuals, and playful rewards keep learning comfortable for
            busy minds.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            className="text-xs"
            onClick={() => navigate('/app/lessons')}
          >
            Go to Lessons
          </Button>
          <Button
            variant="outline"
            className="text-xs"
            onClick={() => navigate('/app/games')}
          >
            Focus Games
          </Button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Card className="flex flex-col items-center justify-center gap-3">
          <ProgressCircle value={attentionScore} />
          <p className="text-xs text-slate-300 text-center">
            AI Attention Score is estimated from your recent lessons and games. We keep it
            as a gentle guide, not a test.
          </p>
          <div className="rounded-full bg-slate-800/80 px-3 py-1 text-[11px] text-slate-200">
            Last updated from:{' '}
            <span className="font-semibold capitalize">
              {lastAttentionSource || 'recent activity'}
            </span>
          </div>
        </Card>

        <Card className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-900/90 border border-slate-800/80 p-4 space-y-1.5">
            <div className="text-xs text-slate-400">Weekly Learning Time</div>
            <div className="text-2xl font-semibold text-slate-50">
              {progress.weeklyMinutes} min
            </div>
            <div className="text-[11px] text-slate-400">Target: 120–150 min</div>
          </div>
          <div className="rounded-3xl bg-slate-900/90 border border-slate-800/80 p-4 space-y-1.5">
            <div className="text-xs text-slate-400">Lessons Completed</div>
            <div className="text-2xl font-semibold text-foster-teal">
              {progress.lessonsCompleted}
            </div>
            <div className="text-[11px] text-slate-400">
              Small wins add up over time.
            </div>
          </div>
          <div className="rounded-3xl bg-slate-900/90 border border-slate-800/80 p-4 space-y-1.5">
            <div className="text-xs text-slate-400">Games Played</div>
            <div className="text-2xl font-semibold text-foster-pink">
              {progress.gamesPlayed}
            </div>
            <div className="text-[11px] text-slate-400">
              Brain breaks that still build skills.
            </div>
          </div>
          <div className="rounded-3xl bg-slate-900/90 border border-slate-800/80 p-4 space-y-1.5">
            <div className="text-xs text-slate-400">Reward Points</div>
            <div className="text-2xl font-semibold text-foster-yellow">
              {progress.rewardPoints}
            </div>
            <div className="text-[11px] text-slate-400">Earned from focus and effort.</div>
          </div>
        </Card>
      </div>

      <Card className="mt-3 grid gap-3 md:grid-cols-3">
        <div className="space-y-2">
          <div className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
            Today&apos;s gentle nudge
          </div>
          <p className="text-sm text-slate-200">
            Keep sessions short, sip water, and stretch between activities. FosterQuest is
            designed to reduce clutter and overwhelm while keeping curiosity alive.
          </p>
        </div>
        <div className="space-y-2">
          <div className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
            Suggested next step
          </div>
          <p className="text-sm text-slate-200">
            Continue a lesson you&apos;ve already started, then reward your focus with one
            quick game from the Focus Builder collection.
          </p>
        </div>
        <div className="flex flex-col gap-2 md:items-end md:text-right">
          <Button
            variant="secondary"
            className="text-xs w-full md:w-auto"
            onClick={() => navigate('/app/progress')}
          >
            View detailed progress
          </Button>
          <Button
            variant="outline"
            className="text-xs w-full md:w-auto"
            onClick={() => navigate('/app/social')}
          >
            Try a social skills check-in
          </Button>
        </div>
      </Card>

      <Modal
        open={showFocusModal}
        title="Focus Booster Game Recommended"
        onClose={() => {}}
        primaryAction={{
          label: 'Start a Focus Game',
          onClick: () => navigate('/app/games')
        }}
      >
        <p className="text-sm mb-2">
          Your attention score dipped a little. That&apos;s completely normal – minds need
          breaks.
        </p>
        <p className="text-sm">
          A short Focus Booster game can gently reset your brain and make the next lesson
          easier. We&apos;ll keep the visuals calm and the rules simple.
        </p>
      </Modal>
    </>
  );
};

export default DashboardPage;

