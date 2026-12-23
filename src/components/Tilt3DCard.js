import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Interactive 3D perspective card with cursor-tracked tilt and radial spotlight sheen.
 * Disables cursor tilt on touch/coarse-pointer viewports so mobile scrolling stays smooth.
 */
export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 9,
  glowColor = 'rgba(99, 102, 241, 0.18)',
  onClick,
}) {
  const ref = useRef(null);
  const [canHoverTilt, setCanHoverTilt] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHoverTilt(mq.matches);
    const onChange = (e) => setCanHoverTilt(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const spotX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const spotY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${spotX} ${spotY}, ${glowColor}, transparent 70%)`;

  const handleMouseMove = (e) => {
    if (!canHoverTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(0, Math.min(1, x)));
    mouseY.set(Math.max(0, Math.min(1, y)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="perspective-1200 h-full">
      <motion.div
        ref={ref}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          canHoverTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        whileHover={canHoverTilt ? { z: 10 } : undefined}
        className={`relative h-full rounded-2xl glass-panel glass-panel-hover overflow-hidden ${className}`}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />
        <div
          className="relative z-10 h-full"
          style={canHoverTilt ? { transform: 'translateZ(18px)' } : undefined}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
