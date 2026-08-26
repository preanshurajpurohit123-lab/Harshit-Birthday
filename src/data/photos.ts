export interface PhotoData {
  src: string;
  caption: string;
  date?: string;
}

export interface MediaItem {
  id: string;
  url: string;
  src: string;
  type: 'image' | 'video';
  category: string;
  section: string;
  title: string;
  caption: string;
  date?: string;
}

export const photos = {
  him: [
    { src: '/images/childhood_teddy.jpg', caption: 'Little Harshit with teddy 🧸', date: 'Childhood' },
    { src: '/images/beach_boy.jpg', caption: 'Sunset vibes at the beach 🌅', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.56.18 PM.jpeg', caption: 'Classic.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.56.20 PM.jpeg', caption: 'Looking good.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.56.20 PM (1).jpeg', caption: 'A mood.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.58.24 PM.jpeg', caption: 'Always posing.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.59.52 PM.jpeg', caption: 'Vibes.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.25.17 PM.jpeg', caption: 'Favorite smile.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.37.18 PM (1).jpeg', caption: 'That day.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 10.35.11 PM.jpeg', caption: 'Late nights.', date: '20.08.2026' },
  ],
  me: [
    { src: '/images/fort_girl.jpg', caption: 'Blue skies & fort view 🏰', date: '20.08.2026' },
    { src: '/images/custom_girl_1.jpg', caption: 'Sweet memories.', date: '20.08.2026' },
    { src: '/images/custom_girl_2.jpg', caption: 'Little smiles.', date: '20.08.2026' },
    { src: '/images/custom_girl_3.jpg', caption: 'Selfie time.', date: '20.08.2026' },
  ],
  us: [
    { src: '/images/custom_hug.jpg', caption: 'Hold tight ❤️', date: '20.08.2026' },
    { src: '/images/couple_hug_casual.jpg', caption: 'Always together ❤️', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.58.00 PM.jpeg', caption: 'Us ❤️', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.58.00 PM (1).jpeg', caption: 'Best day.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.58.01 PM.jpeg', caption: 'Always laughing.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.36.50 PM.jpeg', caption: 'Together.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.37.16 PM.jpeg', caption: 'My favorite person.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.37.16 PM (1).jpeg', caption: 'Memories.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.37.17 PM.jpeg', caption: 'Smiles.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.37.18 PM.jpeg', caption: 'Love this one.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-22 at 9.31.51 PM.jpeg', caption: 'Perfect moments.', date: '22.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-22 at 9.32.00 PM.jpeg', caption: 'You and me.', date: '22.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-22 at 9.35.49 PM.jpeg', caption: 'Always.', date: '22.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-22 at 9.35.50 PM.jpeg', caption: 'Forever.', date: '22.08.2026' },
  ],
  gallery: [
    { src: '/images/beach_boy.jpg', caption: 'Golden hour 🌅', date: '20.08.2026' },
    { src: '/images/couple_flower.jpg', caption: 'Cutest selfie 🌸', date: '20.08.2026' },
    { src: '/images/fort_girl.jpg', caption: 'Sun kissed ✨', date: '20.08.2026' },
    { src: '/images/couple_hug_casual.jpg', caption: 'Hold tight ❤️', date: '20.08.2026' },
    { src: '/images/childhood_teddy.jpg', caption: 'Baby Harshit 🧸', date: 'Childhood' },
    { src: '/images/custom_hug.jpg', caption: 'Warm hugs ❤️', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.58.00 PM (1).jpeg', caption: 'Best day.', date: '20.08.2026' },
    { src: '/images/custom_girl_1.jpg', caption: 'Beautiful smiles.', date: '20.08.2026' },
    { src: '/images/custom_girl_3.jpg', caption: 'Pretty.', date: '26.08.2026' },
  ],
  fanBoard: [
    { src: '/images/WhatsApp Image 2026-08-20 at 3.56.20 PM (1).jpeg', caption: 'A mood.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.58.00 PM (1).jpeg', caption: 'Best day.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.25.17 PM.jpeg', caption: 'Favorite smile.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.37.16 PM (1).jpeg', caption: 'Memories.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 3.58.01 PM.jpeg', caption: 'Always laughing.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.37.17 PM.jpeg', caption: 'Smiles.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-20 at 4.37.18 PM.jpeg', caption: 'Love this one.', date: '20.08.2026' },
    { src: '/images/WhatsApp Image 2026-08-22 at 9.32.00 PM.jpeg', caption: 'You and me.', date: '22.08.2026' },
  ]
};

// Legacy support for Scrapbook and FullscreenMemory components
export const mediaConfig: MediaItem[] = [
  ...photos.us.map((p, i) => ({ 
    id: `couple-${i}`, 
    url: p.src,
    src: p.src, 
    type: 'image' as const,
    category: i === 3 ? 'special' : 'ourMemories', 
    section: 'scrapbook',
    title: p.caption,
    caption: p.caption,
    date: p.date 
  })),
  {
    id: 'sweet-moments-page',
    url: '/images/couple_flower.jpg',
    src: '/images/couple_flower.jpg',
    type: 'image' as const,
    category: 'sweetMoments',
    section: 'scrapbook',
    title: 'Just You & Me ❤️',
    caption: 'Look at us… so happy, so comfortable, and so completely ourselves with each other. 🥹❤️',
    date: '20.08.2026',
  },
  ...photos.him.map((p, i) => ({ 
    id: `him-${i}`, 
    url: p.src,
    src: p.src, 
    type: 'image' as const,
    category: i < 6 ? (i % 2 === 0 ? 'boyfriendChildhood' : 'boyfriendGrowingUp') : 'boyfriendRecent', 
    section: 'scrapbook',
    title: p.caption,
    caption: p.caption,
    date: p.date 
  })),
  ...photos.me.map((p, i) => ({ 
    id: `me-${i}`, 
    url: p.src,
    src: p.src, 
    type: 'image' as const,
    category: 'myMemories', 
    section: 'scrapbook',
    title: p.caption,
    caption: p.caption,
    date: p.date 
  }))
];
