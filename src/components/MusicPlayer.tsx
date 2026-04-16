import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthWave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/400/400"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "Digital Dreamer",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/cyber2/400/400"
  },
  {
    id: 3,
    title: "Midnight Drive",
    artist: "Retro Future",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/retro3/400/400"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div id="music-player-container" className="w-full max-w-md bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
      <audio
        id="audio-element"
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div id="player-content" className="flex flex-col items-center gap-6">
        {/* Album Art */}
        <div id="album-art-wrapper" className="relative group">
          <motion.div
            id={`track-art-${currentTrack.id}`}
            key={currentTrack.id}
            initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            className="w-48 h-48 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(255,0,127,0.3)] border-2 border-neon-pink/20"
          >
            <img
              id="track-cover-image"
              src={currentTrack.cover}
              alt={currentTrack.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {isPlaying && (
            <div id="playback-indicator" className="absolute -bottom-2 -right-2 bg-neon-pink p-2 rounded-full shadow-lg">
              <Music className="w-4 h-4 text-black animate-bounce" />
            </div>
          )}
        </div>

        {/* Info */}
        <div id="track-info" className="text-center space-y-1">
          <h3 id="track-title" className="text-xl font-bold text-white tracking-tight font-display">{currentTrack.title}</h3>
          <p id="track-artist" className="text-neon-pink font-medium text-sm uppercase tracking-widest font-mono">{currentTrack.artist}</p>
        </div>

        {/* Progress Bar */}
        <div id="playback-progress-container" className="w-full space-y-2">
          <div id="progress-track" className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              id="progress-fill"
              className="h-full bg-gradient-to-r from-neon-pink to-neon-cyan"
              style={{ width: `${progress}%` }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            />
          </div>
          <div id="playback-status-labels" className="flex justify-between text-[10px] font-mono text-white/30 uppercase tracking-tighter">
            <span>Live Feed</span>
            <span>{isPlaying ? "Streaming" : "Paused"}</span>
          </div>
        </div>

        {/* Controls */}
        <div id="player-controls" className="flex items-center gap-8">
          <button
            id="prev-track-button"
            onClick={handlePrev}
            className="p-2 text-white/60 hover:text-neon-cyan transition-colors active:scale-90"
          >
            <SkipBack className="w-6 h-6 fill-current" />
          </button>

          <button
            id="play-pause-button"
            onClick={togglePlay}
            className="w-16 h-16 flex items-center justify-center bg-white text-black rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            {isPlaying ? (
              <Pause id="pause-icon" className="w-8 h-8 fill-current" />
            ) : (
              <Play id="play-icon" className="w-8 h-8 fill-current ml-1" />
            )}
          </button>

          <button
            id="next-track-button"
            onClick={handleNext}
            className="p-2 text-white/60 hover:text-neon-cyan transition-colors active:scale-90"
          >
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
        </div>

        {/* Volume Indicator */}
        <div id="volume-indicator-container" className="flex items-center gap-2 text-white/20">
          <Volume2 className="w-4 h-4" />
          <div id="volume-bars" className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                id={`volume-bar-${i}`}
                key={i}
                className={`w-1 h-3 rounded-full ${
                  i <= 3 ? "bg-neon-cyan/40" : "bg-white/10"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
