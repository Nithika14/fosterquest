import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useAppData } from '../hooks/useAppData';

const CLASS_1_VIDEO_ID = '9SmaA6ErWKE';

function getYouTubeId(url) {
  if (!url || typeof url !== 'string') return null;
  const regExp = /(?:youtube\.com\/.*v=|youtu\.be\/)([^&]+)/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

function getLessonVideoId(lesson) {
  const id = getYouTubeId(lesson.youtubeUrl);
  if (id) return id;
  if (lesson.grade === 1) return CLASS_1_VIDEO_ID;
  return null;
}

const difficultyColor = (difficulty) => {
  switch (difficulty) {
    case 'Easy':
      return 'teal';
    case 'Medium':
      return 'blue';
    case 'Hard':
      return 'purple';
    default:
      return 'teal';
  }
};

const LessonsPage = () => {
  const { lessons, completeLesson } = useAppData();
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [showBooster, setShowBooster] = useState(false);
  const [videoLesson, setVideoLesson] = useState(null);
  const navigate = useNavigate();

  const visibleLessons =
    selectedGrade === 'all'
      ? lessons
      : lessons.filter((l) => l.grade === Number(selectedGrade));

  const handleComplete = (id) => {
    const newScore = completeLesson(id);
    if (newScore < 50) {
      setShowBooster(true);
    }
  };

  return (
    <>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge color="pink">Lessons</Badge>
          <h1 className="mt-2 font-display text-2xl font-semibold">
            Calm, guided learning sessions
          </h1>
          <p className="text-xs md:text-sm text-slate-300">
            Keep videos short, use Read Aloud when needed, and pause anytime. FosterQuest
            works with attention – not against it.
          </p>
        </div>
        <select
          className="mt-1 w-full max-w-[160px] rounded-2xl bg-slate-900/80 border border-slate-700/80 px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-foster-teal"
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
        >
          <option value="all">All Grades</option>
          {[1, 2, 3, 4, 5].map((g) => (
            <option key={g} value={g}>
              Class {g}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {visibleLessons.map((lesson) => (
          <Card key={lesson.id} className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-semibold">{lesson.title}</h2>
                <p className="text-xs text-slate-300 max-w-xs">
                  {lesson.description}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <Badge color="blue" className="text-[11px]">
                  Class {lesson.grade}
                </Badge>
                <Badge
                  color={difficultyColor(lesson.difficulty)}
                  className="text-[11px]"
                >
                  {lesson.difficulty}
                </Badge>
                {lesson.completed && (
                  <span className="mt-0.5 text-[11px] text-foster-teal">
                    ✓ Marked as completed
                  </span>
                )}
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              <Button
                variant="secondary"
                className="text-xs"
                onClick={() => setVideoLesson(lesson)}
              >
                Watch Video
              </Button>
              <Button
                variant="outline"
                className="text-xs"
                onClick={() =>
                  alert(
                    'Read Aloud placeholder – connect to your TTS or AI narration later.'
                  )
                }
              >
                Read Aloud
              </Button>
              <Button
                variant="ghost"
                className="text-xs border border-slate-700/70"
                onClick={() =>
                  alert('AI Lesson Assistant placeholder – connect LiveKit/OpenAI later.')
                }
              >
                AI Assistant
              </Button>
            </div>

            <div className="flex justify-end">
              <Button
                variant="primary"
                className="text-xs"
                onClick={() => handleComplete(lesson.id)}
              >
                Mark Lesson Complete (updates attention)
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        open={!!videoLesson}
        title={videoLesson ? videoLesson.title : ''}
        onClose={() => setVideoLesson(null)}
      >
        {videoLesson && (
          <>
            {getLessonVideoId(videoLesson) ? (
              <div className="w-full overflow-hidden rounded-2xl bg-slate-900">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    width="100%"
                    height="400"
                    src={`https://www.youtube.com/embed/${getLessonVideoId(videoLesson)}`}
                    title={videoLesson.grade === 1 ? 'Class 1 Lesson' : 'Lesson Video'}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-300">
                No video link for this lesson yet. Add a YouTube URL in Firestore (lessons/{videoLesson.id}) or in your backend.
              </p>
            )}
          </>
        )}
      </Modal>

      <Modal
        open={showBooster}
        title="Focus Booster Game Recommended"
        onClose={() => setShowBooster(false)}
        primaryAction={{
          label: 'Go to Focus Games',
          onClick: () => {
            setShowBooster(false);
            navigate('/app/games');
          }
        }}
      >
        <p className="text-sm mb-2">
          Your attention dipped a little during this lesson. That&apos;s totally okay —
          brains need breaks.
        </p>
        <p className="text-sm">
          Try a short Focus Booster game to reset your mind. We&apos;ll keep animations
          soft and rules simple.
        </p>
      </Modal>
    </>
  );
};

export default LessonsPage;

