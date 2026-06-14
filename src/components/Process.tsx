import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";

const STEPS = [
  { num: "01", title: "Discovery", desc: "Unearthing the core essence of your brand, target audience, and business objectives to form a strategic foundation." },
  { num: "02", title: "Strategy", desc: "Architecting the technical approach, user journey maps, and content hierarchy for an optimized experience." },
  { num: "03", title: "Design", desc: "Crafting bespoke visual identities, high-fidelity prototypes, and fluid interface animations." },
  { num: "04", title: "Development", desc: "Engineering robust, scalable architectures using Next.js, WebGL, and modern frontend frameworks." },
  { num: "05", title: "Launch", desc: "Rigorous quality assurance, performance optimization, deployment, and ongoing premium support." }
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="process" className="relative w-full py-20 md:py-32 px-6 z-10 bg-charcoal">
      {/* Desktop Process */}
      <div className="max-w-7xl mx-auto hidden md:block" ref={containerRef}>
        <div className="mb-24 md:w-1/2">
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-6">The Process</h2>
          <p className="text-white/50 text-lg font-light">A meticulous, transparent journey from concept to deployment.</p>
        </div>

        <div className="relative pl-10 md:pl-0">
          {/* Vertical Track (Mobile) - Hidden on desktop for horizontal track if wanted, but vertical looks elegant */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10" />
          
          {/* Active Liquid Gold Line */}
          <motion.div 
            className="absolute left-[20px] md:left-1/2 top-0 w-[2px] bg-gradient-to-b from-champagne to-champagne/10 origin-top shadow-[0_0_15px_rgba(214,183,122,0.8)]"
            style={{ height: "100%", scaleY: smoothProgress, translateX: "-50%" }}
          />

          <div className="space-y-24 md:space-y-40">
            {STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <ProcessStep key={step.num} step={step} index={index} isEven={isEven} smoothProgress={smoothProgress} />
              )
            })}
          </div>
        </div>
      </div>
      
      {/* Mobile Process - simplified vertical */}
      <div className="max-w-7xl mx-auto mt-20 block md:hidden">
        <h2 className="font-display font-bold text-4xl mb-10">The Process</h2>
        <div className="space-y-12 relative border-l border-white/10 pl-6 ml-2">
           {STEPS.map((step, i) => (
             <motion.div 
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
             >
                <div className="absolute -left-[5px] w-2 h-2 rounded-full bg-champagne shadow-[0_0_10px_rgba(214,183,122,0.5)] mt-2" />
                <span className="font-mono text-xs text-champagne">{step.num}</span>
                <h3 className="font-display text-2xl font-medium mt-1 mb-2">{step.title}</h3>
                <p className="text-white/40 text-sm">{step.desc}</p>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, index, isEven, smoothProgress }: { step: typeof STEPS[0], index: number, isEven: boolean, smoothProgress: any }) {
  const ref = useRef(null);
  
  // Calculate when this specific step should light up
  const threshold = index / (STEPS.length - 1);
  const opacity = useTransform(smoothProgress, [threshold - 0.2, threshold, threshold + 0.2], [0.3, 1, 0.3]);
  const nodeScale = useTransform(smoothProgress, [threshold - 0.1, threshold, threshold + 0.1], [1, 1.5, 1]);
  const nodeColor = useTransform(smoothProgress, [threshold - 0.1, threshold, threshold + 0.1], ["#3A3A3A", "#D6B77A", "#3A3A3A"]);

  return (
    <div ref={ref} className={`relative flex items-center hidden md:flex ${isEven ? 'flex-row-reverse' : ''}`}>
      {/* Central Node */}
      <motion.div 
        className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-charcoal outline outline-1 outline-white/20 z-10 transition-shadow duration-300"
        style={{ scale: nodeScale, backgroundColor: nodeColor }}
        whileHover={{ scale: 1.8, boxShadow: "0 0 20px rgba(214,183,122,0.6)" }}
      />
      
      {/* Content Card */}
      <motion.div 
        className={`w-1/2 ${isEven ? 'pl-20 text-left' : 'pr-20 text-right'}`}
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="glass-panel p-8 rounded-2xl hover:bg-white/[0.04] transition-colors"
          style={{ opacity }}
        >
          <span className="font-mono text-sm tracking-widest text-champagne mb-4 block">{step.num}</span>
          <h3 className="font-display text-3xl font-semibold mb-4">{step.title}</h3>
          <p className="text-white/50 text-base font-light leading-relaxed">{step.desc}</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
