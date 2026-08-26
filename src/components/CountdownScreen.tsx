import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { birthdayContent } from '../data/birthdayContent';

interface CountdownScreenProps {
  onComplete: () => void;
}

interface FireParticleData {
  i: number;
  x: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
  yEnd: number;
  scaleEnd: number;
}

// Fire particle component — props are pre-computed to avoid StrictMode double-invoke flicker
function FireParticle({ data }: { data: FireParticleData }) {
  return (
    <motion.div
      key={data.i}
      className="absolute rounded-full pointer-events-none"
      style={{
        width: data.size,
        height: data.size,
        background: `radial-gradient(circle, ${data.color}, transparent)`,
        bottom: '40%',
        left: '50%',
        translateX: '-50%',
        filter: 'blur(2px)',
      }}
      initial={{ y: 0, x: 0, opacity: 1, scale: 1 }}
      animate={{
        y: -data.yEnd,
        x: data.x,
        opacity: 0,
        scale: data.scaleEnd,
      }}
      transition={{ duration: data.duration, delay: data.delay, ease: 'easeOut' }}
    />
  );
}

export default function CountdownScreen({ onComplete }: CountdownScreenProps) {
  const [stage, setStage] = useState<'showOld' | 'makeAWish' | 'fireOld' | 'showNew' | 'reveal' | 'finished'>('showOld');
  const [fireParticles, setFireParticles] = useState<FireParticleData[]>([]);

  // Memoize sparkle positions so they don't recompute on every render
  const sparkles = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 5 + 2,
        delay: Math.random() * 2,
        duration: Math.random() * 3 + 2,
      })),
    []
  );

  useEffect(() => {
    const onCompleteRef = onComplete; // capture once

    // 1. Show old age for 1.8 s
    const t1 = setTimeout(() => setStage('makeAWish'), 1800);

    // 2. "Make a Wish" shows for 2 s, then start fire
    const t2 = setTimeout(() => {
      setStage('fireOld');
      // Pre-compute all random values here so particles are stable across renders
      const colors = ['#ff4400', '#ff7700', '#ffaa00', '#ffdd00', '#ff2200'];
      const particles: FireParticleData[] = Array.from({ length: 60 }, (_, i) => ({
        i,
        x: (Math.random() - 0.5) * 300,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 18 + 8,
        duration: Math.random() * 0.8 + 0.5,
        delay: Math.random() * 0.4,
        yEnd: Math.random() * 400 + 200,
        scaleEnd: Math.random() * 1.5 + 0.5,
      }));
      setFireParticles(particles);
    }, 3800);

    // 3. After fire animation (0.9 s), hide old age and show new
    const t3 = setTimeout(() => setStage('showNew'), 4700);

    // 4. New age faded in — show subtitles
    const t4 = setTimeout(() => setStage('reveal'), 5600);

    // 5. Reveal text stays, then complete
    const t5 = setTimeout(() => {
      setStage('finished');
      onCompleteRef();
    }, 9000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps — onComplete is stable from parent

  const isOldVisible = stage === 'showOld' || stage === 'makeAWish' || stage === 'fireOld';
  const isNewVisible = stage === 'showNew' || stage === 'reveal';

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6 cinematic-vignette-heavy text-cream-50">
      <div className="film-grain" />

      {/* Sparkles after reveal */}
      {(stage === 'reveal' || stage === 'showNew') && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {sparkles.map((sparkle) => (
            <motion.div
              key={sparkle.id}
              className="absolute bg-gold-300 rounded-full"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                width: sparkle.size,
                height: sparkle.size,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 0.9, 0], scale: [0, 1.3, 0], y: [0, -40] }}
              transition={{ duration: sparkle.duration, delay: sparkle.delay, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}
        </div>
      )}

      {/* Ambient glow */}
      <motion.div
        className="absolute w-96 h-96 rounded-full blur-[120px] pointer-events-none"
        animate={{
          backgroundColor:
            stage === 'fireOld'
              ? 'rgba(255, 80, 0, 0.25)'
              : stage === 'reveal' || stage === 'showNew'
              ? 'rgba(197, 168, 128, 0.15)'
              : 'rgba(88, 24, 31, 0.12)',
          scale: stage === 'reveal' ? 1.4 : 1,
        }}
        transition={{ duration: 1.2 }}
      />

      {/* Fire particles */}
      <AnimatePresence>
        {stage === 'fireOld' && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
            {fireParticles.map((p) => (
              <FireParticle key={p.i} data={p} />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="text-center z-10 flex flex-col items-center justify-center relative">

        {/* "Make a Wish" popup */}
        <AnimatePresence>
          {stage === 'makeAWish' && (
            <motion.div
              className="absolute -top-36 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 pointer-events-none"
              initial={{ opacity: 0, y: 20, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="text-5xl animate-bounce">🕯️</div>
              <div className="bg-cream-50/10 backdrop-blur-md border border-gold-400/30 rounded-full px-6 py-2">
                <p className="text-gold-300 font-serif text-lg tracking-wider whitespace-nowrap">
                  Make a Wish, Harshit... 🌙
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The big numbers */}
        <AnimatePresence mode="wait">
          {/* Old age */}
          {isOldVisible && (
            <motion.div
              key="old-age"
              initial={{ scale: 0.85, opacity: 0, filter: 'blur(15px)' }}
              animate={{
                scale: stage === 'fireOld' ? [1, 1.05, 0.85] : 1,
                opacity: stage === 'fireOld' ? [1, 1, 0] : 1,
                filter: stage === 'fireOld' ? ['blur(0px)', 'blur(0px)', 'blur(20px)'] : 'blur(0px)',
                y: stage === 'fireOld' ? [0, -20, -60] : 0,
              }}
              exit={{ scale: 0.7, opacity: 0, y: -80, filter: 'blur(20px)' }}
              transition={{
                duration: stage === 'fireOld' ? 0.85 : 0.7,
                ease: 'easeInOut',
              }}
              className="font-serif text-[11rem] md:text-[16rem] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-cream-50 via-gold-200 to-gold-500 font-bold select-none drop-shadow-[0_15px_30px_rgba(88,24,31,0.2)]"
            >
              {birthdayContent.countdownStartAge}
            </motion.div>
          )}

          {/* New age */}
          {isNewVisible && (
            <motion.div
              key="new-age"
              initial={{ scale: 0.5, opacity: 0, filter: 'blur(30px)', y: 60 }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(0px)', y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[11rem] md:text-[16rem] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-cream-50 via-gold-200 to-gold-400 font-bold select-none drop-shadow-[0_15px_60px_rgba(197,168,128,0.4)]"
            >
              {birthdayContent.age}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtitle reveal */}
        <div className="h-20 flex items-center justify-center mt-4">
          <AnimatePresence>
            {stage === 'reveal' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.9 }}
                className="flex flex-col items-center gap-1"
              >
                <p className="text-sm uppercase tracking-[0.3em] text-burgundy-300 font-medium">
                  {birthdayContent.countdown.revealSubtitle}
                </p>
                <h2 className="text-2xl md:text-3xl font-serif tracking-wide text-gold-300">
                  {birthdayContent.countdown.revealMain}
                </h2>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
