import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function FullscreenMemory() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Featured fullscreen cinematic memory photo
  const highlightPhoto = {
    url: '/images/couple_flower_landscape.jpg',
    src: '/images/couple_flower_landscape.jpg',
    caption: 'Flower in hair 🌸 Us',
    title: 'Favorite Memory',
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Slow zoom effect on scroll: scales from 1.05 to 1.25
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 1, 1, 0.4]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-black flex flex-col items-center justify-center py-20 overflow-hidden"
    >
      <div className="film-grain" />

      {/* Dim vignette backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10 pointer-events-none" />

      <div className="w-full max-w-4xl px-6 flex flex-col items-center justify-center relative z-10">
        <motion.div
          style={{ opacity }}
          className="w-full flex flex-col items-center"
        >
          {/* Framed Photograph container */}
          <div className="w-full aspect-[16/10] md:aspect-[16/9] rounded-lg overflow-hidden shadow-2xl border border-neutral-800 bg-neutral-950 relative">
            <motion.img
              src={highlightPhoto.url}
              alt="Cinematic Memory"
              style={{ scale }}
              className="w-full h-full object-cover filter contrast-[1.02] brightness-[0.85]"
            />
            {/* Soft inner shadow vignette */}
            <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.8)] pointer-events-none" />
          </div>

          {/* Underneath Message */}
          <div className="text-center mt-10 max-w-md px-4">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 0.85, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1, delay: 0.3 }}
              className="font-serif italic text-lg md:text-xl text-gold-200 tracking-wide leading-relaxed text-shadow-cinematic"
            >
              "Of all the places I've been, this is one of my favorite memories."
            </motion.p>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.4 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="block font-mono text-[10px] uppercase tracking-widest text-cream-100 mt-3"
            >
              Letting the moment breathe
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
