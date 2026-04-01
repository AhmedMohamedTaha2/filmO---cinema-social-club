  import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

/**
 * ScrollWrapper Component
 * Implements a "Premium Anti-Gravity" scrolling experience using Framer Motion.
 * 
 * Features:
 * - Fluid smoothing with `useSpring` (stiffness: 100, damping: 30)
 * - Dynamic scaling and 3D perspective (`rotateX`)
 * - Bidirectional fade (appears from bottom, disappears through top)
 */

const MotionSection = motion.section;

export default function ScrollWrapper({ children, className = "" }) {
  const ref = useRef(null);

  // Link scroll progress to the component's intersection with the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"] // Starts when top of element hits bottom of viewport, ends when bottom hits top
  });

  // Antigravity physics: eliminate jitter and provide a heavy/premium fluid feel
  const springConfig = { stiffness: 100, damping: 30, mass: 0.5 };
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  // Dynamic Scaling: Entrance scales down from 1.1 -> 1, then exits scaling down from 1 -> 0.9
  const scale = useTransform(smoothProgress, [0, 0.4, 0.6, 1], [1.1, 1, 1, 0.9]);

  // Bidirectional Fade: Fade in from bottom [0->0.2], fade out to top [0.8->1]
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Perspective: Subtle rotation or float adjustments
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], ["-5deg", "0deg", "5deg"]);

  return (
    <MotionSection
      ref={ref}
      style={{
        scale,
        opacity,
        rotateX,
        transformPerspective: 1200, // Necessary for the rotateX 3D effect
        willChange: "transform, opacity" // Performance optimization mapping to hardware acceleration
      }}
      className={`w-full transform-gpu ${className}`}
    >
      {children}
    </MotionSection>
  );
}
