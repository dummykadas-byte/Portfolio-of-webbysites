import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Contact() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="contact" ref={ref} className="relative w-full py-40 px-6 overflow-hidden bg-charcoal border-t border-white/5">
      {/* Background Aurora / Glow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-champagne opacity-[0.15] blur-[150px] pointer-events-none rounded-[100%]"
        style={{ y }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#111111_80%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center border border-white/10 p-8 md:p-16 lg:p-24 rounded-3xl bg-white/[0.02] backdrop-blur-sm overflow-hidden group">
        
        {/* Subtle moving particles inside card */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          {[...Array(10)].map((_, i) => (
             <motion.div 
               key={i}
               className="absolute w-1 h-1 bg-champagne rounded-full"
               initial={{ 
                 x: Math.random() * 800, 
                 y: Math.random() * 400,
                 scale: Math.random() * 2 
               }}
               animate={{ 
                 y: [null, Math.random() * -200],
                 opacity: [0, 1, 0] 
               }}
               transition={{ 
                 duration: Math.random() * 10 + 5, 
                 repeat: Infinity, 
                 ease: "linear" 
               }}
             />
          ))}
        </div>

        <motion.h2 
          className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Let's Build Something <br className="hidden md:block"/> Exceptional
        </motion.h2>
        
        <motion.p 
          className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-light leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Whether you're launching a new brand, redesigning an existing website, or looking to elevate your digital presence, we'd love to hear about your project.
        </motion.p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 w-full max-w-3xl mx-auto">
          {/* Email Card */}
          <motion.a
             href="mailto:webbysites001@gmail.com"
             className="glass-panel p-10 rounded-3xl group flex flex-col items-center justify-center text-center transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.04] border border-white/5 hover:border-champagne/30 outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal"
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.3 }}
          >
             <div className="w-16 h-16 rounded-full bg-champagne/10 text-champagne flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500" aria-hidden="true">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
             </div>
             <h3 className="font-display text-2xl font-semibold mb-2 text-soft-white group-hover:text-champagne transition-colors duration-300">Email</h3>
             <p className="text-white/60 font-light text-sm mb-8 tracking-wide">webbysites001@gmail.com</p>
             <span className="text-champagne font-medium text-sm inline-flex items-center gap-2">
                Email Us
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
             </span>
          </motion.a>

          {/* Instagram Card */}
          <motion.a
             href="https://www.instagram.com/dude_monish_designs?igsh=N3JzNzlvbHVxaXMx"
             target="_blank"
             rel="noopener noreferrer"
             className="glass-panel p-10 rounded-3xl group flex flex-col items-center justify-center text-center transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.04] border border-white/5 hover:border-champagne/30 outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-charcoal"
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.4 }}
          >
             <div className="w-16 h-16 rounded-full bg-champagne/10 text-champagne flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500" aria-hidden="true">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
             </div>
             <h3 className="font-display text-2xl font-semibold mb-2 text-soft-white group-hover:text-champagne transition-colors duration-300">Instagram</h3>
             <p className="text-white/60 font-light text-sm mb-8 tracking-wide">@dude_monish_designs</p>
             <span className="text-champagne font-medium text-sm inline-flex items-center gap-2">
                Send Instagram DM
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
             </span>
          </motion.a>
        </div>

        <motion.div 
            className="text-white/40 text-sm md:text-base max-w-lg mx-auto leading-relaxed border-t border-white/10 pt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
        >
          <p className="mb-4 font-mono tracking-widest text-xs uppercase text-champagne">Ready to Start?</p>
          <p className="mb-4">We don't use contact forms. Simply reach out through email or Instagram DM and we'll get back to you as soon as possible to discuss your project, timeline, and goals.</p>
          <p className="text-white/60">Let's create a website that looks premium, performs flawlessly, and helps your business grow.</p>
        </motion.div>

      </div>
    </section>
  );
}
