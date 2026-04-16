import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Trophy, Gamepad2, Music as MusicIcon, Zap, Activity, Shield, Cpu } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div id="app-root" className="min-h-screen bg-[#050505] text-white font-sans selection:bg-neon-cyan/30 overflow-x-hidden relative">
      {/* Background Decorative Elements */}
      <div id="bg-effects" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-cyan/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-pink/5 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      </div>

      {/* Header */}
      <header id="main-header" className="relative z-10 border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div id="logo-section" className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(0,243,255,0.3)] border border-white/10">
              <Zap className="w-7 h-7 text-black fill-current" />
            </div>
            <div>
              <h1 id="app-title" className="text-2xl font-bold tracking-tighter uppercase italic leading-none font-display">Neon Rhythm</h1>
              <p id="app-version" className="text-[10px] text-neon-cyan font-mono tracking-[0.4em] uppercase opacity-60">Arcade OS v2.4.0</p>
            </div>
          </div>

          <div id="header-stats" className="flex items-center gap-12">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-[10px] text-white/30 font-mono uppercase tracking-[0.2em]">System Load</span>
              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                  <div key={i} className={`w-1 h-3 rounded-full ${i < 6 ? 'bg-neon-cyan/60' : 'bg-white/10'}`} />
                ))}
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-white/30 font-mono uppercase tracking-[0.2em]">Session Score</span>
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-yellow-500" />
                <span id="score-counter" className="text-3xl font-bold font-mono text-white tabular-nums tracking-tight">
                  {score.toString().padStart(6, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="relative z-10 max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sidebar - System Controls */}
        <div id="left-sidebar" className="lg:col-span-3 space-y-8 hidden lg:block">
          <section id="input-mapping" className="space-y-4">
            <h2 className="text-xs font-bold text-white/40 uppercase tracking-[0.3em] flex items-center gap-2 font-display">
              <Gamepad2 className="w-4 h-4 text-neon-cyan" />
              Input Mapping
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {['↑', '←', '↓', '→'].map((key) => (
                <div key={key} className="p-4 bg-white/5 border border-white/10 rounded-xl text-center font-mono text-xl hover:bg-white/10 hover:border-neon-cyan/30 transition-all cursor-default group">
                  <span className="group-hover:text-neon-cyan transition-colors">{key}</span>
                </div>
              ))}
            </div>
            <button 
              id="pause-toggle-btn"
              onClick={() => setIsPaused(!isPaused)}
              className="w-full py-4 bg-transparent border border-neon-cyan/30 rounded-xl text-neon-cyan font-bold uppercase tracking-widest text-xs hover:bg-neon-cyan/10 hover:border-neon-cyan transition-all font-display"
            >
              {isPaused ? 'Initialize Core' : 'Suspend Core'}
            </button>
          </section>

          <section id="leaderboard" className="p-6 bg-zinc-900/40 border border-white/5 rounded-2xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest font-display">Neural Rank</h3>
              <Activity className="w-4 h-4 text-neon-pink animate-pulse" />
            </div>
            <div className="space-y-4">
              {[
                { name: 'CYBER_PUNK', score: 12450, rank: '01' },
                { name: 'NEON_GHOST', score: 9820, rank: '02' },
                { name: 'VOID_WALKER', score: 8740, rank: '03' }
              ].map((user, i) => (
                <div key={i} className="flex justify-between items-center group cursor-default">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono text-white/20">{user.rank}</span>
                    <span className="text-xs font-mono text-white/60 group-hover:text-neon-pink transition-colors">{user.name}</span>
                  </div>
                  <span className="text-xs font-mono text-white font-bold tabular-nums">{user.score}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Center - Game Stage */}
        <div id="game-stage" className="lg:col-span-6 flex flex-col items-center justify-center">
          <div id="game-frame" className="relative p-1 bg-gradient-to-br from-neon-cyan/50 via-neon-purple/50 to-neon-pink/50 rounded-2xl shadow-[0_0_60px_rgba(0,243,255,0.15)]">
            <div className="bg-black rounded-[14px] overflow-hidden border border-white/5">
              <SnakeGame onScoreChange={setScore} isPaused={isPaused} />
            </div>
          </div>
          
          <div id="mobile-controls" className="mt-8 lg:hidden w-full max-w-[400px]">
             <button 
              onClick={() => setIsPaused(!isPaused)}
              className="w-full py-5 bg-white/5 border border-white/10 rounded-2xl text-white font-bold uppercase tracking-widest text-sm font-display"
            >
              {isPaused ? 'Resume Protocol' : 'Halt Protocol'}
            </button>
          </div>
        </div>

        {/* Right Sidebar - Audio & Diagnostics */}
        <div id="right-sidebar" className="lg:col-span-3 flex flex-col items-center lg:items-end gap-8">
          <div id="audio-module" className="w-full">
            <h2 className="text-xs font-bold text-white/40 uppercase tracking-[0.3em] flex items-center gap-2 mb-4 lg:justify-end font-display">
              <MusicIcon className="w-4 h-4 text-neon-pink" />
              Audio Engine
            </h2>
            <MusicPlayer />
          </div>

          <div id="diagnostics-panel" className="w-full p-6 bg-zinc-900/40 border border-white/5 rounded-2xl space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-neon-cyan" />
                <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Diagnostics</span>
              </div>
              <Shield className="w-4 h-4 text-green-500/50" />
            </div>
            
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-white/20 uppercase">
                  <span>Neural Sync</span>
                  <span className="text-neon-cyan">98.4%</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '98.4%' }}
                    className="h-full bg-neon-cyan"
                  />
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-white/20 uppercase">
                  <span>Buffer Health</span>
                  <span className="text-neon-pink">Optimal</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ x: [-100, 400] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="h-full w-24 bg-gradient-to-r from-transparent via-neon-pink to-transparent"
                  />
                </div>
              </div>
            </div>
            
            <p className="text-[9px] font-mono text-white/20 uppercase tracking-tighter border-t border-white/5 pt-4">
              <span className="text-neon-cyan mr-2">●</span>
              All systems operational. Neural link established.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer id="app-footer" className="relative z-10 mt-12 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">
          <div className="flex items-center gap-4">
            <p>© 2024 NEON_RHYTHM_LABS</p>
            <span className="hidden md:inline">|</span>
            <p className="hidden md:inline">Built for the Void</p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-neon-cyan transition-colors border-b border-transparent hover:border-neon-cyan/30 pb-1">Privacy_Protocol</a>
            <a href="#" className="hover:text-neon-cyan transition-colors border-b border-transparent hover:border-neon-cyan/30 pb-1">Source_Code</a>
            <a href="#" className="hover:text-neon-cyan transition-colors border-b border-transparent hover:border-neon-cyan/30 pb-1">Terminal_Access</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
