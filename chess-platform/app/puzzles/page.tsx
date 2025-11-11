'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useChessStore } from '@/lib/store';
import ChessBoard from '@/components/ChessBoard';
import { getPuzzleByRating, type Puzzle } from '@/lib/puzzles';
import { Home, CheckCircle, XCircle, Trophy, Zap } from 'lucide-react';

export default function PuzzlesPage() {
  const { puzzles, initPuzzle, updateStats } = useChessStore();
  const [currentPuzzle, setCurrentPuzzle] = useState<Puzzle | null>(null);
  const [userRating, setUserRating] = useState<number>(1200);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [attempts, setAttempts] = useState<number>(0);

  useEffect(() => {
    loadNewPuzzle();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadNewPuzzle = () => {
    const puzzle = getPuzzleByRating(userRating);
    setCurrentPuzzle(puzzle);
    initPuzzle(puzzle.fen);
    setFeedback(null);
    setAttempts(0);
  };

  const handleMove = (from: string, to: string): boolean => {
    if (!currentPuzzle || !puzzles.current) return false;

    setAttempts(attempts + 1);
    const moveStr = `${from}${to}`;
    const isCorrect = currentPuzzle.solution.some((sol) => sol === moveStr);

    if (isCorrect) {
      setFeedback('correct');
      setUserRating((prev) => prev + 10);
      setTimeout(() => {
        loadNewPuzzle();
      }, 2000);
      return true;
    } else {
      setFeedback('incorrect');
      setTimeout(() => setFeedback(null), 1500);
      return false;
    }
  };

  if (!currentPuzzle || !puzzles.current) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading puzzle...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">♔ Tactical Puzzles</h1>
          <Link href="/" className="text-slate-300 hover:text-white transition flex items-center gap-2">
            <Home className="w-5 h-5" />
            Home
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Puzzle #{currentPuzzle.id}
                  </h2>
                  <p className="text-sm text-slate-400">
                    Rating: {currentPuzzle.rating} • Themes: {currentPuzzle.themes.join(', ')}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-400">Your Turn</div>
                  <div className="text-lg font-semibold text-white">
                    {puzzles.current.currentPlayer === 'w' ? 'White' : 'Black'}
                  </div>
                </div>
              </div>

              <ChessBoard
                position={puzzles.current.fen}
                onDrop={handleMove}
                boardOrientation={puzzles.current.currentPlayer === 'w' ? 'white' : 'black'}
              />

              {feedback && (
                <div
                  className={`mt-6 p-4 rounded-lg border-2 flex items-center gap-3 ${
                    feedback === 'correct'
                      ? 'bg-green-900/50 border-green-500'
                      : 'bg-red-900/50 border-red-500'
                  }`}
                >
                  {feedback === 'correct' ? (
                    <>
                      <CheckCircle className="w-6 h-6 text-green-400" />
                      <div>
                        <p className="text-white font-bold">Correct!</p>
                        <p className="text-sm text-green-300">
                          Great job! Loading next puzzle...
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-6 h-6 text-red-400" />
                      <div>
                        <p className="text-white font-bold">Not quite!</p>
                        <p className="text-sm text-red-300">Try again...</p>
                      </div>
                    </>
                  )}
                </div>
              )}

              <div className="mt-6 flex gap-4">
                <button
                  onClick={loadNewPuzzle}
                  className="flex-1 bg-slate-600 hover:bg-slate-700 text-white font-semibold py-3 rounded-lg transition"
                >
                  Skip Puzzle
                </button>
                <button
                  onClick={() => {
                    const hint = currentPuzzle.solution[0];
                    alert(`Hint: Try moving from ${hint.substring(0, 2)} to ${hint.substring(2, 4)}`);
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
                >
                  Show Hint
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-400" />
                Your Stats
              </h2>

              <div className="space-y-4">
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-400">Puzzle Rating</span>
                    <span className="text-2xl font-bold text-yellow-400">
                      {userRating}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-400">Solved</span>
                    <span className="text-xl font-bold text-green-400">
                      {puzzles.solved}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-400">Current Streak</span>
                    <div className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-orange-400" />
                      <span className="text-xl font-bold text-orange-400">
                        {puzzles.streak}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-400">Total Attempts</span>
                    <span className="text-xl font-bold text-blue-400">
                      {puzzles.attempts}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-400">Success Rate</span>
                    <span className="text-xl font-bold text-purple-400">
                      {puzzles.attempts > 0
                        ? Math.round((puzzles.solved / puzzles.attempts) * 100)
                        : 0}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">How to Solve</h2>
              <div className="space-y-3 text-sm text-slate-300">
                <p>
                  Find the best move in the position. Puzzles are designed to have
                  one clear winning solution.
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-400">
                  <li>Look for checks and captures</li>
                  <li>Consider tactical patterns</li>
                  <li>Calculate variations</li>
                  <li>Trust your instincts</li>
                </ul>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">Themes</h2>
              <div className="flex flex-wrap gap-2">
                {currentPuzzle.themes.map((theme) => (
                  <span
                    key={theme}
                    className="px-3 py-1 bg-purple-900/50 text-purple-300 rounded-full text-xs"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
