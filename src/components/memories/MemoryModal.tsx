import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import type { PhotoData } from '../../data/photos';

interface MemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  photo: PhotoData | null;
}

export function MemoryModal({ isOpen, onClose, photo }: MemoryModalProps) {
  return (
    <AnimatePresence>
      {isOpen && photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative max-w-4xl w-full max-h-[90vh] bg-cream-50 p-3 md:p-6 rounded-xl shadow-2xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-black/10 hover:bg-black/20 rounded-full transition-colors z-10 text-burgundy-900"
            >
              <X size={20} />
            </button>
            
            <div className="relative w-full flex-1 overflow-hidden rounded-lg flex items-center justify-center bg-black/5">
              <img
                src={photo.src}
                alt={photo.caption}
                className="max-w-full max-h-[70vh] object-contain shadow-lg"
              />
            </div>

            <div className="mt-4 text-center w-full">
               <p className="font-handwritten text-2xl md:text-3xl text-burgundy-900 leading-relaxed max-w-xl mx-auto">
                 {photo.caption}
               </p>
               {photo.date && (
                 <p className="font-mono text-xs tracking-widest text-burgundy-900/50 mt-2 uppercase">
                   {photo.date}
                 </p>
               )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
