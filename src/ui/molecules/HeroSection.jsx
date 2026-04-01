import React, { useRef, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
const GridMotion = lazy(() => import('../atoms/GridMotion'));
import RotatingText from '../atoms/RotatingText';

const MOVIE_POSTERS = [
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=500',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=500',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500',
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=500',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=500',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500',
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=500',
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=500',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=500',
];

const HeroSection = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const springConfig = { stiffness: 100, damping: 30, mass: 0.5 };
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  // 1. Cinematic Zoom-Out: Scales the HeroSection from 1 to 0.85 on scroll
  const sectionScale = useTransform(smoothProgress, [0, 1], [1, 0.85]);
  
  // 2. Parallax for inner content
  const textY = useTransform(smoothProgress, [0, 1], ["0%", "40%"]);
  const textOpacity = useTransform(smoothProgress, [0, 0.6], [1, 0]);

  return (
    // The h-[150vh] wrapper controls the scroll duration while the inner section stays sticky
    <div ref={containerRef} className="relative w-full h-[150vh]">
      <motion.section 
        style={{ scale: sectionScale }}
        className="sticky top-0 w-full h-[60vh] md:h-screen flex items-center justify-center overflow-hidden bg-bg origin-top"
      >
        
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<div className="absolute inset-0 bg-bg" />}>
            <GridMotion 
              items={MOVIE_POSTERS} 
              gradientColor="rgba(2, 6, 23, 0.85)" 
            />
          </Suspense>
        </div>

        {/* Contents */}
        <motion.div 
          className="relative z-10 w-full px-4 md:px-8 text-center select-none"
          style={{ y: textY, opacity: textOpacity }}
        >
          <div className="w-full flex flex-col items-center">
            <RotatingText 
              dir="ltr" 
              mainClassName="text-white font-black text-3xl md:text-5xl lg:text-7xl leading-none tracking-[-0.05em] uppercase pb-4" 
              texts={["watch","rate","review","connect"]} 
              staggerDuration={0.075}
              splitBy="characters"
            />

            <p className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed mt-4 mb-8 px-4">
              في <span className="text-white font-bold">filmO</span>، بنحول فرجة الأفلام من مجرد تجربة فردية لمجتمع سينمائي حقيقي.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-6 sm:px-0">
              <button className="w-full sm:w-auto px-8 py-4 bg-primary text-bg font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all text-sm uppercase tracking-widest">
                ابدأ رحلتك
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all text-sm uppercase tracking-widest backdrop-blur-md">
                اكتشف الأفلام
              </button>
            </div>
          </div>
        </motion.div>

        {/* Lower Overlay for blending */}
        <div className="absolute bottom-0 left-0 w-full h-64 bg-linear-to-t from-bg to-transparent z-20 pointer-events-none" />
      </motion.section>
    </div>
  );
};

export default HeroSection;