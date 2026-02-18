import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useAppData } from '../hooks/useAppData';

const ProgressPage = () => {
  const { progress } = useAppData();

  return (
    <>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge color="blue">Progress</Badge>
          <h1 className="mt-2 font-display text-2xl font-semibold">
            Calm, visual progress overview
          </h1>
          <p className="text-xs md:text-sm text-slate-300">
            We show gentle, easy-to-read charts so parents, teachers, and students can all
            understand growth without pressure.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="font-display text-lg font-semibold">Weekly learning time</h2>
          <p className="text-xs text-slate-300">
            Short, consistent sessions often work better for ADHD learners than long,
            draining marathons.
          </p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progress.weeklySeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderRadius: 16,
                    border: '1px solid #1e293b',
                    fontSize: 11
                  }}
                />
                <Bar dataKey="minutes" fill="url(#minutesGradient)" radius={8} />
                <defs>
                  <linearGradient id="minutesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FBB1BD" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#A0E7E5" stopOpacity={0.7} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-display text-lg font-semibold">Attention trend</h2>
          <p className="text-xs text-slate-300">
            This trend can later be powered by your real AI attention model. For now, it
            uses our simulated scores.
          </p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progress.attentionTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="label" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderRadius: 16,
                    border: '1px solid #1e293b',
                    fontSize: 11
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#A0E7E5"
                  strokeWidth={3}
                  dot={{ r: 4, strokeWidth: 2, stroke: '#0f172a', fill: '#A0E7E5' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Card className="space-y-3">
          <h2 className="font-display text-lg font-semibold">Subject-wise chart</h2>
          <p className="text-xs text-slate-300">
            See which subjects feel lighter or heavier, so grown-ups can adjust schedules
            and supports.
          </p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progress.subjectBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="subject" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderRadius: 16,
                    border: '1px solid #1e293b',
                    fontSize: 11
                  }}
                />
                <Legend />
                <Bar dataKey="completed" stackId="a" fill="#A0E7E5" radius={[8, 8, 0, 0]} />
                <Bar dataKey="pending" stackId="a" fill="#C5B3FF" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-display text-lg font-semibold">Completed vs pending</h2>
          <p className="text-xs text-slate-300">
            Quick snapshot of how many lessons have been calmly completed versus still
            waiting.
          </p>
          <ul className="space-y-2 text-xs">
            {progress.subjectBreakdown.map((s) => (
              <li
                key={s.subject}
                className="flex items-center justify-between rounded-2xl bg-slate-900/80 border border-slate-800/80 px-3 py-2"
              >
                <span className="font-semibold text-slate-100">{s.subject}</span>
                <span className="text-slate-300">
                  {s.completed} done · {s.pending} to go
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
};

export default ProgressPage;

