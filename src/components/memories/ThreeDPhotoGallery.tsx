import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { photos, type PhotoData } from '../../data/photos';
import { MemoryModal } from './MemoryModal';

interface ThreeDPhotoGalleryProps {
  onContinue: () => void;
}

export function ThreeDPhotoGallery({ onContinue }: ThreeDPhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoData | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Mouse interaction values
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 30, stiffness: 100, mass: 1 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Calculate rotation based on mouse position
  const rotateX = useTransform(springY, [0, 1], [8, -8]);
  const rotateY = useTransform(springX, [0, 1], [-8, 8]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || isMobile) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Controlled rotations for each photo (slight tilt for polaroid feel)
  const rotations = [-3, 2, -1.5, 1, -2.5, 3, -1, 2.5, -2];

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-burgundy-950/80 backdrop-blur-[2px] py-16 md:py-20">
      <div className="absolute inset-0 film-grain opacity-40 pointer-events-none" />

      {/* Header */}
      <div className="relative z-20 text-center mb-10 md:mb-14 px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-gold-400 mb-2 font-mono"
        >
          Our Memories
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-serif text-cream-50"
        >
          Moments in Time
        </motion.h2>
      </div>

      {/* 3D Grid Container */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-5xl px-4 md:px-8"
        style={{ perspective: isMobile ? 'none' : '1200px' }}
      >
        <motion.div
          style={{
            rotateX: isMobile ? 0 : rotateX,
            rotateY: isMobile ? 0 : rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 justify-items-center"
        >
          {photos.gallery.map((photo, i) => {
            // Each card needs a unique gradient ID — duplicate IDs in the same SVG document
            // cause all but the first gradient to be ignored by the browser.
            const gradientId = `heartGradient-${i}`;
            return (
              <motion.div
                key={i}
                className="w-full bg-cream-50 p-2 md:p-3 rounded-md shadow-2xl cursor-pointer group"
                style={{
                  maxWidth: '240px',
                  transformOrigin: 'center center',
                }}
                initial={{ opacity: 0, y: 30, rotate: rotations[i % rotations.length] }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotate: rotations[i % rotations.length],
                }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{
                  scale: 1.08,
                  rotate: 0,
                  zIndex: 20,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  transition: { duration: 0.3 },
                }}
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="w-full aspect-[3/4] relative overflow-hidden rounded-[2px] bg-black/10">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                    <p className="text-white font-handwritten text-lg md:text-xl text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {photo.caption}
                    </p>
                    <p className="text-white/70 font-mono text-[9px] uppercase tracking-widest mt-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      Expand
                    </p>
                  </div>
                </div>

                {/* Heart Pin — unique gradient ID per card */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 drop-shadow-md">
                  <div className="relative w-8 h-8 flex items-center justify-center transform -rotate-6">
                    <div className="absolute inset-0 translate-y-[2px] rounded-full bg-black/20 blur-[2px]" />
                    <svg viewBox="0 0 24 24" className="w-full h-full relative z-10 drop-shadow-sm">
                      <defs>
                        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#ff4b4b" />
                          <stop offset="50%" stopColor="#d80000" />
                          <stop offset="100%" stopColor="#8a0000" />
                        </linearGradient>
                      </defs>
                      <path fill={`url(#${gradientId})`} d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                    <div className="absolute top-[4px] left-[6px] w-2 h-2 bg-white/60 rounded-full blur-[1px] z-20" />
                    <div className="absolute top-[8px] right-[6px] w-1 h-3 bg-white/20 rounded-full blur-[0.5px] rotate-45 z-20" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-20 mt-12"
      >
        <button
          onClick={onContinue}
          className="px-8 py-3 bg-transparent text-cream-50 hover:bg-cream-50/10 font-serif tracking-widest text-xs uppercase border border-cream-50/30 hover:border-gold-400/50 rounded-full transition-all duration-300 active:scale-95 flex items-center gap-2"
        >
          Keep going <span>→</span>
        </button>
      </motion.div>

      <MemoryModal
        isOpen={!!selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
        photo={selectedPhoto}
      />
    </div>
  );
}
