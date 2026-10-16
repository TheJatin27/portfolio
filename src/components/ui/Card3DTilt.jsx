import React, { useRef, useState } from 'react';

export default function Card3DTilt({ children, className = "", intensity = 12 }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = x - box.width / 2;
    const centerY = y - box.height / 2;

    const rotateX = -(centerY / (box.height / 2)) * intensity;
    const rotateY = (centerX / (box.width / 2)) * intensity;

    setTiltStyle({
      transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
      transition: 'transform 0.08s ease-out',
    });
    setSpotlight({
      x: (x / box.width) * 100,
      y: (y / box.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)',
      transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
    });
    setSpotlight((s) => ({ ...s, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className={`relative rounded-2xl p-6 bg-[#12121A]/60 backdrop-blur-xl border border-white/5 transition-all duration-300 overflow-hidden ${className}`}
    >
      {/* Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0,240,255,0.15), transparent 40%)`,
        }}
      />
      {/* Animated border */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden">
        <div
          className="absolute inset-[-1px] rounded-2xl opacity-40"
          style={{
            background:
              'linear-gradient(135deg, #00F0FF, #7B61FF, #FF00E5, #00F0FF)',
            backgroundSize: '300% 300%',
            animation: 'gradient-x 6s linear infinite',
            mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMask:
              'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: '1px',
          }}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}