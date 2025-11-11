'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useChessStore } from '@/lib/store';
import ChessBoard from '@/components/ChessBoard';
import { Home, RotateCcw, Clock } from 'lucide-react';

export default function LiveGame() {
  const { games, initLiveGame, makeMove, resetGame, updateStats } = useChessStore();
  const [selectedTime, setSelectedTime] = useState<number>(10);
  const [whiteTime, setWhiteTime] = useState<number>(600);
  const [blackTime, setBlackTime] = useState<number>(600);
  const [isWhiteTurn, setIsWhiteTurn] = useState<boolean>(true);

  useEffect(() => {
    if (!games.live) {
      initLiveGame();
    }
  }, [games.live, initLiveGame]);

  useEffect(() => {
    if (!games.live || games.live.isGameOver) return;

    const timer = setInterval(() => {
      if (isWhiteTurn) {
        setWhiteTime((prev) => Math.max(0, prev - 1));
      } else {
        setBlackTime((prev) => Math.max(0, prev - 1));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isWhiteTurn, games.live]);

  useEffect(() => {
    if (whiteTime === 0 || blackTime === 0) {
      const result = whiteTime === 0 ? 'loss' : 'win';
      updateStats(result);
    }
  }, [whiteTime, blackTime, updateStats]);

  const handleMove = (from: string, to: string): boolean => {
    const success = makeMove(from, to, 'live');
    if (success) {
      setIsWhiteTurn(!isWhiteTurn);
      if (games.live?.isGameOver) {
        setTimeout(() => {
          const result = games.live?.result;
          if (result?.includes('White wins')) {
            updateStats('win');
          } else if (result?.includes('Black wins')) {
            updateStats('loss');
          } else {
            updateStats('draw');
          }
        }, 100);
      }
    }
    return success;
  };

  const handleNewGame = () => {
    resetGame('live');
    setWhiteTime(selectedTime * 60);
    setBlackTime(selectedTime * 60);
    setIsWhiteTurn(true);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!games.live) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading game...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">♔ Live Chess Game</h1>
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
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-slate-400" />
                  <span className={`text-2xl font-mono ${!isWhiteTurn ? 'text-white font-bold' : 'text-slate-400'}`}>
                    {formatTime(blackTime)}
                  </span>
                  <span className="text-slate-500">Black</span>
                </div>
              </div>

              <ChessBoard
                position={games.live.fen}
                onDrop={handleMove}
                boardOrientation="white"
              />

              <div className="flex justify-between items-center mt-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-slate-400" />
                  <span className={`text-2xl font-mono ${isWhiteTurn ? 'text-white font-bold' : 'text-slate-400'}`}>
                    {formatTime(whiteTime)}
                  </span>
                  <span className="text-slate-500">White</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">Game Controls</h2>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate-400 block mb-2">Time Control (minutes)</label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(Number(e.target.value))}
                    className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600"
                  >
                    <option value={1}>1 min (Bullet)</option>
                    <option value={3}>3 min (Blitz)</option>
                    <option value={5}>5 min (Blitz)</option>
                    <option value={10}>10 min (Rapid)</option>
                    <option value={15}>15 min (Rapid)</option>
                    <option value={30}>30 min (Classical)</option>
                  </select>
                </div>

                <button
                  onClick={handleNewGame}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-5 h-5" />
                  New Game
                </button>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">Game Status</h2>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Turn:</span>
                  <span className="text-white font-semibold">
                    {games.live.currentPlayer === 'w' ? 'White' : 'Black'}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Moves:</span>
                  <span className="text-white font-semibold">
                    {games.live.history.length}
                  </span>
                </div>

                {games.live.isGameOver && (
                  <div className="mt-4 p-4 bg-blue-900/50 border border-blue-700 rounded-lg">
                    <p className="text-white font-bold text-center">
                      {games.live.result}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 max-h-64 overflow-y-auto">
              <h2 className="text-xl font-bold text-white mb-4">Move History</h2>

              <div className="space-y-1">
                {games.live.history.map((move, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <span className="text-slate-500 w-8">{Math.floor(index / 2) + 1}.</span>
                    <span className="text-white">{move}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
