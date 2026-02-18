import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { RatingStars } from '../components/ui/RatingStars';

const FeedbackPage = () => {
  const [rating, setRating] = useState(4);
  const [enjoyed, setEnjoyed] = useState('');
  const [suggestions, setSuggestions] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge color="pink">Feedback</Badge>
          <h1 className="mt-2 font-display text-2xl font-semibold">
            Help us keep FosterQuest gentle and calm
          </h1>
          <p className="text-xs md:text-sm text-slate-300">
            Your feedback will later help the AI coach and dashboards adjust experiences
            for different learners.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="space-y-4">
          <h2 className="font-display text-lg font-semibold">Overall experience</h2>
          <div className="space-y-2">
            <div className="text-xs text-slate-300">How would you rate today&apos;s session?</div>
            <RatingStars value={rating} onChange={setRating} />
          </div>

          <label className="block text-xs text-slate-300 space-y-1">
            <span>What did you enjoy?</span>
            <textarea
              rows={3}
              value={enjoyed}
              onChange={(e) => setEnjoyed(e.target.value)}
              className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal resize-none"
            />
          </label>

          <label className="block text-xs text-slate-300 space-y-1">
            <span>Suggestions</span>
            <textarea
              rows={4}
              value={suggestions}
              onChange={(e) => setSuggestions(e.target.value)}
              className="w-full rounded-2xl bg-slate-950/70 border border-slate-700/80 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal resize-none"
            />
          </label>

          <Button type="submit" className="w-full md:w-auto">
            Submit feedback
          </Button>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-display text-lg font-semibold">What happens next?</h2>
          {!submitted ? (
            <p className="text-sm text-slate-300">
              In production, this feedback will be visible in the parent/teacher dashboard
              and used to fine-tune lesson pacing, visual intensity, and game difficulty.
            </p>
          ) : (
            <div className="space-y-2 text-sm text-slate-200">
              <p>Thank you for sharing.</p>
              <p className="text-xs text-slate-300">
                We&apos;ll use your ideas to keep FosterQuest feeling safe, playful, and
                respectful of attention needs.
              </p>
            </div>
          )}
          <ul className="mt-2 space-y-2 text-xs text-slate-300">
            <li>• No loud popups or ads will ever appear.</li>
            <li>• Parents and teachers can later review summaries, not raw text.</li>
            <li>• Children&apos;s names and details stay protected by backend rules.</li>
          </ul>
        </Card>
      </form>
    </>
  );
};

export default FeedbackPage;

