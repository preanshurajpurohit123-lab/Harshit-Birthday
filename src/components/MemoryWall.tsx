import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, Film } from 'lucide-react';
import { mediaConfig } from '../data/photos';
import type { MediaItem } from '../data/photos';
import { birthdayContent } from '../data/birthdayContent';

interface PolaroidProps {
  item: MediaItem;
  index: number;
  onClick: () => void;
  isBlurred: boolean;
}

export default function MemoryWall() {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  // We filter out childhood and special items for this section, showing recent, our memories, and my memories.
  // Childhood will have its own special album page, and couple memories are highlighted in the scrapbook!
  const wallItems = mediaConfig.filter(
    (item) => item.category === 'boyfriendRecent' || item.category === 'myMemories' || item.category === 'ourMemories'
  );

  // Organic coordinates for Desktop layout (scattered)
  // Left/Top coordinates are percentages within the grid
  const desktopPositions = [
    { top: '10%', left: '12%', rotate: -6, scale: 0.95, delay: 0.2 },
    { top: '8%', left: '42%', rotate: 5, scale: 1.02, delay: 0.4 },
    { top: '15%', left: '72%', rotate: -8, scale: 0.98, delay: 0.6 },
    { top: '48%', left: '8%', rotate: 8, scale: 1.01, delay: 0.8 },
    { top: '44%', left: '38%', rotate: -4, scale: 0.97, delay: 0.3 },
    { top: '46%', left: '68%', rotate: 6, scale: 1.03, delay: 0.7 },
    { top: '78%', left: '20%', rotate: -7, scale: 0.99, delay: 0.5 },
    { top: '80%', left: '55%', rotate: 9, scale: 0.96, delay: 0.9 },
  ];

  // Handwritten notes to scatter
  const floatingNotes = [
    { text: "Do you remember this day?", top: '28%', left: '30%', rotate: -12, delay: 1.0 },
    { text: "This photo is ridiculously cute.", top: '38%', left: '58%', rotate: 14, delay: 1.2 },
    { text: "One of my favorite versions of you.", top: '70%', left: '10%', rotate: -8, delay: 1.4 },
    { text: "Somewhere along the way, you became home.", top: '72%', left: '78%', rotate: 6, delay: 1.6 }
  ];

  return (
    <section className="relative min-h-screen w-full bg-cream-200 py-24 px-6 paper-texture overflow-hidden">
      {/* Title */}
      <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-burgundy-950 font-bold mb-3"
        >
          {birthdayContent.polaroids.title}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-4xl text-burgundy-900"
        >
          {birthdayContent.polaroids.subtitle}
        </motion.h2>
      </div>

      {/* Desktop Scattered Polaroid Wall */}
      <div className="hidden lg:block relative w-full min-h-[950px] max-w-6xl mx-auto">
        {/* Render Polaroids */}
        {wallItems.slice(0, 8).map((item, idx) => {
          const pos = desktopPositions[idx % desktopPositions.length];
          const isBlurred = selectedMedia !== null && selectedMedia.id !== item.id;

          return (
            <motion.div
              key={item.id}
              className="absolute"
              style={{
                top: pos.top,
                left: pos.left,
                width: '240px',
                zIndex: selectedMedia?.id === item.id ? 40 : 10 + idx,
              }}
              initial={{ opacity: 0, scale: 0.4, y: 40, rotate: 0 }}
              whileInView={{
                opacity: 1,
                scale: pos.scale,
                y: 0,
                rotate: pos.rotate,
              }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{
                delay: pos.delay,
                duration: 0.85,
                type: 'spring',
                damping: 18,
              }}
            >
              <PolaroidCard
                item={item}
                index={idx}
                onClick={() => setSelectedMedia(item)}
                isBlurred={isBlurred}
              />
            </motion.div>
          );
        })}

        {/* Render Scattered Handwritten Notes */}
        {floatingNotes.map((note, idx) => (
          <motion.div
            key={idx}
            className="absolute z-10 pointer-events-none"
            style={{
              top: note.top,
              left: note.left,
              transform: `rotate(${note.rotate}deg)`,
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 0.75, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: note.delay, duration: 0.8 }}
          >
            <p className="font-handwritten text-xl md:text-2xl text-burgundy-950/70 border border-dashed border-burgundy-950/20 px-4 py-2 bg-cream-50/50 rounded-lg shadow-sm">
              {note.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Mobile/Tablet Responsive Column Layout (safe grid) */}
      <div className="lg:hidden max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
        {wallItems.map((item, idx) => {
          // Add slight alternate rotation to cards
          const rotateDeg = idx % 2 === 0 ? -3 : 3;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0, rotate: rotateDeg }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (idx % 2) * 0.15 }}
              style={{ rotate: rotateDeg }}
            >
              <PolaroidCard
                item={item}
                index={idx}
                onClick={() => setSelectedMedia(item)}
                isBlurred={false}
              />
            </motion.div>
          );
        })}

        {/* Floating handwritten notes scattered between cards on mobile */}
        <div className="col-span-full py-4 text-center">
          <p className="font-handwritten text-2xl text-burgundy-900/60 max-w-xs mx-auto animate-pulse-subtle">
            ~ click on any photo to look closer ~
          </p>
        </div>
      </div>

      {/* Lightbox Focus Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedia(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy-950/90 p-4 md:p-8 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="polaroid-frame max-w-lg w-full bg-cream-50 p-5 pb-8 shadow-2xl cursor-default flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute right-4 top-4 bg-burgundy-900/10 hover:bg-burgundy-900 text-burgundy-950 hover:text-white p-2 rounded-full transition-colors z-50"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {/* Photo Area */}
              <div className="relative aspect-square w-full bg-cream-200 rounded overflow-hidden shadow-inner group">
                {selectedMedia.type === 'video' ? (
                  <video
                    src={selectedMedia.url}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={selectedMedia.url}
                    alt={selectedMedia.title}
                    className="w-full h-full object-cover"
                  />
                )}
                {selectedMedia.type === 'video' && (
                  <div className="absolute bottom-3 left-3 bg-burgundy-950/70 text-gold-300 p-1.5 rounded-full pointer-events-none">
                    <Film size={14} className="animate-spin" style={{ animationDuration: '4s' }} />
                  </div>
                )}
              </div>

              {/* Caption Area (Handwritten details) */}
              <div className="mt-6 text-burgundy-950 flex flex-col font-sans px-2">
                <h3 className="font-serif text-2xl font-bold tracking-wide text-burgundy-900 flex justify-between items-center mb-2">
                  {selectedMedia.title}
                </h3>
                
                <p className="font-handwritten text-2xl leading-relaxed text-burgundy-950 opacity-90 my-2">
                  "{selectedMedia.caption}"
                </p>

                <div className="flex gap-4 mt-4 pt-4 border-t border-burgundy-900/10 text-xs text-burgundy-800/60 uppercase font-mono tracking-wider">
                  {selectedMedia.date && (
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} />
                      {selectedMedia.date}
                    </span>
                  )}
                  {selectedMedia.category === 'ourMemories' && (
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} />
                      Us Together
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Inner Component for single Polaroid layout
function PolaroidCard({ item, index, onClick, isBlurred }: PolaroidProps) {
  // Little details: alternate scotch tape positions
  const tapeStyles = [
    { top: '-12px', left: '30%', rotate: '-3deg' },
    { top: '-10px', left: '40%', rotate: '2deg' },
    { top: '-14px', left: '35%', rotate: '-5deg' }
  ];
  const tape = tapeStyles[index % tapeStyles.length];

  return (
    <motion.div
      onClick={onClick}
      animate={{ opacity: isBlurred ? 0.35 : 1, filter: isBlurred ? 'blur(2px)' : 'blur(0px)' }}
      transition={{ duration: 0.3 }}
      className="interactive-photo polaroid-frame w-full h-full select-none cursor-pointer relative hover:shadow-2xl transition-shadow duration-300"
    >
      {/* Scotch Tape Decoration */}
      <div
        className="absolute w-16 h-6 bg-cream-50/70 border border-white/40 shadow-sm pointer-events-none opacity-80"
        style={{
          top: tape.top,
          left: tape.left,
          transform: `rotate(${tape.rotate})`,
          backdropFilter: 'blur(1px)'
        }}
      />

      {/* Picture Frame */}
      <div className="relative aspect-square bg-cream-200 shadow-inner overflow-hidden rounded-[1px]">
        {item.type === 'video' ? (
          <div className="w-full h-full relative">
            <video
              src={item.url}
              muted
              playsInline
              loop
              onMouseOver={(e) => e.currentTarget.play()}
              onMouseOut={(e) => e.currentTarget.pause()}
              className="w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-black/5 hover:bg-transparent transition-colors" />
            <div className="absolute bottom-2 left-2 bg-burgundy-950/60 text-gold-300 p-1.5 rounded-full">
              <Film size={12} />
            </div>
          </div>
        ) : (
          <img
            src={item.url}
            alt={item.title}
            className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-500"
          />
        )}
      </div>

      {/* Date or brief note at the bottom margin of polaroid */}
      <div className="mt-4 text-center font-handwritten text-xl leading-none text-burgundy-950/80">
        {item.title}
      </div>
    </motion.div>
  );
}
