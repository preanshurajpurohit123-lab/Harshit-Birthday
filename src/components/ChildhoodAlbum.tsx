import { motion } from 'framer-motion';
import { mediaConfig } from '../data/photos';
import { birthdayContent } from '../data/birthdayContent';

export default function ChildhoodAlbum() {
  // Fetch childhood & growing up images
  const childhoodPhotos = mediaConfig.filter(
    (item) => item.category === 'boyfriendChildhood' || item.category === 'boyfriendGrowingUp'
  );

  return (
    <section className="relative w-full bg-gradient-to-b from-burgundy-950 via-black to-cream-100 py-32 px-6 overflow-hidden">
      <div className="film-grain" />

      {/* Narrative Intimate Story Section (Scroll-driven sentences) */}
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-40 text-center pb-24">
        {birthdayContent.story.sections.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="flex flex-col items-center max-w-2xl px-4"
          >
            {/* Visual spacer light beam */}
            <div className="w-[1px] h-12 bg-gradient-to-b from-gold-500/0 to-gold-500/30 mb-8" />
            
            <p className="font-serif text-xl md:text-2xl leading-relaxed text-cream-100 tracking-wide text-shadow-cinematic">
              {section.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Transitioning to Childhood Album Page (Warm Nostalgic Theme) */}
      <div className="max-w-5xl mx-auto mt-12 bg-cream-200 p-8 md:p-12 rounded-lg shadow-2xl relative border border-gold-600/10 paper-texture overflow-hidden">
        
        {/* Soft Shadow Spine Overlay to make it feel like an open album */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[40px] -translate-x-1/2 bg-gradient-to-r from-transparent via-black/5 to-transparent pointer-events-none hidden md:block" />
        <div className="absolute inset-0 border-[6px] border-double border-gold-600/10 pointer-events-none" />

        <div className="relative z-10 text-center mb-16">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-handwritten text-4xl text-burgundy-900 mb-2"
          >
            Before I knew you...
          </motion.h3>
          <p className="font-mono text-xs uppercase tracking-widest text-burgundy-800 opacity-60">
            A glance back into your early chapters
          </p>
        </div>

        {/* Vintage Photos grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 items-start justify-center">
          {childhoodPhotos.slice(0, 3).map((item, idx) => {
            // Random styling offsets to feel manually pasted
            const rotations = [-4, 3, -2];
            const rotation = rotations[idx % rotations.length];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                style={{ rotate: rotation }}
                className="flex flex-col items-center bg-cream-50/95 p-4 pb-6 shadow-xl border border-cream-300/40 rounded-[2px] transition-transform duration-300 hover:rotate-0 hover:scale-102 group"
              >
                {/* Photo frame with a slight vintage/sepia feel */}
                <div className="aspect-[4/3] w-full bg-cream-100 rounded-[1px] overflow-hidden shadow-inner border border-black/5 relative">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover filter sepia-[0.12] contrast-[0.95] group-hover:filter-none transition-all duration-300"
                  />
                  {/* Faded edges vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
                </div>
                
                <div className="mt-4 text-center">
                  <h4 className="font-serif text-sm font-bold text-burgundy-900">
                    {item.title}
                  </h4>
                  <p className="font-handwritten text-xl text-burgundy-950/80 mt-1 leading-tight">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
