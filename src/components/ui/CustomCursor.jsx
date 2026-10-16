import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      if (!visible) setVisible(true);
      const target = e.target;
      setHovering(!!target.closest('a, button, [data-hover]'));
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-[#00F0FF] pointer-events-none z-[9999] mix-blend-screen hidden md:block"
        style={{ x: cursorXSpring, y: cursorYSpring }}
        animate={{
          scale: hovering ? 2.2 : 1,
          borderColor: hovering ? '#FF00E5' : '#00F0FF',
          boxShadow: hovering
            ? '0 0 20px #FF00E5, 0 0 40px #FF00E588'
            : '0 0 12px #00F0FF, 0 0 24px #00F0FF44',
        }}
        transition={{ duration: 0.25 }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#00FF94] pointer-events-none z-[9999] hidden md:block"
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: hovering ? 0 : 1 }}
      />
    </>
  );
}