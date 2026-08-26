import { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX, Music, Play, Pause } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';

interface AudioPlayerProps {
  shouldPlay: boolean;
  onPlayStateChange?: (playing: boolean) => void;
}

export default function AudioPlayer({ shouldPlay, onPlayStateChange }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Stable ref copies so effects don't go stale
  const onPlayStateChangeRef = useRef(onPlayStateChange);
  useEffect(() => {
    onPlayStateChangeRef.current = onPlayStateChange;
  }, [onPlayStateChange]);

  useEffect(() => {
    const audio = new Audio(birthdayContent.music.songUrl);
    audio.loop = true;
    audio.volume = volume;

    // Detect if audio file is actually available
    audio.addEventListener('error', () => {
      setAudioAvailable(false);
    });

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
    // Only run once on mount — volume is intentionally excluded here
    // because a separate effect handles volume changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync volume / mute state to the audio element
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Play / pause in response to shouldPlay prop changes
  useEffect(() => {
    if (!audioRef.current || !audioAvailable) return;

    if (shouldPlay && !isPlaying) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            onPlayStateChangeRef.current?.(true);
          })
          .catch((err) => {
            console.log('Autoplay blocked or audio missing:', err);
            setIsPlaying(false);
            onPlayStateChangeRef.current?.(false);
          });
      }
    } else if (!shouldPlay && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      onPlayStateChangeRef.current?.(false);
    }
    // isPlaying intentionally omitted — we only want this to fire when shouldPlay changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldPlay, audioAvailable]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      onPlayStateChangeRef.current?.(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          onPlayStateChangeRef.current?.(true);
        })
        .catch((err) => {
          console.warn('Playback failed:', err);
        });
    }
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  // Don't render if audio is confirmed unavailable after an error
  // (still render in unknown state so the UI isn't missing on first load)
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-burgundy-950/80 px-4 py-2 text-gold-200 border border-burgundy-800/40 backdrop-blur-md transition-all duration-300 hover:border-gold-500/40 group">
      <button
        onClick={togglePlay}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-burgundy-800 text-cream-100 hover:bg-gold-500 hover:text-burgundy-950 transition-colors"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <Pause size={14} className="animate-pulse-subtle" />
        ) : (
          <Play size={14} className="ml-0.5" />
        )}
      </button>

      <span className="text-xs font-serif uppercase tracking-widest hidden md:inline max-w-0 overflow-hidden transition-all duration-500 group-hover:max-w-[120px] whitespace-nowrap mr-1">
        {isPlaying ? 'Now Playing' : audioAvailable ? 'Song Paused' : 'No Audio'}
      </span>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleMute}
          className="text-gold-200 hover:text-gold-400 transition-colors"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted ? 0 : volume}
          onChange={(e) => {
            const v = parseFloat(e.target.value);
            setVolume(v);
            if (v > 0) setIsMuted(false);
          }}
          className="h-1 w-12 accent-gold-500 cursor-pointer bg-burgundy-900 rounded-lg appearance-none opacity-0 group-hover:opacity-100 md:group-hover:w-16 transition-all duration-300"
        />
      </div>
      <Music
        size={14}
        className={`text-gold-300/60 ${isPlaying ? 'animate-spin' : ''}`}
        style={{ animationDuration: '6s' }}
      />
    </div>
  );
}
