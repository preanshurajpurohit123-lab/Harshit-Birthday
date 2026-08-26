import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { birthdayContent } from '../data/birthdayContent';

interface BalloonsScreenProps {
  onContinue: () => void;
}

interface Balloon {
  id: number;
  color: string;
  size: number;
  left: number;
  delay: number;
  duration: number;
  swayAmplitude: number;
  depth: 'back' | 'middle' | 'front';
}

export default function BalloonsScreen({ onContinue }: BalloonsScreenProps) {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [showButton, setShowButton] = useState(false);

  const colors = [
    '#58181f', // Burgundy/Red
    '#dca5a5', // Muted pink
    '#e28743', // Orange
    '#eab308', // Yellow
    '#22c55e', // Green
    '#3b82f6', // Blue
  ];

  useEffect(() => {
    // Generate 35 balloons with random attributes
    const generated = Array.from({ length: 18 }).map((_, i) => {
      const size = Math.random() * 50 + 50; // Size between 50px and 100px
      const left = Math.random() * 100; // Left offset percentage
      const delay = Math.random() * 3; // Delay in seconds
      const duration = Math.random() * 6 + 6; // Float speed in seconds
      const color = colors[i % colors.length];
      const swayAmplitude = Math.random() * 40 + 20; // Side-to-side sway width
      
      // Determine depth layers
      let depth: 'back' | 'middle' | 'front' = 'middle';
      if (size < 65) depth = 'back';
      else if (size > 85) depth = 'front';

      return { id: i, color, size, left, delay, duration, swayAmplitude, depth };
    });

    setBalloons(generated);

    // Show proceed button after 2.5 seconds
    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 2500);

    return () => clearTimeout(buttonTimer);
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6 text-center select-none" style={{ background: 'linear-gradient(180deg, rgba(36,7,12,0.82) 0%, rgba(58,11,20,0.78) 50%, rgba(20,4,8,0.88) 100%)' }}>
      <div className="film-grain" />

      {/* Balloons Layer: Back (Farthest, smallest, blurred) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden blur-[2px] opacity-60">
        {balloons
          .filter((b) => b.depth === 'back')
          .map((b) => (
            <FloatingBalloon key={b.id} balloon={b} />
          ))}
      </div>

      {/* Balloons Layer: Middle (Standard size/opacity) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {balloons
          .filter((b) => b.depth === 'middle')
          .map((b) => (
            <FloatingBalloon key={b.id} balloon={b} />
          ))}
      </div>

      {/* Text Content (Layered in between middle and front balloons) */}
      <div className="relative z-20 flex flex-col items-center max-w-lg">
        {/* Decorative Sparkle icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-gold-500/10 text-gold-400 p-3 rounded-full border border-gold-500/20 mb-6"
        >
          <span className="text-2xl animate-pulse">🎟️</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl md:text-5xl text-cream-50 leading-tight mb-4 drop-shadow-md text-shadow-cinematic"
        >
          {birthdayContent.celebration.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-sans text-sm md:text-base text-cream-200 tracking-wide leading-relaxed mb-10 max-w-md"
        >
          {birthdayContent.celebration.subtitle}
        </motion.p>

        <div className="h-14">
          <AnimatePresence>
            {showButton && (
              <motion.button
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={onContinue}
                className="px-8 py-3 bg-burgundy-800 text-cream-50 hover:bg-gold-500 hover:text-burgundy-950 font-serif tracking-widest text-xs uppercase border border-burgundy-700/50 hover:border-gold-400/50 rounded-full shadow-xl transition-all duration-300 active:scale-95"
              >
                Open the Memory Album →
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Balloons Layer: Front (Closest, largest) */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        {balloons
          .filter((b) => b.depth === 'front')
          .map((b) => (
            <FloatingBalloon key={b.id} balloon={b} />
          ))}
      </div>
    </div>
  );
}

// Real balloon shape using SVG — round top, tapered bottom, gloss highlight, knot, curvy string
function FloatingBalloon({ balloon }: { balloon: Balloon }) {
  const w = balloon.size;
  const h = balloon.size * 1.35; // taller than wide = real balloon proportion

  return (
    <motion.div
      initial={{ y: '110vh', x: `${balloon.left}vw` }}
      animate={{
        y: '-15vh',
        x: [
          `${balloon.left}vw`,
          `${balloon.left + balloon.swayAmplitude / 15}vw`,
          `${balloon.left - balloon.swayAmplitude / 15}vw`,
          `${balloon.left}vw`,
        ],
      }}
      transition={{
        y: { duration: balloon.duration, delay: balloon.delay, ease: 'linear', repeat: Infinity },
        x: { duration: balloon.duration * 0.8, delay: balloon.delay, ease: 'easeInOut', repeat: Infinity },
      }}
      className="absolute flex flex-col items-center"
      style={{ width: w, height: h + 60 }}
    >
      <svg
        width={w}
        height={h}
        viewBox={`0 0 100 135`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Balloon body — real pear/teardrop shape */}
        <path
          d="M50 5 C15 5 5 35 5 58 C5 88 22 110 50 115 C78 110 95 88 95 58 C95 35 85 5 50 5 Z"
          fill={balloon.color}
        />
        {/* Shadow underside */}
        <path
          d="M50 115 C35 112 22 100 16 88 C28 108 72 108 84 88 C78 100 65 112 50 115 Z"
          fill="rgba(0,0,0,0.15)"
        />
        {/* Gloss highlight — top left */}
        <ellipse cx="35" cy="30" rx="12" ry="18" fill="rgba(255,255,255,0.32)" transform="rotate(-20 35 30)" />
        {/* Smaller secondary gloss */}
        <ellipse cx="28" cy="24" rx="5" ry="8" fill="rgba(255,255,255,0.18)" transform="rotate(-20 28 24)" />
        {/* Knot at bottom */}
        <path
          d="M44 115 Q50 122 56 115 Q53 119 50 121 Q47 119 44 115 Z"
          fill={balloon.color}
        />
        <circle cx="50" cy="121" r="3" fill={balloon.color} />
      </svg>

      {/* String — slightly wavy */}
      <svg width="20" height="55" viewBox="0 0 20 55" fill="none" className="-mt-1">
        <path
          d="M10 0 Q14 14 8 28 Q4 40 10 55"
          stroke="rgba(0,0,0,0.25)"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
