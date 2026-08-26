import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { photos, type PhotoData } from '../../data/photos';
import { MemoryModal } from './MemoryModal';

type Tab = 'HIM' | 'US' | 'ME';

interface OurStoryShowcaseProps {
  onContinue: () => void;
}

export function OurStoryShowcase({ onContinue }: OurStoryShowcaseProps) {
  const [activeTab, setActiveTab] = useState<Tab>('US');
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoData | null>(null);

  const getPhotosForTab = (tab: Tab) => {
    switch (tab) {
      case 'HIM': return photos.him;
      case 'ME': return photos.me;
      case 'US': return photos.us;
    }
  };

  const currentPhotos = getPhotosForTab(activeTab);

  // We take the first 3 photos for the showcase
  const displayPhotos = currentPhotos.slice(0, 3);
  
  const tabContent = {
    HIM: { title: "His Story", text: "The boy who became my favorite part of every day." },
    US: { title: "Our Story", text: "Two paths that found each other." },
    ME: { title: "My Story", text: "The person I was before I met you, and who I am now." },
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-cream-50 py-20">
      
      {/* Header & Tabs */}
      <div className="relative z-20 text-center mb-16 w-full max-w-4xl px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-burgundy-950 mb-10">
          Our Story
        </h2>
        
        <div className="flex justify-center items-center gap-4 md:gap-8 border-b border-burgundy-900/10 pb-4 w-full">
           {['HIM', 'US', 'ME'].map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab as Tab)}
               className={`font-mono tracking-[0.2em] uppercase text-sm px-4 py-2 transition-all relative ${
                 activeTab === tab ? 'text-burgundy-900 font-bold' : 'text-burgundy-900/40 hover:text-burgundy-900/70'
               }`}
             >
               {tab}
               {activeTab === tab && (
                 <motion.div
                   layoutId="activeTab"
                   className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-burgundy-900"
                 />
               )}
             </button>
           ))}
        </div>
      </div>

      {/* Main Showcase Area */}
      <div className="relative w-full max-w-6xl px-6 flex flex-col lg:flex-row items-center justify-center gap-12 min-h-[500px]">
        
        {/* Text Area */}
        <div className="w-full lg:w-1/3 text-center lg:text-left z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <h3 className="text-3xl font-serif text-burgundy-900 mb-4">{tabContent[activeTab].title}</h3>
              <p className="text-burgundy-800/70 font-sans text-lg leading-relaxed">
                {tabContent[activeTab].text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Layered Photo Display */}
        <div className="w-full lg:w-2/3 h-[400px] md:h-[500px] relative">
          <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 1.05 }}
               transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
               className="w-full h-full relative"
             >
                {/* Main large photo */}
                {displayPhotos[0] && (
                  <motion.div 
                    className="absolute left-0 top-0 w-[60%] h-full z-30 shadow-2xl rounded-sm overflow-hidden bg-white border-[8px] border-white cursor-pointer"
                    whileHover={{ scale: 1.02, zIndex: 50 }}
                    onClick={() => setSelectedPhoto(displayPhotos[0])}
                  >
                    <img src={displayPhotos[0].src} alt="" className="w-full h-full object-cover" />
                  </motion.div>
                )}
                
                {/* Top right smaller photo */}
                {displayPhotos[1] && (
                  <motion.div 
                    className="absolute right-0 top-[5%] w-[45%] h-[45%] z-20 shadow-xl rounded-sm overflow-hidden bg-white border-[6px] border-white cursor-pointer"
                    whileHover={{ scale: 1.05, zIndex: 50, x: -10, y: 10 }}
                    onClick={() => setSelectedPhoto(displayPhotos[1])}
                  >
                    <img src={displayPhotos[1].src} alt="" className="w-full h-full object-cover" />
                  </motion.div>
                )}

                {/* Bottom right smaller photo */}
                {displayPhotos[2] && (
                  <motion.div 
                    className="absolute right-[5%] bottom-[5%] w-[40%] h-[40%] z-25 shadow-xl rounded-sm overflow-hidden bg-white border-[6px] border-white cursor-pointer"
                    whileHover={{ scale: 1.05, zIndex: 50, x: -10, y: -10 }}
                    onClick={() => setSelectedPhoto(displayPhotos[2])}
                  >
                    <img src={displayPhotos[2].src} alt="" className="w-full h-full object-cover" />
                  </motion.div>
                )}
             </motion.div>
          </AnimatePresence>
        </div>
      </div>

       {/* Continue Button */}
       <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-20 mt-16"
      >
        <button
          onClick={onContinue}
          className="px-8 py-3 bg-burgundy-900 text-cream-50 hover:bg-burgundy-950 font-serif tracking-widest text-xs uppercase rounded-full shadow-lg transition-all duration-300 active:scale-95 flex items-center gap-2"
        >
          Watch the moments <span>→</span>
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
