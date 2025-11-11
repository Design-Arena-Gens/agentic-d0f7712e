'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useChessStore } from '@/lib/store';
import ChessBoard from '@/components/ChessBoard';
import { Home, Plus, Calendar } from 'lucide-react';
import { Chess } from 'chess.js';

export default function DailyGame() {
  const { games, makeMove } = useChessStore();
  const [dailyGames, setDailyGames] = useState<any[]>([]);
  const [selectedGame, setSelectedGame] = useState<number>(0);

  useEffect(() => {
    if (dailyGames.length === 0) {
      createNewDailyGame();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createNewDailyGame = () => {
    const chess = new Chess();
    const newGame = {
      id: dailyGames.length,
      chess,
      fen: chess.fen(),
      history: [],
      isGameOver: false,
      result: null,
      currentPlayer: 'w' as const,
      lastMove: null,
      opponent: `Player ${dailyGames.length + 1}`,
      createdAt: new Date().toISOString(),
      lastMoveAt: new Date().toISOString(),
    };
    setDailyGames([...dailyGames, newGame]);
    setSelectedGame(dailyGames.length);
  };

  const handleMove = (from: string, to: string): boolean => {
    if (selectedGame >= dailyGames.length) return false;

    const game = dailyGames[selectedGame];
    try {
      const move = game.chess.move({ from, to, promotion: 'q' });
      if (move) {
        const isGameOver = game.chess.isGameOver();
        let result = null;
        if (isGameOver) {
          if (game.chess.isCheckmate()) {
            result = game.chess.turn() === 'w' ? 'Black wins' : 'White wins';
          } else if (game.chess.isDraw()) {
            result = 'Draw';
          }
        }

        const updatedGame = {
          ...game,
          fen: game.chess.fen(),
          history: [...game.history, move.san],
          isGameOver,
          result,
          currentPlayer: game.chess.turn(),
          lastMove: { from, to },
          lastMoveAt: new Date().toISOString(),
        };

        const newGames = [...dailyGames];
        newGames[selectedGame] = updatedGame;
        setDailyGames(newGames);

        return true;
      }
    } catch (e) {
      return false;
    }
    return false;
  };

  const currentGame = dailyGames[selectedGame];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">♔ Daily Chess Games</h1>
          <Link href="/" className="text-slate-300 hover:text-white transition flex items-center gap-2">
            <Home className="w-5 h-5" />
            Home
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {currentGame ? (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      vs {currentGame.opponent}
                    </h2>
                    <p className="text-sm text-slate-400">
                      Last move: {new Date(currentGame.lastMoveAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-400">Turn</div>
                    <div className="text-lg font-semibold text-white">
                      {currentGame.currentPlayer === 'w' ? 'White' : 'Black'}
                    </div>
                  </div>
                </div>

                <ChessBoard
                  position={currentGame.fen}
                  onDrop={handleMove}
                  boardOrientation="white"
                />

                {currentGame.isGameOver && (
                  <div className="mt-6 p-4 bg-blue-900/50 border border-blue-700 rounded-lg">
                    <p className="text-white font-bold text-center text-xl">
                      {currentGame.result}
                    </p>
                  </div>
                )}

                <div className="mt-6 bg-slate-700/50 rounded-lg p-4 max-h-48 overflow-y-auto">
                  <h3 className="text-white font-semibold mb-2">Move History</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {currentGame.history.map((move: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <span className="text-slate-400 w-8">
                          {index % 2 === 0 ? `${Math.floor(index / 2) + 1}.` : ''}
                        </span>
                        <span className="text-white">{move}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-12 text-center">
                <Calendar className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-300 text-lg">No game selected</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-white">My Games</h2>
                <button
                  onClick={createNewDailyGame}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  New
                </button>
              </div>

              <div className="space-y-3">
                {dailyGames.map((game, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedGame(index)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition ${
                      selectedGame === index
                        ? 'bg-blue-900/50 border-blue-500'
                        : 'bg-slate-700/30 border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-white font-semibold">{game.opponent}</p>
                        <p className="text-sm text-slate-400">
                          {game.history.length} moves
                        </p>
                      </div>
                      <div className="text-right">
                        {game.isGameOver ? (
                          <span className="text-xs px-2 py-1 bg-red-900/50 text-red-300 rounded">
                            Finished
                          </span>
                        ) : (
                          <span className="text-xs px-2 py-1 bg-green-900/50 text-green-300 rounded">
                            Active
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      {new Date(game.lastMoveAt).toLocaleDateString()}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">About Daily Chess</h2>
              <div className="space-y-3 text-sm text-slate-300">
                <p>
                  Daily chess allows you to play multiple games at your own pace.
                  Make moves when it&apos;s convenient for you.
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-400">
                  <li>No time pressure</li>
                  <li>Play multiple games simultaneously</li>
                  <li>Analyze deeply between moves</li>
                  <li>Perfect for learning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
