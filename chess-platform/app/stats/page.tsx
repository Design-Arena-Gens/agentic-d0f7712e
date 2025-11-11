'use client';

import Link from 'next/link';
import { useChessStore } from '@/lib/store';
import { Home, Trophy, Target, TrendingUp, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';

export default function StatsPage() {
  const { stats, puzzles } = useChessStore();

  const gameResultData = [
    { name: 'Wins', value: stats.wins, color: '#10b981' },
    { name: 'Losses', value: stats.losses, color: '#ef4444' },
    { name: 'Draws', value: stats.draws, color: '#6b7280' },
  ];

  const performanceData = [
    { month: 'Jan', rating: 1200, puzzleRating: 1200 },
    { month: 'Feb', rating: 1220, puzzleRating: 1250 },
    { month: 'Mar', rating: 1250, puzzleRating: 1300 },
    { month: 'Apr', rating: stats.rating - 50, puzzleRating: stats.puzzleRating - 30 },
    { month: 'May', rating: stats.rating, puzzleRating: stats.puzzleRating },
  ];

  const activityData = [
    { day: 'Mon', games: 5 },
    { day: 'Tue', games: 8 },
    { day: 'Wed', games: 6 },
    { day: 'Thu', games: 10 },
    { day: 'Fri', games: 7 },
    { day: 'Sat', games: 12 },
    { day: 'Sun', games: 9 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">♔ Performance Statistics</h1>
          <Link href="/" className="text-slate-300 hover:text-white transition flex items-center gap-2">
            <Home className="w-5 h-5" />
            Home
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Trophy className="w-6 h-6 text-yellow-400" />
              <span className="text-slate-400">Game Rating</span>
            </div>
            <div className="text-3xl font-bold text-white">{stats.rating}</div>
            <div className="text-sm text-green-400 mt-1">+15 this week</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-6 h-6 text-purple-400" />
              <span className="text-slate-400">Puzzle Rating</span>
            </div>
            <div className="text-3xl font-bold text-white">{stats.puzzleRating}</div>
            <div className="text-sm text-green-400 mt-1">+{puzzles.solved * 10} from puzzles</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-6 h-6 text-blue-400" />
              <span className="text-slate-400">Games Played</span>
            </div>
            <div className="text-3xl font-bold text-white">{stats.gamesPlayed}</div>
            <div className="text-sm text-slate-400 mt-1">All time</div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <span className="text-slate-400">Win Rate</span>
            </div>
            <div className="text-3xl font-bold text-white">
              {stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0}%
            </div>
            <div className="text-sm text-slate-400 mt-1">
              {stats.wins} wins / {stats.gamesPlayed} games
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Game Results</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gameResultData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {gameResultData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Weekly Activity</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="games" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-6">Rating Progress</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="rating"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="Game Rating"
                  dot={{ fill: '#3b82f6', r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="puzzleRating"
                  stroke="#a855f7"
                  strokeWidth={3}
                  name="Puzzle Rating"
                  dot={{ fill: '#a855f7', r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Puzzle Performance</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-700/50 rounded-lg">
                <span className="text-slate-300">Puzzles Solved</span>
                <span className="text-xl font-bold text-green-400">{puzzles.solved}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-700/50 rounded-lg">
                <span className="text-slate-300">Total Attempts</span>
                <span className="text-xl font-bold text-blue-400">{puzzles.attempts}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-700/50 rounded-lg">
                <span className="text-slate-300">Current Streak</span>
                <span className="text-xl font-bold text-orange-400">{puzzles.streak}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-700/50 rounded-lg">
                <span className="text-slate-300">Success Rate</span>
                <span className="text-xl font-bold text-purple-400">
                  {puzzles.attempts > 0 ? Math.round((puzzles.solved / puzzles.attempts) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Recent Achievements</h2>
            <div className="space-y-3">
              {stats.wins >= 5 && (
                <div className="flex items-center gap-3 p-3 bg-yellow-900/30 border border-yellow-700 rounded-lg">
                  <Trophy className="w-6 h-6 text-yellow-400" />
                  <div>
                    <p className="text-white font-semibold">5 Wins Milestone</p>
                    <p className="text-sm text-slate-400">Achieved {stats.wins} victories</p>
                  </div>
                </div>
              )}
              {puzzles.solved >= 5 && (
                <div className="flex items-center gap-3 p-3 bg-purple-900/30 border border-purple-700 rounded-lg">
                  <Target className="w-6 h-6 text-purple-400" />
                  <div>
                    <p className="text-white font-semibold">Puzzle Master</p>
                    <p className="text-sm text-slate-400">Solved {puzzles.solved} puzzles</p>
                  </div>
                </div>
              )}
              {puzzles.streak >= 3 && (
                <div className="flex items-center gap-3 p-3 bg-orange-900/30 border border-orange-700 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-orange-400" />
                  <div>
                    <p className="text-white font-semibold">Hot Streak!</p>
                    <p className="text-sm text-slate-400">{puzzles.streak} puzzles in a row</p>
                  </div>
                </div>
              )}
              {stats.gamesPlayed >= 10 && (
                <div className="flex items-center gap-3 p-3 bg-blue-900/30 border border-blue-700 rounded-lg">
                  <Activity className="w-6 h-6 text-blue-400" />
                  <div>
                    <p className="text-white font-semibold">Active Player</p>
                    <p className="text-sm text-slate-400">Played {stats.gamesPlayed} games</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
