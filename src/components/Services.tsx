import { motion } from "motion/react";
import { useRef } from "react";

const SERVICES = [
  { num: "01", title: "Website Design", desc: "Award-winning visual identities and UI/UX." },
  { num: "02", title: "Website Development", desc: "High-performance React & Next.js architectures." },
  { num: "03", title: "E-Commerce", desc: "Converting bespoke Shopify and custom storefronts." },
  { num: "04", title: "SEO Optimization", desc: "Technical frameworks for organic growth." },
  { num: "05", title: "Landing Pages", desc: "High-converting single pages tailored for campaigns." },
  { num: "06", title: "Maintenance", desc: "Ongoing premium support and zero-downtime updates." }
];

export function Services() {
  return (
    <section id="services" className="relative w-full py-32 px-6 bg-charcoal z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="mb-20 text-center md:text-left"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight mb-6">Expertise & Services</h2>
          <p className="text-white/50 text-lg max-w-2xl font-light">
            We provide an end-to-end digital concierge service, combining strategic foresight with unparalleled visual design and engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.num} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof SERVICES[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--x", `${x}px`);
    cardRef.current.style.setProperty("--y", `${y}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative glass-panel p-8 rounded-2xl overflow-hidden transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-20px_rgba(214,183,122,0.15)] bg-white/[0.02]"
    >
      {/* Soft spotlight following cursor */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: "radial-gradient(circle 200px at var(--x, 50%) var(--y, 50%), rgba(214,183,122,0.1), transparent 80%)"
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <span className="font-mono text-xs tracking-widest text-champagne mb-12 opacity-80">{service.num}</span>
        <div className="mt-auto">
          <h3 className="font-display text-2xl font-semibold mb-3 group-hover:text-champagne transition-colors">{service.title}</h3>
          <p className="text-white/40 font-light leading-relaxed">{service.desc}</p>
        </div>
      </div>
      
      {/* Animated Gold Corner Accent */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-champagne/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-3xl" />
    </motion.div>
  );
}
