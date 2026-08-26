import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Heart, Sparkles, Star } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import { mediaConfig } from '../data/photos';

export default function Scrapbook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const isAnimatingRef = useRef(false); // guard against rapid clicking during flip

  const pages = birthdayContent.scrapbook.pages;
  const totalPages = pages.length;

  const handleNext = () => {
    if (currentPage >= totalPages - 1 || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setDirection('next');
    setTimeout(() => {
      setCurrentPage((prev) => prev + 1);
      // Allow next flip after animation completes (600 ms flip + small buffer)
      setTimeout(() => { isAnimatingRef.current = false; }, 700);
    }, 400);
  };

  const handlePrev = () => {
    if (currentPage <= 0 || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setDirection('prev');
    setTimeout(() => {
      setCurrentPage((prev) => prev - 1);
      setTimeout(() => { isAnimatingRef.current = false; }, 700);
    }, 400);
  };

  const activePageData = pages[currentPage];
  const pageMedia = mediaConfig.filter(
    (item) => item.category === activePageData.category
  );

  // Animation variants for 3D page flip
  const pageVariants = {
    initial: (dir: 'next' | 'prev') => ({
      rotateY: dir === 'next' ? 90 : -90,
      opacity: 0,
    }),
    animate: {
      rotateY: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
    exit: (dir: 'next' | 'prev') => ({
      rotateY: dir === 'next' ? -90 : 90,
      opacity: 0,
      transition: {
        duration: 0.6,
        ease: 'easeIn' as const,
      },
    }),
  };

  return (
    <section className="relative min-h-screen w-full bg-cream-100 py-24 px-6 paper-texture flex flex-col items-center justify-center overflow-hidden border-t border-cream-300/40">
      <div className="film-grain" />

      {/* Header */}
      <div className="max-w-xl text-center mb-12 relative z-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-burgundy-950 font-bold mb-3"
        >
          {birthdayContent.scrapbook.title}
        </motion.p>
        <h2 className="font-serif text-3xl md:text-4xl text-burgundy-900 leading-tight">
          {birthdayContent.scrapbook.subtitle}
        </h2>
      </div>

      {/* Book Container (3D perspective) */}
      <div className="relative w-full max-w-4xl min-h-[580px] bg-cream-50 p-6 md:p-8 rounded-xl shadow-2xl border border-gold-600/10 flex flex-col md:flex-row justify-between gap-8 paper-texture perspective-1000">

        {/* Binder Rings/Spine Decoration (Desktop only) */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[40px] -translate-x-1/2 flex flex-col justify-around py-8 pointer-events-none z-30 hidden md:flex">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="flex items-center justify-center gap-1">
              <div className="w-8 h-3 rounded-full bg-gradient-to-r from-neutral-300 via-neutral-100 to-neutral-400 border border-neutral-400 shadow-md transform rotate-[-15deg] translate-x-[-2px]" />
            </div>
          ))}
          <div className="absolute inset-y-0 left-1/2 w-[2px] bg-neutral-900/15 -translate-x-1/2" />
        </div>

        {/* Page Content */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentPage}
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ transformOrigin: direction === 'next' ? 'left center' : 'right center' }}
            className="w-full flex flex-col md:flex-row justify-between gap-8 transform-style-3d backface-hidden z-20"
          >
            {/* LEFT PAGE: Photo Album Panel */}
            <div className="w-full md:w-1/2 flex flex-col items-center justify-center relative">
              {/* Doodles behind photo */}
              <div className="absolute -top-6 -left-6 text-gold-500 opacity-30 rotate-[-15deg] select-none">
                <Star size={44} fill="currentColor" />
              </div>
              <div className="absolute -bottom-8 -right-4 text-accentPink-300 opacity-40 rotate-[12deg] select-none">
                <Heart size={48} fill="currentColor" />
              </div>

              {/* Polaroid-style frame */}
              <div className="relative p-3 bg-white shadow-lg border border-cream-200 rounded-[2px] max-w-[320px] rotate-[-2deg] transition-all hover:rotate-0 duration-300">
                {/* Tape detail */}
                <div className="absolute top-[-10px] left-1/3 w-16 h-5 bg-cream-100/60 border border-white/30 shadow-sm opacity-90 select-none rotate-2" />

                <div className="aspect-[4/3] w-full bg-cream-200 overflow-hidden shadow-inner">
                  {pageMedia.length > 0 ? (
                    pageMedia[0].type === 'video' ? (
                      <video
                        src={pageMedia[0].url}
                        controls
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={pageMedia[0].url}
                        alt="Scrapbook Memory"
                        className="w-full h-full object-cover"
                      />
                    )
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-burgundy-900/30 font-mono">
                      No Photo Loaded
                    </div>
                  )}
                </div>

                <div className="mt-3 text-center font-handwritten text-xl text-burgundy-950">
                  {pageMedia.length > 0 ? pageMedia[0].title : 'Special Memory'}
                </div>
              </div>

              {/* Ticket fragment decoration */}
              <div className="absolute bottom-4 left-6 hidden md:block bg-yellow-100/60 text-burgundy-950/60 font-mono text-[9px] px-2 py-1 border border-yellow-200 rounded rotate-[-8deg] opacity-70">
                ★ PARIS PREMIERE ★
              </div>
            </div>

            {/* RIGHT PAGE: Message & Notes Panel */}
            <div className="w-full md:w-1/2 flex flex-col justify-center px-4 md:px-8 relative">
              <div className="absolute top-2 right-4 text-gold-500 opacity-20 select-none">
                <Sparkles size={36} />
              </div>

              <div className="font-mono text-xs text-burgundy-600/60 uppercase tracking-widest mb-4">
                Page {activePageData.pageNumber} of {totalPages}
              </div>

              <h3 className="font-serif text-2xl md:text-3xl font-bold text-burgundy-900 tracking-wide mb-6">
                {activePageData.title}
              </h3>

              <p className="font-handwritten text-2xl md:text-3xl text-burgundy-950/90 leading-relaxed max-w-sm">
                {activePageData.text}
              </p>

              <div className="mt-8 flex gap-3 text-accentPink-500/50">
                <Heart size={20} fill="currentColor" className="animate-pulse" />
                <span className="font-handwritten text-lg text-burgundy-900/40 select-none">
                  Always you.
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Page turn seam (Mobile only) */}
        <div className="h-[1px] w-full bg-neutral-900/10 my-4 md:hidden" />
      </div>

      {/* Navigation controls */}
      <div className="flex items-center gap-6 mt-10 relative z-10">
        <button
          onClick={handlePrev}
          disabled={currentPage === 0}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-burgundy-800/20 text-burgundy-900 hover:bg-burgundy-800 hover:text-cream-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-burgundy-900 transition-colors tracking-widest text-xs font-mono uppercase"
        >
          <ArrowLeft size={14} />
          Prev Page
        </button>

        <span className="font-serif text-sm text-burgundy-950 font-bold">
          {currentPage + 1} / {totalPages}
        </span>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages - 1}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-burgundy-800/20 text-burgundy-900 hover:bg-burgundy-800 hover:text-cream-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-burgundy-900 transition-colors tracking-widest text-xs font-mono uppercase"
        >
          Turn Page
          <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}
