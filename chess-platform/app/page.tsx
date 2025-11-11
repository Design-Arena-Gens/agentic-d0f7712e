'use client';

import Link from 'next/link';
import { Swords, Clock, Puzzle, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">♔ Chess Platform</h1>
          <nav className="flex gap-4">
            <Link href="/live" className="text-slate-300 hover:text-white transition">
              Live Games
            </Link>
            <Link href="/daily" className="text-slate-300 hover:text-white transition">
              Daily Games
            </Link>
            <Link href="/puzzles" className="text-slate-300 hover:text-white transition">
              Puzzles
            </Link>
            <Link href="/stats" className="text-slate-300 hover:text-white transition">
              Stats
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Master the Game of Chess
          </h2>
          <p className="text-xl text-slate-300">
            Play live games, solve tactical puzzles, and track your progress
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/live">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:bg-slate-800/70 transition cursor-pointer group">
              <div className="flex justify-center mb-4">
                <Swords className="w-12 h-12 text-blue-400 group-hover:scale-110 transition" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 text-center">
                Live Games
              </h3>
              <p className="text-slate-400 text-center">
                Play real-time chess with opponents worldwide
              </p>
            </div>
          </Link>

          <Link href="/daily">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:bg-slate-800/70 transition cursor-pointer group">
              <div className="flex justify-center mb-4">
                <Clock className="w-12 h-12 text-green-400 group-hover:scale-110 transition" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 text-center">
                Daily Games
              </h3>
              <p className="text-slate-400 text-center">
                Play correspondence chess at your own pace
              </p>
            </div>
          </Link>

          <Link href="/puzzles">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:bg-slate-800/70 transition cursor-pointer group">
              <div className="flex justify-center mb-4">
                <Puzzle className="w-12 h-12 text-purple-400 group-hover:scale-110 transition" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 text-center">
                Tactical Puzzles
              </h3>
              <p className="text-slate-400 text-center">
                Sharpen your skills with chess puzzles
              </p>
            </div>
          </Link>

          <Link href="/stats">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 hover:bg-slate-800/70 transition cursor-pointer group">
              <div className="flex justify-center mb-4">
                <TrendingUp className="w-12 h-12 text-orange-400 group-hover:scale-110 transition" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 text-center">
                Performance Stats
              </h3>
              <p className="text-slate-400 text-center">
                Analyze your games and track improvement
              </p>
            </div>
          </Link>
        </div>

        <div className="mt-16 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            Quick Start
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">1</div>
              <p className="text-slate-300">Choose your game mode</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">2</div>
              <p className="text-slate-300">Play or solve puzzles</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-400 mb-2">3</div>
              <p className="text-slate-300">Track your progress</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
