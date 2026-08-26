import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Imports Components
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import AudioPlayer from './components/AudioPlayer';
import IntroScreen from './components/IntroScreen';
import CountdownScreen from './components/CountdownScreen';
import BalloonsScreen from './components/BalloonsScreen';
import { ThreeDPhotoGallery } from './components/memories/ThreeDPhotoGallery';
import { PhotoFanBoard } from './components/memories/PhotoFanBoard';
import { OurStoryShowcase } from './components/memories/OurStoryShowcase';
import { ThreeDVideoCarousel } from './components/memories/ThreeDVideoCarousel';
import Scrapbook from './components/Scrapbook';
import FullscreenMemory from './components/FullscreenMemory';
import PhoneChat from './components/PhoneChat';
import FinalScreen from './components/FinalScreen';

type StoryState = 'loading' | 'intro' | 'countdown' | 'celebration' | 'gallery' | 'fanboard' | 'showcase' | 'videocarousel' | 'album';

export default function App() {
  const [state, setState] = useState<StoryState>('loading');
  const [playMusic, setPlayMusic] = useState(false);

  return (
    <>
      {/* Global Interactive Elements */}
      <CustomCursor />
      <AudioPlayer shouldPlay={playMusic} onPlayStateChange={setPlayMusic} />

      {/* Global Ambient Background Photo Blend */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110 transition-all duration-1000"
          style={{
            backgroundImage: "url('/images/WhatsApp Image 2026-08-20 at 3.56.20 PM (1).jpeg')",
            backgroundPosition: 'center 30%',
            opacity: 0.55,
            filter: 'blur(2px) saturate(0.7)',
          }}
        />
        {/* Lighter vignette — just enough to keep text readable */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(20, 5, 8, 0.3) 0%, rgba(10, 2, 4, 0.55) 60%, rgba(5, 1, 2, 0.75) 100%)',
          }}
        />
      </div>

      <AnimatePresence mode="wait">
        {state === 'loading' && (
          <LoadingScreen key="loader" onComplete={() => setState('intro')} />
        )}

        {state === 'intro' && (
          <IntroScreen
            key="intro"
            onEnter={() => {
              setState('countdown');
              setPlayMusic(true); // Attempt to trigger audio stream on user action
            }}
          />
        )}

        {state === 'countdown' && (
          <CountdownScreen
            key="countdown"
            onComplete={() => setState('celebration')}
          />
        )}

        {state === 'celebration' && (
          <BalloonsScreen
            key="celebration"
            onContinue={() => setState('gallery')}
          />
        )}

        {state === 'gallery' && (
          <ThreeDPhotoGallery
            key="gallery"
            onContinue={() => setState('fanboard')}
          />
        )}

        {state === 'fanboard' && (
          <PhotoFanBoard
            key="fanboard"
            onContinue={() => setState('showcase')}
          />
        )}

        {state === 'showcase' && (
          <OurStoryShowcase
            key="showcase"
            onContinue={() => setState('videocarousel')}
          />
        )}

        {state === 'videocarousel' && (
          <ThreeDVideoCarousel
            key="videocarousel"
            onContinue={() => setState('album')}
          />
        )}

        {state === 'album' && (
          <motion.div
            key="album-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="w-full flex flex-col bg-cream-100"
            ref={(el) => {
              if (el) window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          >
            {/* Scrollable Cinematic Timeline (Continued) */}
            <FullscreenMemory />
            <Scrapbook />
            <PhoneChat />
            <FinalScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
