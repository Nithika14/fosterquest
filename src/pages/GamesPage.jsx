import React, { useMemo, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useAppData } from '../hooks/useAppData';
import { GameMemoryMatch } from '../components/games/GameMemoryMatch';
import { GameAttentionSpeed } from '../components/games/GameAttentionSpeed';
import { GamePatternRecognition } from '../components/games/GamePatternRecognition';
import { GameFocusBuilder } from '../components/games/GameFocusBuilder';

const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
const categories = ['All', 'Memory', 'Speed', 'Thinking', 'Focus'];
const ages = ['All', '6-8', '7-10', '8-11', '9-11'];

const GamesPage = () => {
  const { games, recordGamePlay, attentionScore } = useAppData();
  const [viewMode, setViewMode] = useState('recommended'); // 'recommended' or 'all'
  const [filters, setFilters] = useState({
    difficulty: 'All',
    category: 'All',
    age: 'All'
  });
  const [activeGame, setActiveGame] = useState(null);
  const [gameKey, setGameKey] = useState(0);

  // Determine which games are recommended NOW based on attention score
  const recommendedGames = useMemo(() => {
    if (attentionScore < 50) {
      // Low attention: prioritize Focus and Memory games (calming, attention-building)
      return games.filter(
        (g) => g.category === 'Focus' || g.category === 'Memory' || g.difficulty === 'Easy'
      );
    } else if (attentionScore < 70) {
      // Medium attention: suggest Thinking and Memory games
      return games.filter(
        (g) => g.category === 'Thinking' || g.category === 'Memory' || g.difficulty !== 'Hard'
      );
    } else {
      // Good attention: suggest Speed or Thinking for variety
      return games.filter((g) => g.category === 'Speed' || g.category === 'Thinking');
    }
  }, [games, attentionScore]);

  const filteredGames = useMemo(() => {
    const sourceGames = viewMode === 'recommended' ? recommendedGames : games;
    return sourceGames.filter((g) => {
      if (filters.difficulty !== 'All' && g.difficulty !== filters.difficulty)
        return false;
      if (filters.category !== 'All' && g.category !== filters.category) return false;
      if (filters.age !== 'All' && g.ageRange !== filters.age) return false;
      return true;
    });
  }, [games, filters, viewMode, recommendedGames]);

  const startGame = (game) => {
    setActiveGame(game);
    setGameKey((k) => k + 1);
  };

  const handleGameScore = (score) => {
    if (activeGame) recordGamePlay(activeGame.id, Math.min(score || 5, 15));
  };

  const renderGamePlay = () => {
    if (!activeGame) return null;
    const props = {
      onScore: handleGameScore,
      onComplete: () => {}
    };
    switch (activeGame.id) {
      case 'memory-match':
        return <GameMemoryMatch key={gameKey} {...props} />;
      case 'attention-speed':
        return <GameAttentionSpeed key={gameKey} {...props} />;
      case 'pattern-recognition':
        return <GamePatternRecognition key={gameKey} {...props} />;
      case 'focus-builder':
        return <GameFocusBuilder key={gameKey} {...props} />;
      default:
        return (
          <p className="text-sm text-slate-300">
            Tap below to play a simple focus game.
          </p>
        );
    }
  };

  const isRecommended = (gameId) => {
    return recommendedGames.some((g) => g.id === gameId);
  };

  return (
    <>
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <Badge color="yellow">Focus Games</Badge>
          <h1 className="mt-2 font-display text-2xl font-semibold">
            Gentle brain breaks that still build skills
          </h1>
          <p className="text-xs md:text-sm text-slate-300">
            Every game is designed to keep rules simple and visuals soft, while practising
            memory, attention, and flexible thinking.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setViewMode('recommended')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'recommended'
                  ? 'bg-foster-teal/30 text-foster-teal border border-foster-teal/60'
                  : 'bg-slate-800/80 text-slate-300 border border-slate-700/70 hover:bg-slate-700/80'
              }`}
            >
              Recommended Now
              {attentionScore < 50 && (
                <span className="ml-1 text-foster-pink">⚠️</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'all'
                  ? 'bg-foster-teal/30 text-foster-teal border border-foster-teal/60'
                  : 'bg-slate-800/80 text-slate-300 border border-slate-700/70 hover:bg-slate-700/80'
              }`}
            >
              All Games
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[11px]">
            <select
              value={filters.category}
              onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
              className="rounded-2xl bg-slate-900/80 border border-slate-700/80 px-2 py-1.5"
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select
              value={filters.difficulty}
              onChange={(e) => setFilters((f) => ({ ...f, difficulty: e.target.value }))}
              className="rounded-2xl bg-slate-900/80 border border-slate-700/80 px-2 py-1.5"
            >
              {difficulties.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <select
              value={filters.age}
              onChange={(e) => setFilters((f) => ({ ...f, age: e.target.value }))}
              className="rounded-2xl bg-slate-900/80 border border-slate-700/80 px-2 py-1.5"
            >
              {ages.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {viewMode === 'recommended' && (
        <Card className="mt-4 border-foster-teal/40 bg-foster-teal/5">
          <div className="flex items-start gap-3">
            <div className="text-2xl">🎯</div>
            <div className="flex-1 space-y-1">
              <h3 className="font-display text-sm font-semibold text-foster-teal">
                Games recommended for you right now
              </h3>
              <p className="text-xs text-slate-300">
                Based on your current attention score ({attentionScore}%), we suggest these
                games to help you focus better.
                {attentionScore < 50 && (
                  <span className="block mt-1 text-foster-pink">
                    Your attention is low – try a calming Focus or Memory game to reset.
                  </span>
                )}
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredGames.length === 0 ? (
            <Card className="col-span-2 text-center py-8">
              <p className="text-sm text-slate-300">
                No games match your current filters. Try adjusting the filters or switch to
                &quot;All Games&quot; view.
              </p>
            </Card>
          ) : (
            filteredGames.map((game) => {
              const isRec = isRecommended(game.id);
              return (
                <Card
                  key={game.id}
                  className={`flex flex-col justify-between gap-3 ${
                    isRec && viewMode === 'recommended'
                      ? 'border-foster-teal/60 bg-foster-teal/5 ring-2 ring-foster-teal/20'
                      : ''
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-display text-lg font-semibold">{game.name}</h2>
                      {isRec && viewMode === 'recommended' && (
                        <Badge color="teal" className="text-[10px]">
                          ⭐ Now
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-slate-300">{game.description}</p>
                    <div className="flex flex-wrap gap-1.5 text-[11px]">
                      <Badge color="purple">{game.category}</Badge>
                      <Badge
                        color={
                          game.difficulty === 'Easy'
                            ? 'teal'
                            : game.difficulty === 'Medium'
                            ? 'blue'
                            : 'pink'
                        }
                      >
                        {game.difficulty}
                      </Badge>
                      <Badge color="yellow">Age {game.ageRange}</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-300">
                    <span>Best streak: {game.bestScore}</span>
                    <Button
                      variant={isRec && viewMode === 'recommended' ? 'primary' : 'secondary'}
                      className="text-xs"
                      onClick={() => startGame(game)}
                    >
                      {isRec && viewMode === 'recommended' ? 'Play Now' : 'Play'}
                    </Button>
                  </div>
                </Card>
              );
            })
          )}
        </div>

        <Card className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-semibold">
            {activeGame ? activeGame.name : 'Pick a game to begin'}
          </h2>
          {!activeGame ? (
            <div className="space-y-2">
              <p className="text-sm text-slate-300">
                {viewMode === 'recommended' ? (
                  <>
                    These games are recommended based on your current attention score (
                    {attentionScore}%). Choose one to start a gentle, interactive demo.
                  </>
                ) : (
                  <>
                    Choose any game card to start a gentle, interactive demo. In production,
                    this area can host full game canvases or mini-apps.
                  </>
                )}
              </p>
              {viewMode === 'recommended' && attentionScore < 50 && (
                <div className="rounded-2xl bg-foster-pink/10 border border-foster-pink/30 p-2 text-xs text-foster-pink">
                  💡 Tip: Focus and Memory games can help reset your attention when it feels
                  low.
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="min-h-[200px] py-4">
                {renderGamePlay()}
              </div>
              <Button
                variant="secondary"
                className="text-xs"
                onClick={() => {
                  setActiveGame(null);
                  setGameKey((k) => k + 1);
                }}
              >
                Back to game list
              </Button>
            </>
          )}
        </Card>
      </div>
    </>
  );
};

export default GamesPage;

