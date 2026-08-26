import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';

interface IntroScreenProps {
  onEnter: () => void;
}

// Floating heart particle
function FloatingHeart({ x, y, size, delay, duration }: { x: number; y: number; size: number; delay: number; duration: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none text-red-500/60"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, y: 0, scale: 0 }}
      animate={{ opacity: [0, 0.8, 0], y: -80, scale: [0, 1, 0.5] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeOut' }}
    >
      <Heart size={size} fill="currentColor" />
    </motion.div>
  );
}

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  // Floating hearts data
  const hearts = [
    // Left region
    { x: 5,  y: 30, size: 10, delay: 0,    duration: 4.2 },
    { x: 8,  y: 55, size: 7,  delay: 2.1,  duration: 3.6 },
    { x: 12, y: 75, size: 13, delay: 0.8,  duration: 4.5 },
    { x: 15, y: 42, size: 9,  delay: 3.2,  duration: 3.9 },
    { x: 18, y: 88, size: 6,  delay: 1.5,  duration: 4.0 },
    // Left-center region
    { x: 22, y: 35, size: 8,  delay: 0.4,  duration: 3.7 },
    { x: 25, y: 60, size: 11, delay: 1.9,  duration: 4.3 },
    { x: 28, y: 82, size: 7,  delay: 2.8,  duration: 3.5 },
    { x: 32, y: 48, size: 14, delay: 0.6,  duration: 4.6 },
    { x: 35, y: 70, size: 9,  delay: 3.5,  duration: 3.8 },
    // Center region
    { x: 40, y: 25, size: 6,  delay: 1.0,  duration: 4.1 },
    { x: 43, y: 85, size: 10, delay: 2.4,  duration: 3.6 },
    { x: 47, y: 55, size: 8,  delay: 0.2,  duration: 4.4 },
    { x: 50, y: 78, size: 12, delay: 1.7,  duration: 3.9 },
    { x: 53, y: 38, size: 7,  delay: 3.0,  duration: 4.0 },
    // Right-center region
    { x: 58, y: 65, size: 11, delay: 0.9,  duration: 4.2 },
    { x: 62, y: 45, size: 9,  delay: 2.6,  duration: 3.7 },
    { x: 65, y: 80, size: 6,  delay: 1.3,  duration: 4.5 },
    { x: 68, y: 32, size: 13, delay: 0.5,  duration: 3.8 },
    { x: 72, y: 72, size: 8,  delay: 3.3,  duration: 4.1 },
    // Right region
    { x: 76, y: 50, size: 10, delay: 1.1,  duration: 3.6 },
    { x: 80, y: 85, size: 7,  delay: 2.2,  duration: 4.3 },
    { x: 83, y: 40, size: 15, delay: 0.3,  duration: 3.9 },
    { x: 86, y: 68, size: 9,  delay: 2.9,  duration: 4.0 },
    { x: 88, y: 28, size: 6,  delay: 1.6,  duration: 4.4 },
    // Far-right region
    { x: 91, y: 58, size: 11, delay: 0.7,  duration: 3.5 },
    { x: 94, y: 76, size: 8,  delay: 3.1,  duration: 4.2 },
    { x: 96, y: 42, size: 16, delay: 1.4,  duration: 3.8 },
    { x: 3,  y: 90, size: 10, delay: 2.5,  duration: 4.3 },
    { x: 50, y: 92, size: 7,  delay: 0.1,  duration: 3.7 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.25, delayChildren: 0.3 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as const, damping: 22, stiffness: 90 } }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(circle at 50% 35%, rgba(255,170,170,0.10), transparent 35%), linear-gradient(180deg, #24070C 0%, #3A0B14 45%, #5A1C27 100%)' }}
    >
      {/* ── FILM GRAIN ── */}
      <div className="film-grain" />

      {/* ── BACKGROUND: Theatrical Spotlight beams ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Center top spotlight */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[500px]"
          style={{ background: 'conic-gradient(from 260deg at 50% 0%, transparent 0deg, rgba(180,60,60,0.18) 18deg, transparent 36deg)' }}
        />
        {/* Left spotlight */}
        <div
          className="absolute top-0 left-0 w-[400px] h-[600px]"
          style={{ background: 'conic-gradient(from 270deg at 0% 0%, transparent 0deg, rgba(140,40,40,0.12) 22deg, transparent 44deg)' }}
        />
        {/* Right spotlight */}
        <div
          className="absolute top-0 right-0 w-[400px] h-[600px]"
          style={{ background: 'conic-gradient(from 250deg at 100% 0%, transparent 0deg, rgba(140,40,40,0.12) 22deg, transparent 44deg)' }}
        />
      </div>

      {/* ── BACKGROUND: Stage Floor glow ── */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(120,20,30,0.4) 0%, transparent 70%)' }}
      />

      {/* ── CURTAIN DRAPES — Left ── */}
      <div className="absolute left-0 top-0 h-full w-28 md:w-40 pointer-events-none overflow-hidden">
        {/* Main fabric */}
        <div className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, #2a0608 0%, #5a0e14 40%, #3d0610 70%, transparent 100%)',
          }}
        />
        {/* Fold highlights */}
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="absolute top-0 bottom-0 w-3"
            style={{
              left: `${i * 28 + 8}%`,
              background: i % 2 === 0
                ? 'linear-gradient(90deg, transparent, rgba(255,180,150,0.06), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(0,0,0,0.15), transparent)',
            }}
          />
        ))}
        {/* Top gather/valance */}
        <div className="absolute top-0 left-0 right-0 h-12"
          style={{ background: 'linear-gradient(180deg, #1a0307 0%, transparent 100%)' }}
        />
        {/* Bottom drape swoop */}
        <div className="absolute bottom-0 left-0 right-[-10px] h-20 rounded-b-full"
          style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(90,14,20,0.8) 0%, transparent 80%)' }}
        />
        {/* Gold trim */}
        <div className="absolute top-0 bottom-0 right-0 w-[3px]"
          style={{ background: 'linear-gradient(180deg, #c5a880 0%, #8c6a3a 40%, #c5a880 70%, #8c6a3a 100%)', opacity: 0.5 }}
        />
      </div>

      {/* ── CURTAIN DRAPES — Right ── */}
      <div className="absolute right-0 top-0 h-full w-28 md:w-40 pointer-events-none overflow-hidden">
        <div className="absolute inset-0"
          style={{
            background: 'linear-gradient(270deg, #2a0608 0%, #5a0e14 40%, #3d0610 70%, transparent 100%)',
          }}
        />
        {[0, 1, 2, 3].map(i => (
          <div key={i} className="absolute top-0 bottom-0 w-3"
            style={{
              right: `${i * 28 + 8}%`,
              background: i % 2 === 0
                ? 'linear-gradient(90deg, transparent, rgba(255,180,150,0.06), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(0,0,0,0.15), transparent)',
            }}
          />
        ))}
        <div className="absolute top-0 left-0 right-0 h-12"
          style={{ background: 'linear-gradient(180deg, #1a0307 0%, transparent 100%)' }}
        />
        <div className="absolute bottom-0 left-[-10px] right-0 h-20 rounded-b-full"
          style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(90,14,20,0.8) 0%, transparent 80%)' }}
        />
        {/* Gold trim */}
        <div className="absolute top-0 bottom-0 left-0 w-[3px]"
          style={{ background: 'linear-gradient(180deg, #c5a880 0%, #8c6a3a 40%, #c5a880 70%, #8c6a3a 100%)', opacity: 0.5 }}
        />
      </div>

      {/* ── TOP VALANCE (Pelmet) ── */}
      <div className="absolute top-0 left-0 right-0 h-14 pointer-events-none z-10"
        style={{ background: 'linear-gradient(180deg, #1a0307 0%, #2d060a 60%, transparent 100%)' }}
      >
        {/* Gold scallop edge */}
        <div className="absolute bottom-0 left-0 right-0 h-3 flex overflow-hidden">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="flex-1 rounded-b-full h-3"
              style={{ background: '#c5a880', opacity: 0.35 }}
            />
          ))}
        </div>
      </div>

      {/* ── FLOATING HEARTS ── */}
      {hearts.map((h, i) => (
        <FloatingHeart key={i} {...h} />
      ))}

      {/* ── MAIN CONTENT ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-20 w-full max-w-3xl mx-auto flex flex-col items-center px-4"
      >
        {/* NOW SHOWING label */}
        <motion.p variants={itemVariants}
          className="text-[11px] uppercase tracking-[0.45em] font-bold mb-3"
          style={{ color: '#c5a880' }}
        >
          {birthdayContent.intro.title}
        </motion.p>

        {/* Subtitle */}
        <motion.h1 variants={itemVariants}
          className="font-serif text-2xl md:text-4xl text-center leading-tight mb-8 text-shadow-cinematic"
          style={{ color: '#f5ede0' }}
        >
          {birthdayContent.intro.subtitle}
        </motion.h1>

        {/* ══════════════════════════════════
            THE CINEMA TICKET
            Mimicking the uploaded reference:
            Left: dark red cinematic panel
            Right: cream barcode stub
        ══════════════════════════════════ */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={onEnter}
          className="interactive-ticket w-full max-w-[700px] cursor-pointer select-none"
          style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.7)) drop-shadow(0 0 30px rgba(140,40,40,0.3))' }}
        >
          <div className="flex rounded-2xl overflow-hidden border border-red-900/50">

            {/* ── LEFT PANEL: Cinematic Red ── */}
            <div className="relative flex-1 flex flex-col justify-between overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #5a0e14 0%, #3d0610 30%, #2a050a 60%, #1a0307 100%)',
                minHeight: '175px',
                padding: '16px 24px 14px 24px',
              }}
            >
              {/* Bokeh red glow circles */}
              <div className="absolute top-4 right-12 w-16 h-16 rounded-full opacity-20"
                style={{ background: 'radial-gradient(circle, #ff6b6b, transparent)', filter: 'blur(10px)' }} />
              <div className="absolute bottom-8 right-4 w-20 h-20 rounded-full opacity-15"
                style={{ background: 'radial-gradient(circle, #ff4444, transparent)', filter: 'blur(14px)' }} />
              <div className="absolute top-1/2 left-8 w-12 h-12 rounded-full opacity-10"
                style={{ background: 'radial-gradient(circle, #ffaa88, transparent)', filter: 'blur(8px)' }} />

              {/* Film strip — top-right */}
              <div className="absolute top-0 right-10 flex flex-col gap-[3px] opacity-30 pointer-events-none">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-[2px]">
                    <div className="w-2 h-3 bg-cream-50/40 rounded-sm" />
                    <div className="w-8 h-5 rounded-sm" style={{ background: 'rgba(180,120,120,0.3)', border: '1px solid rgba(255,255,255,0.1)' }} />
                    <div className="w-2 h-3 bg-cream-50/40 rounded-sm" />
                  </div>
                ))}
              </div>

              {/* Film Reel — left side */}
              <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-20 h-20 opacity-25 pointer-events-none">
                <div className="w-full h-full rounded-full border-4 border-neutral-400/50 flex items-center justify-center"
                  style={{ background: 'radial-gradient(circle, rgba(50,50,50,0.8), rgba(20,20,20,0.9))' }}>
                  <div className="w-5 h-5 rounded-full border-2 border-neutral-400/50"
                    style={{ background: 'rgba(30,30,30,0.9)' }} />
                  {[0, 60, 120, 180, 240, 300].map(deg => (
                    <div key={deg} className="absolute w-4 h-1.5 rounded-full"
                      style={{
                        background: 'rgba(120,120,120,0.6)',
                        transform: `rotate(${deg}deg) translateX(20px)`,
                        top: '50%', left: '50%', marginTop: '-3px', marginLeft: '-8px',
                        transformOrigin: '8px 50%',
                      }} />
                  ))}
                </div>
              </div>

              {/* Hearts scattered */}
              <div className="absolute top-3 left-16 text-red-400/50"><Heart size={8} fill="currentColor" /></div>
              <div className="absolute top-8 right-6 text-red-500/60"><Heart size={10} fill="currentColor" /></div>
              <div className="absolute bottom-6 right-16 text-red-400/40"><Heart size={7} fill="currentColor" /></div>

              {/* ── Content ── */}
              <div className="relative z-10">
                {/* "Just You & Me ♡" handwritten */}
                <p className="font-handwritten text-xl md:text-2xl text-center"
                  style={{ color: '#f0d8c0', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                  Just You &amp; Me ♡
                </p>
              </div>

              {/* ── Center: PRIVATE SCREENING ── */}
              <div className="relative z-10 flex-1 flex flex-col items-start justify-center my-2">
                <h2 className="font-serif font-black text-3xl md:text-4xl leading-tight"
                  style={{ color: '#f5e8d5', textShadow: '2px 2px 15px rgba(0,0,0,0.6), 0 0 30px rgba(200,100,100,0.2)', letterSpacing: '0.04em' }}>
                  Private Screening
                </h2>
                <p className="mt-2 text-xs tracking-[0.2em] flex items-center gap-2"
                  style={{ color: '#f0d0b8' }}>
                  <Heart size={8} fill="currentColor" className="text-red-400" />
                  A LOVE STORY, JUST FOR US
                  <Heart size={8} fill="currentColor" className="text-red-400" />
                </p>
              </div>

              {/* ── Bottom: Couple silhouette + metadata ── */}
              <div className="relative z-10">
                {/* Couple silhouette SVG */}
                <div className="flex justify-end mb-2 opacity-70">
                  <svg viewBox="0 0 120 55" className="w-28 h-14" fill="none">
                    {/* Simple couple seated silhouette */}
                    <ellipse cx="55" cy="50" rx="55" ry="8" fill="rgba(0,0,0,0.4)" />
                    {/* Person 1 (left) */}
                    <ellipse cx="44" cy="20" rx="8" ry="9" fill="#1a0307" />
                    <path d="M34 50 Q36 30 44 28 Q52 30 54 50 Z" fill="#1a0307" />
                    {/* Person 2 (right, leaning) */}
                    <ellipse cx="68" cy="18" rx="9" ry="10" fill="#1a0307" />
                    <path d="M56 50 Q58 28 68 26 Q78 28 80 50 Z" fill="#1a0307" />
                    {/* Candle glow */}
                    <ellipse cx="25" cy="46" rx="5" ry="3" fill="rgba(255,200,80,0.3)" />
                    <rect x="23" y="38" width="4" height="10" rx="2" fill="rgba(255,220,120,0.5)" />
                    <ellipse cx="25" cy="37" rx="3" ry="4" fill="rgba(255,200,60,0.5)" />
                    {/* City bokeh lights */}
                    {[90, 100, 105, 85, 95, 108, 82, 112].map((x, i) => (
                      <ellipse key={i} cx={x} cy={40 + (i % 3) * 3} rx={1.5} ry={1.5}
                        fill={`rgba(255,${180 + i * 8},${80 + i * 10},0.6)`} />
                    ))}
                  </svg>
                </div>

                {/* Bottom metadata row */}
                <div className="flex items-center gap-4 text-[10px] font-mono"
                  style={{ color: '#e0c0a8', opacity: 0.8 }}>
                  <span className="flex items-center gap-1">
                    <span className="text-[9px]">📅</span> DATE<br />
                    <span style={{ color: '#f5e0c8' }}>18/08/2026</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-[9px]">🎭</span> ROW<br />
                    <span style={{ color: '#f5e0c8' }}>7</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-[9px]">🎬</span> SEAT<br />
                    <span style={{ color: '#f5e0c8' }}>18</span>
                  </span>
                </div>
              </div>
            </div>

            {/* ── DASHED PERFORATION LINE ── */}
            <div className="relative flex flex-col items-center justify-between py-2"
              style={{ width: '18px', background: 'linear-gradient(135deg, #5a0e14, #2a050a)' }}>
              {/* Top notch */}
              <div className="w-5 h-5 rounded-full -ml-2.5 -mr-2.5"
                style={{ background: '#0a0105', border: '1px solid rgba(197,168,128,0.2)', flexShrink: 0 }} />
              {/* Dashed center line */}
              <div className="flex-1 border-l-2 border-dashed mx-auto"
                style={{ borderColor: 'rgba(197,168,128,0.25)' }} />
              {/* Bottom notch */}
              <div className="w-5 h-5 rounded-full -ml-2.5 -mr-2.5"
                style={{ background: '#0a0105', border: '1px solid rgba(197,168,128,0.2)', flexShrink: 0 }} />
            </div>

            {/* ── RIGHT PANEL: Cream Stub with Barcode ── */}
            <div className="flex flex-col items-center justify-between py-4 px-3"
              style={{
                width: '105px',
                background: 'linear-gradient(180deg, #f5e8d5 0%, #ede0c8 100%)',
              }}>
              {/* Vertical text: ADMIT ONE */}
              <div className="flex flex-col items-center gap-1">
                <p className="font-mono text-[10px] tracking-widest text-center"
                  style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: '#5a2a1a', letterSpacing: '0.15em' }}>
                  Admit One · Private Screening
                </p>
              </div>

              {/* Barcode */}
              <div className="flex flex-col items-center gap-1 my-2">
                {/* Barcode bars */}
                <div className="flex gap-[2px] items-end">
                  {[3,5,2,6,4,3,7,2,5,4,6,3,5,2,4,6,3,5].map((h, i) => (
                    <div key={i} className="rounded-sm"
                      style={{ width: i % 3 === 0 ? '3px' : '2px', height: `${h * 5 + 10}px`, background: '#2a0608' }} />
                  ))}
                </div>
                {/* Barcode number */}
                <p className="font-mono text-[9px] font-bold tracking-wider" style={{ color: '#2a0608' }}>
                  0123456789
                </p>
              </div>

              {/* "TAP TO ENTER" hint — horizontal pill button for clear affordance */}
              <div className="flex flex-col items-center gap-2">
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.15, 0.9] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span
                    className="font-serif"
                    style={{
                      fontSize: '22px',
                      color: '#8c2a2a',
                      lineHeight: 1,
                      display: 'block',
                      textShadow: '0 0 8px rgba(140,42,42,0.5)',
                    }}
                  >
                    ∞
                  </span>
                </motion.div>
                <motion.span
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded border border-burgundy-800/60 bg-burgundy-900/30 text-center whitespace-nowrap"
                  style={{ color: '#5a2a1a' }}
                >
                  Tap to Enter
                </motion.span>
              </div>
            </div>
          </div>

          {/* Ticket glow pulse */}
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            animate={{ boxShadow: ['0 0 0px rgba(140,40,40,0)', '0 0 30px rgba(140,40,40,0.3)', '0 0 0px rgba(140,40,40,0)'] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </motion.div>

        {/* Cinematic Credits */}
        <motion.div
          variants={itemVariants}
          className="mt-10 opacity-30 text-[11px] font-mono tracking-[0.2em] flex flex-col gap-1 text-center"
          style={{ color: '#c5a880' }}
        >
          <span>Written &amp; Directed by You</span>
          <span>Starring Harshit</span>
          <span>A Story of Us Production</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
