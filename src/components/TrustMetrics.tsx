import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";

const METRICS = [
  { value: 100, suffix: "%", label: "Custom Design", isStringValue: false },
  { value: 100, suffix: "%", label: "Mobile Optimized", isStringValue: false },
  { value: 100, suffix: "%", label: "SEO Ready", isStringValue: false },
  { value: "2-3", suffix: " Days", label: "Average Delivery", isStringValue: true },
];

export function TrustMetrics() {
  return (
    <section className="relative w-full py-16 md:py-24 px-6 z-10 border-y border-white/5 bg-[#151515]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 items-center justify-items-center">
        {METRICS.map((metric, i) => (
          <MetricItem key={i} {...metric} delay={i * 0.15} />
        ))}
      </div>
    </section>
  );
}

function MetricItem({ value, suffix, label, isStringValue, delay }: { value: number | string; suffix: string; label: string; isStringValue?: boolean; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState<number | string>(isStringValue ? value : 0);

  useEffect(() => {
    if (isInView && !isStringValue && typeof value === 'number') {
      let start = 0;
      const end = value;
      const duration = 1500; // 1.5s
      const incrementTime = 20;
      const steps = Math.ceil(duration / incrementTime);
      const stepValue = end / steps;

      const timer = setInterval(() => {
        start += stepValue;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.round(start));
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, isStringValue]);

  return (
    <motion.div 
      ref={ref}
      className="flex flex-col items-center justify-center text-center group"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
    >
      <div className="relative mb-2 w-full">
        <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-soft-white to-white/60 group-hover:text-champagne transition-colors duration-500 whitespace-nowrap">
          {count}{suffix}
        </h3>
        <motion.div 
          className="absolute -inset-4 bg-champagne-glow rounded-full blur-2xl opacity-0 transition-opacity duration-700 pointer-events-none"
          animate={{ opacity: isInView ? [0, 0.5, 0] : 0 }}
          transition={{ duration: 3, repeat: Infinity, delay: delay + 1 }}
        />
      </div>
      <p className="font-sans text-sm tracking-widest text-white/40 uppercase relative z-10">{label}</p>
    </motion.div>
  );
}
