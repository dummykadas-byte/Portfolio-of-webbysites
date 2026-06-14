import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return p + Math.floor(Math.random() * 15 + 5);
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-charcoal"
      initial={{ opacity: 1 }}
      animate={{ opacity: progress === 100 ? 0 : 1 }}
      transition={{ duration: 1, ease: "easeInOut", delay: 0.5 }}
      onAnimationComplete={() => {
        if (progress === 100) onComplete();
      }}
      style={{ pointerEvents: progress === 100 ? "none" : "auto" }}
    >
      <div className="relative flex flex-col items-center">
        {/* Animated WEBBYSITES Logo Reveal */}
        <motion.div
          className="overflow-hidden mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-display text-4xl tracking-[0.2em] text-soft-white uppercase relative">
            Webbysites
            {/* Liquid metallic distortion sweep */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-champagne/40 to-transparent skew-x-12"
              initial={{ x: "-100%" }}
              animate={{ x: progress === 100 ? "100%" : "-100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </h1>
        </motion.div>

        {/* Progress Counter */}
        <motion.div
          className="text-graphite font-mono tracking-wider text-sm font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {Math.min(progress, 100).toString().padStart(3, "0")}%
        </motion.div>
        
        {/* Progress Line */}
        <div className="w-[200px] h-[1px] bg-white/10 mt-4 overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-champagne shadow-[0_0_10px_rgba(214,183,122,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
