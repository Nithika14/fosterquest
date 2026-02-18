import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useAppData } from '../hooks/useAppData';

const questions = [
  {
    id: 'q1',
    text: 'When a friend is talking, how easy is it to wait for your turn?',
    options: [
      { value: 1, label: 'Very hard' },
      { value: 2, label: 'A bit hard' },
      { value: 3, label: 'Okay' },
      { value: 4, label: 'Pretty easy' }
    ]
  },
  {
    id: 'q2',
    text: 'How often do you remember what someone asked you to do?',
    options: [
      { value: 1, label: 'Not very often' },
      { value: 2, label: 'Sometimes' },
      { value: 3, label: 'Most of the time' },
      { value: 4, label: 'Almost always' }
    ]
  },
  {
    id: 'q3',
    text: 'When a game changes rules, how easy is it to adjust?',
    options: [
      { value: 1, label: 'Very tricky' },
      { value: 2, label: 'A bit tricky' },
      { value: 3, label: 'Pretty okay' },
      { value: 4, label: 'Totally fine' }
    ]
  }
];

const SocialSkillsPage = () => {
  const { socialScore, socialTips, updateSocialResults } = useAppData();
  const [answers, setAnswers] = useState({});

  const handleChange = (qid, value) => {
    setAnswers((prev) => ({ ...prev, [qid]: Number(value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const values = Object.values(answers);
    if (!values.length) return;
    const maxScore = questions.length * 4;
    const total = values.reduce((sum, v) => sum + v, 0);
    const score = Math.round((total / maxScore) * 100);

    const tips = [];
    if (score < 50) {
      tips.push('Practise short, calm conversations with one person at a time.');
      tips.push('Use simple hand signals or cards to remember whose turn it is.');
    } else if (score < 75) {
      tips.push('Pause and repeat what your friend said before replying.');
      tips.push('Ask one friendly question in each conversation to stay engaged.');
    } else {
      tips.push('You are building strong listening and sharing skills – keep it up!');
      tips.push('Try helping a younger child practise taking turns in a game.');
    }

    updateSocialResults(score, tips);
  };

  return (
    <>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge color="purple">Social Skills</Badge>
          <h1 className="mt-2 font-display text-2xl font-semibold">
            Gentle social check-in
          </h1>
          <p className="text-xs md:text-sm text-slate-300">
            These questions are not a test. They simply help our future AI coach suggest
            small, kind steps for everyday interactions.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-4 grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
      >
        <Card className="space-y-4">
          <h2 className="font-display text-lg font-semibold">Question cards</h2>
          <div className="space-y-3">
            {questions.map((q) => (
              <div
                key={q.id}
                className="rounded-3xl bg-slate-900/80 border border-slate-800/80 p-4 space-y-2"
              >
                <p className="text-sm text-slate-100">{q.text}</p>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {q.options.map((opt) => (
                    <label
                      key={opt.value}
                      className={`cursor-pointer rounded-full px-3 py-1.5 border transition ${
                        answers[q.id] === opt.value
                          ? 'bg-foster-teal/25 border-foster-teal/60 text-foster-teal'
                          : 'bg-slate-900/80 border-slate-700/80 text-slate-200 hover:bg-slate-800/80'
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={opt.value}
                        checked={answers[q.id] === opt.value}
                        onChange={(e) => handleChange(q.id, e.target.value)}
                        className="sr-only"
                      />
                      {opt.label}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Button type="submit" className="mt-2 w-full md:w-auto">
            Submit answers
          </Button>
        </Card>

        <Card className="space-y-4">
          <h2 className="font-display text-lg font-semibold">
            Social skill score & tips
          </h2>
          {socialScore == null ? (
            <p className="text-sm text-slate-300">
              Answer the questions to see a gentle score out of 100 and two practical,
              child-friendly suggestions.
            </p>
          ) : (
            <>
              <div className="text-4xl font-bold text-foster-teal">
                {socialScore}
                <span className="text-base text-slate-300"> / 100</span>
              </div>
              <p className="text-xs text-slate-300">
                This is not a diagnosis. It&apos;s just a friendly indicator to help guide
                practice.
              </p>
              <div className="space-y-2">
                {socialTips.map((tip, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-slate-900/90 border border-slate-800/80 p-3 text-xs text-slate-200"
                  >
                    {tip}
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>
      </form>
    </>
  );
};

export default SocialSkillsPage;

