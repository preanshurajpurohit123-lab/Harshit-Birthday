import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mediaConfig } from '../data/photos';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [ready, setReady] = useState(false);

  // Stable ref so the effect never needs onComplete in its dep array.
  // If the parent re-renders and passes a new function reference, the latest
  // version is still called at completion without retriggering the effect.
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const loadingMessages = [
    'Gathering our memories...',
    'Arranging the secret polaroids...',
    'Wrapping up childhood files...',
    'Preloading smiles and laughter...',
    'Getting the ticket booth ready...',
    'Almost there... ✨',
  ];

  useEffect(() => {
    // Cycle loading messages
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1800);

    // Smooth simulated progress 0 → 100
    let simulatedProgress = 0;
    const progressInterval = setInterval(() => {
      simulatedProgress += Math.random() * 6 + 2;
      if (simulatedProgress >= 100) {
        simulatedProgress = 100;
        clearInterval(progressInterval);
        setProgress(100);
        setReady(true);
        setTimeout(() => {
          onCompleteRef.current();
        }, 2200);
      } else {
        setProgress(Math.round(simulatedProgress));
      }
    }, 80);

    // Preload images in the background
    mediaConfig.forEach((item) => {
      if (item.type === 'image') {
        const img = new Image();
        img.src = item.url;
      }
    });

    return () => {
      clearInterval(messageInterval);
      clearInterval(progressInterval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps — intentionally empty; onComplete is consumed via ref
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black px-6 text-cream-100 cinematic-vignette-heavy"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      {/* Background static film grain */}
      <div className="film-grain" />

      <div className="w-full max-w-md text-center">
        {/* Subtle glowing orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-burgundy-900/10 rounded-full blur-3xl" />

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="font-serif text-2xl md:text-3xl tracking-widest text-gold-300 mb-12"
        >
          A piece of us...
        </motion.h2>

        {/* Progress bar */}
        <div className="relative h-[2px] w-full bg-burgundy-950 rounded-full overflow-hidden mb-5">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gold-400"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.15 }}
          />
        </div>

        <div className="flex justify-between items-center text-xs tracking-widest text-burgundy-300 font-mono">
          <AnimatePresence mode="wait">
            {ready ? (
              <motion.span
                key="ready"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-left text-gold-300"
              >
                Ready... stepping into our story ✨
              </motion.span>
            ) : (
              <motion.span
                key={messageIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 0.7, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="text-left"
              >
                {loadingMessages[messageIndex]}
              </motion.span>
            )}
          </AnimatePresence>
          <span className="text-right font-bold text-gold-300">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
