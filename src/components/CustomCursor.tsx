import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isMobile, setIsMobile] = useState(true);
  const [hovered, setHovered] = useState(false);

  // Keep a ref so the event-listener callbacks always read the latest value
  // without needing to be re-registered every time isMobile changes.
  const isMobileRef = useRef(isMobile);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const checkDevice = () => {
      const mobile =
        window.matchMedia('(max-width: 768px)').matches ||
        'ontouchstart' in window;
      isMobileRef.current = mobile;
      setIsMobile(mobile);
    };
    checkDevice();
    window.addEventListener('resize', checkDevice);

    const moveCursor = (e: MouseEvent) => {
      if (isMobileRef.current) return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      if (isMobileRef.current) return;
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName === 'BUTTON' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.classList.contains('interactive-photo') ||
        target.closest('.interactive-photo') !== null ||
        target.classList.contains('interactive-ticket') ||
        target.closest('.interactive-ticket') !== null;

      setHovered(isInteractive);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
    // cursorX / cursorY are stable MotionValues — no re-registration needed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isMobile) return null;

  return (
    <>
      <motion.div
        className="custom-cursor"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={{
          scale: hovered ? 1.5 : 1,
          backgroundColor: hovered ? 'rgba(197, 168, 128, 0.15)' : 'rgba(197, 168, 128, 0)',
          borderColor: hovered ? '#dca5a5' : '#c5a880',
        }}
      />
      <motion.div
        className="custom-cursor-dot"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: hovered ? 2 : 1,
          backgroundColor: hovered ? '#dca5a5' : '#c5a880',
        }}
      />
    </>
  );
}
