import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useAppData } from '../hooks/useAppData';

const grades = [1, 2, 3, 4, 5];

const SubjectsPage = () => {
  const { subjects } = useAppData();
  const [grade, setGrade] = useState(1);
  const navigate = useNavigate();

  const filtered = subjects.filter((s) => s.gradeLevels.includes(grade));

  return (
    <>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge color="blue">Subjects</Badge>
          <h1 className="mt-2 font-display text-2xl font-semibold">
            Explore your learning worlds
          </h1>
          <p className="text-xs md:text-sm text-slate-300">
            Choose calming, bite-sized lessons by grade and subject.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {grades.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGrade(g)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                grade === g
                  ? 'bg-foster-teal/30 text-foster-teal border border-foster-teal/60'
                  : 'bg-slate-800/80 text-slate-300 border border-slate-700/70 hover:bg-slate-700/80'
              }`}
            >
              Class {g}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((subject) => (
          <Card key={subject.id} className="flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <h2 className="font-display text-lg font-semibold">{subject.name}</h2>
              <p className="text-xs text-slate-300">
                {subject.totalLessons} lessons • ADHD-friendly pacing
              </p>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800/80">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-foster-pink via-foster-purple to-foster-teal"
                  style={{ width: `${subject.completion}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-400">
                {subject.completion}% of this world explored
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Badge color="purple" className="text-[11px]">
                Class {grade}
              </Badge>
              <Button
                variant="secondary"
                className="text-xs"
                onClick={() => navigate('/app/lessons')}
              >
                View Lessons
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
};

export default SubjectsPage;

