import { useState } from 'react';
import { motion } from 'framer-motion';
import { photos, type PhotoData } from '../../data/photos';
import { MemoryModal } from './MemoryModal';

interface PhotoFanBoardProps {
  onContinue: () => void;
}

export function PhotoFanBoard({ onContinue }: PhotoFanBoardProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoData | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(Math.floor(photos.fanBoard.length / 2));

  // The fan logic:
  // We have N cards. One is active.
  // The others fan out around it.
  
  const getCardProps = (index: number) => {
    const isHovered = hoveredIndex === index;
    const isActive = activeIndex === index;
    
    // Relative position from the active card
    const relativeIndex = index - activeIndex;
    
    // Fan spread logic
    let rotate = relativeIndex * 8; // degrees per card
    let xOffset = relativeIndex * 40; // px spread
    let yOffset = Math.abs(relativeIndex) * 15; // dip down on edges
    let zIndex = 10 - Math.abs(relativeIndex);

    // If hovered (but not active), peek it out a bit
    if (isHovered && !isActive) {
      yOffset -= 20;
      zIndex += 20; // bring above neighbors temporarily
    }

    // Active card gets center stage
    if (isActive) {
      rotate = 0;
      xOffset = 0;
      yOffset = -20;
      zIndex = 50;
    }

    return { rotate, xOffset, yOffset, zIndex, isActive };
  };


  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#e8e2d8] py-20">
      {/* Paper/cork texture background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }} />
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0),rgba(0,0,0,0.1))] pointer-events-none" />

      {/* Header */}
      <div className="relative z-20 text-center mb-24 px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-burgundy-800 mb-2 font-mono"
        >
          Little Pieces of Us
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-serif text-burgundy-950"
        >
          Favorites
        </motion.h2>
      </div>

      {/* Fan Board Container */}
      <div className="relative w-full h-[50vh] flex items-center justify-center">
        <div className="relative w-64 h-80">
          {photos.fanBoard.map((photo, index) => {
            const { rotate, xOffset, yOffset, zIndex, isActive } = getCardProps(index);

            return (
              <motion.div
                key={index}
                className="absolute inset-0 cursor-pointer"
                style={{ zIndex }}
                initial={false}
                animate={{
                  rotate: rotate,
                  x: xOffset,
                  y: yOffset,
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                onClick={() => {
                  if (isActive) {
                    setSelectedPhoto(photo);
                  } else {
                    setActiveIndex(index);
                  }
                }}
              >
                {/* Polaroid Card styling */}
                <div className="w-full h-full bg-[#fdfbf7] p-3 pb-12 shadow-xl border border-black/5 rounded-sm relative group overflow-hidden">
                   {/* Tape strip top center */}
                   <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 backdrop-blur-sm border border-white/20 rotate-[-2deg] shadow-sm z-10" />
                   
                   {/* Image container */}
                   <div className="w-full h-full bg-black/10 overflow-hidden rounded-[1px]">
                     <img
                       src={photo.src}
                       alt=""
                       className="w-full h-full object-cover grayscale-[20%] sepia-[10%] group-hover:grayscale-0 group-hover:sepia-0 transition-all duration-500"
                       draggable={false}
                     />
                   </div>

                   {/* Handwritten caption space */}
                   <div className="absolute bottom-2 left-0 w-full px-3 text-center">
                     <p className="font-handwritten text-xl text-black/80 truncate">
                        {photo.caption}
                     </p>
                   </div>
                   
                   {/* Click hint overlay for active card */}
                   {isActive && (
                     <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors flex items-center justify-center">
                        <span className="opacity-0 hover:opacity-100 text-white font-mono text-[10px] tracking-widest bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                          VIEW
                        </span>
                     </div>
                   )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

       {/* Continue Button */}
       <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-20 mt-20"
      >
        <button
          onClick={onContinue}
          className="px-8 py-3 bg-burgundy-900 text-cream-50 hover:bg-burgundy-950 font-serif tracking-widest text-xs uppercase rounded-full shadow-lg transition-all duration-300 active:scale-95 flex items-center gap-2"
        >
          Read the story <span>→</span>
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
