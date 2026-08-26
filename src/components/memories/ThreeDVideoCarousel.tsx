import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { videos } from '../../data/videos';

interface ThreeDVideoCarouselProps {
  onContinue: () => void;
}

export function ThreeDVideoCarousel({ onContinue }: ThreeDVideoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // start muted — required for autoplay policy
  const [isMobile, setIsMobile] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Sync mute state to the active video element
  useEffect(() => {
    const current = videoRefs.current[activeIndex];
    if (current) current.muted = isMuted;
  }, [isMuted, activeIndex]);

  const pauseCurrent = () => {
    const currentVideo = videoRefs.current[activeIndex];
    if (currentVideo) {
      currentVideo.pause();
      setIsPlaying(false);
    }
  };

  const handleNext = () => {
    pauseCurrent();
    setActiveIndex((prev) => (prev + 1) % videos.length);
  };

  const handlePrev = () => {
    pauseCurrent();
    setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const togglePlay = () => {
    const currentVideo = videoRefs.current[activeIndex];
    if (!currentVideo) return;

    if (isPlaying) {
      currentVideo.pause();
      setIsPlaying(false);
    } else {
      // Pause all other videos first
      videoRefs.current.forEach((v, i) => {
        if (i !== activeIndex) v?.pause();
      });
      // Ensure muted state is in sync before play (browsers require muted for autoplay)
      currentVideo.muted = isMuted;
      currentVideo.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn('Video play failed:', err);
      });
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  // 3D Carousel Math
  const getCardStyles = (index: number) => {
    if (isMobile) {
      return index === activeIndex
        ? { opacity: 1, scale: 1, x: 0, zIndex: 10 }
        : { opacity: 0, scale: 0.8, x: index > activeIndex ? '100%' : '-100%', zIndex: 0 };
    }

    const diff = index - activeIndex;
    let scale = 1;
    let x = 0;
    let rotateY = 0;
    let z = 0;
    let opacity = 1;
    let zIndex = 10;
    let brightness = 1;

    let normDiff = diff;
    const len = videos.length;
    if (normDiff > len / 2) normDiff -= len;
    if (normDiff < -len / 2) normDiff += len;
    const absDiff = Math.abs(normDiff);
    const direction = Math.sign(normDiff);

    if (absDiff === 1) {
      scale = 0.8;
      x = direction * 52;
      rotateY = direction * -30;
      z = -120;
      opacity = 0.85;
      zIndex = 5;
      brightness = 0.7;
    } else if (absDiff === 2) {
      scale = 0.65;
      x = direction * 85;
      rotateY = direction * -45;
      z = -240;
      opacity = 0.5;
      zIndex = 2;
      brightness = 0.4;
    } else if (absDiff > 2) {
      scale = 0.5;
      x = direction * 100;
      rotateY = direction * -50;
      z = -350;
      opacity = 0;
      zIndex = 1;
      brightness = 0.2;
    }

    return {
      scale,
      x: `${x}%`,
      rotateY,
      z,
      opacity,
      zIndex,
      filter: `brightness(${brightness})`,
    };
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#120a0a] py-20">

      {/* Header */}
      <div className="relative z-20 text-center mb-16 px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-gold-400 mb-2 font-mono"
        >
          Moments That Move
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-serif text-cream-50"
        >
          Little Clips, Big Memories
        </motion.h2>
      </div>

      {/* 3D Carousel Container */}
      <div
        className="relative w-full max-w-6xl h-[60vh] md:h-[70vh] flex items-center justify-center"
        style={{ perspective: '1200px' }}
      >
        <div
          className="relative w-[300px] md:w-[400px] h-[400px] md:h-[550px] flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <AnimatePresence>
            {videos.map((video, index) => {
              const styles = getCardStyles(index);
              const isActive = index === activeIndex;

              return (
                <motion.div
                  key={index}
                  className="absolute w-full h-full bg-black rounded-xl overflow-hidden shadow-2xl cursor-pointer"
                  style={{
                    transformOrigin: 'center center',
                    boxShadow: isActive
                      ? '0 20px 50px rgba(0,0,0,0.5), 0 0 40px rgba(100,20,30,0.3)'
                      : '0 10px 30px rgba(0,0,0,0.5)',
                  }}
                  initial={false}
                  animate={{
                    x: styles.x,
                    scale: styles.scale,
                    rotateY: styles.rotateY,
                    z: styles.z,
                    opacity: styles.opacity,
                    zIndex: styles.zIndex,
                    filter: styles.filter,
                  }}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                  onClick={() => {
                    if (!isActive) {
                      pauseCurrent();
                      setActiveIndex(index);
                    }
                  }}
                >
                  {/* Film Grain */}
                  <div className="absolute inset-0 film-grain opacity-30 pointer-events-none z-10" />

                  {/* Video Element — always muted initially to satisfy autoplay policy */}
                  <video
                    ref={(el) => { videoRefs.current[index] = el; }}
                    src={video.src}
                    poster={video.poster}
                    className="w-full h-full object-cover"
                    playsInline
                    muted // controlled imperatively via ref
                    loop
                    onEnded={() => setIsPlaying(false)}
                  />

                  {/* Play/Pause Overlay for Active Card */}
                  {isActive && (
                    <div
                      className="absolute inset-0 z-20 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlay();
                      }}
                    >
                      <motion.div
                        className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {isPlaying
                          ? <Pause size={30} fill="currentColor" />
                          : <Play size={30} className="ml-1" fill="currentColor" />
                        }
                      </motion.div>
                    </div>
                  )}

                  {/* Caption Overlay */}
                  <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10">
                    <p className="font-mono text-[10px] text-white/60 tracking-widest uppercase mb-1">
                      {video.date}
                    </p>
                    <p className="font-handwritten text-2xl text-white">
                      {video.caption}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Carousel Navigation (Desktop) */}
        {!isMobile && videos.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-10 md:left-24 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors"
              aria-label="Previous video"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-10 md:right-24 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors"
              aria-label="Next video"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>

      {/* Mute toggle — visible once a video has been played */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: isPlaying || !isMuted ? 1 : 0.4 }}
        onClick={toggleMute}
        className="relative z-20 mt-6 flex items-center gap-2 text-cream-100/60 hover:text-cream-100 transition-colors text-xs font-mono tracking-widest uppercase"
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
      >
        {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        {isMuted ? 'Tap to unmute' : 'Mute'}
      </motion.button>

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-20 mt-10"
      >
        <button
          onClick={onContinue}
          className="px-8 py-3 bg-burgundy-900 text-cream-50 hover:bg-burgundy-950 font-serif tracking-widest text-xs uppercase rounded-full shadow-lg transition-all duration-300 active:scale-95 flex items-center gap-2"
        >
          Keep turning pages <span>→</span>
        </button>
      </motion.div>
    </div>
  );
}
