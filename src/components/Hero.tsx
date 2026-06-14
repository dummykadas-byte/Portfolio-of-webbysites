import { motion, useScroll, useTransform } from "motion/react";
import { FloatingGoldText } from "./FloatingGoldText";

export function Hero() {
  const { scrollY } = useScroll();
  
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative w-full h-[100svh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
      {/* 3D Background & Liquid Text */}
      <FloatingGoldText />

      {/* Foreground Content */}
      <motion.div 
        className="relative z-10 flex flex-col items-center justify-end h-full w-full max-w-5xl mx-auto px-6 pb-16 md:pb-24 text-center pointer-events-none"
        style={{ y, opacity }}
      >
        <motion.p
          className="text-champagne font-mono tracking-widest text-xs md:text-sm uppercase mb-4 md:mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Ultra Premium Digital Agency
        </motion.p>
        
        <motion.h1 
          className="font-display font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[1.1] mb-6 md:mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          Premium Websites Built<br className="hidden md:block" /> To Grow Modern Businesses.
        </motion.h1>
        
        <motion.p 
          className="text-white/60 text-base md:text-xl max-w-2xl mx-auto mb-10 md:mb-12 font-light leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          We design and develop world-class digital experiences that help ambitious brands stand out, build trust, and scale online.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row items-center gap-6 pointer-events-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          <a href="#contact" className="relative group overflow-hidden rounded-full bg-champagne text-charcoal px-8 py-4 font-semibold hover:scale-105 active:scale-95 transition-transform duration-300 outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal" aria-label="Start Your Project">
            <span className="relative z-10">Start Your Project</span>
            <div className="absolute inset-0 bg-white/40 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" aria-hidden="true" />
          </a>
          <a href="#process" className="relative group px-8 py-4 text-soft-white font-medium hover:text-champagne transition-colors outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-full">
            Our Process
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-champagne transition-all duration-300 group-hover:w-1/2" aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>

      {/* Cinematic Gradient Overlays */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-charcoal to-transparent pointer-events-none z-0" />
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-charcoal to-transparent pointer-events-none z-0" />
    </section>
  );
}
