import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';

export default function FinalScreen() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.6,
        delayChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: 'easeOut' as const } }
  };

  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-black via-burgundy-950 to-black flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <div className="film-grain" />

      {/* Pulsing deep red background glow */}
      <div className="absolute w-72 h-72 rounded-full bg-burgundy-800/10 blur-[100px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="max-w-md z-10 flex flex-col items-center gap-6"
      >
        {/* Heart Icon decoration */}
        <motion.div
          variants={itemVariants}
          className="text-gold-500 mb-2"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart size={32} fill="currentColor" />
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.h2
          variants={itemVariants}
          className="font-serif text-4xl md:text-5xl text-cream-50 tracking-wide text-shadow-cinematic"
        >
          {birthdayContent.ending.title}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="font-sans text-sm uppercase tracking-[0.25em] text-burgundy-300 font-medium"
        >
          {birthdayContent.ending.subtitle}
        </motion.p>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="w-12 h-[1px] bg-gold-600/30 my-2"
        />

        {/* Line 3 */}
        <motion.p
          variants={itemVariants}
          className="font-handwritten text-2xl md:text-3xl text-gold-300 leading-relaxed max-w-xs"
        >
          {birthdayContent.ending.line3}
        </motion.p>

        {/* Signoff */}
        <motion.p
          variants={itemVariants}
          className="font-serif italic text-xs tracking-widest text-cream-200/50 mt-8 uppercase"
        >
          {birthdayContent.ending.signoff}
        </motion.p>
      </motion.div>

      {/* Tiny copyright credits */}
      <div className="absolute bottom-6 text-[8px] font-mono tracking-widest text-neutral-600 uppercase">
        © 2026 A Little Piece of Us. All Rights Reserved.
      </div>
    </section>
  );
}
