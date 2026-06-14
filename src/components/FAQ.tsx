import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

const FAQS = [
  { question: "What are your typical project timelines?", answer: "A bespoke digital experience typically ranges from 8 to 12 weeks, depending on complexity, WebGL requirements, and content readiness. We prioritize precision over speed." },
  { question: "Do you offer website redesign services?", answer: "Yes. We approach redesigns by auditing your existing architecture and completely reimagining the user journey, visual identity, and technical stack to align with modern standards." },
  { question: "Will we have access to a CMS?", answer: "Absolutely. We build upon modern headless CMS platforms like Sanity or Payload, providing your team with an elegant, intuitive interface to manage content without code." },
  { question: "Are your websites mobile responsive?", answer: "Responsiveness is foundational. We employ a mobile-first philosophy, ensuring the luxury feel, typography, and interactive elements translate flawlessly across all screen sizes." },
  { question: "Do you provide hosting and maintenance?", answer: "Yes. Our premium maintenance packages include high-performance global edge hosting (Vercel/AWS), continuous security monitoring, and regular dependency updates." }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative w-full py-32 px-6 bg-charcoal z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight">Frequently Asked Questions</h2>
        </motion.div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <FAQItem 
              key={index} 
              faq={faq} 
              isOpen={openIndex === index} 
              onClick={() => setOpenIndex(openIndex === index ? null : index)} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ faq, isOpen, onClick }: { faq: typeof FAQS[0], isOpen: boolean, onClick: () => void }) {
  const contentId = `faq-content-${faq.question.replace(/\s+/g, '-').toLowerCase()}`;
  return (
    <motion.div 
      className={`glass-panel rounded-2xl overflow-hidden transition-colors duration-500 ${isOpen ? 'bg-white/[0.05]' : 'bg-white/[0.01] hover:bg-white/[0.03]'}`}
      initial={false}
      animate={{ borderColor: isOpen ? 'rgba(214,183,122,0.3)' : 'rgba(255,255,255,0.05)' }}
    >
      <button 
        className="w-full px-6 md:px-8 py-6 text-left flex items-start md:items-center justify-between outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-inset"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-controls={contentId}
      >
        <span className={`font-display text-lg md:text-xl font-medium transition-colors duration-300 pr-6 ${isOpen ? 'text-champagne' : 'text-white/80'}`}>
          {faq.question}
        </span>
        <div className={`relative w-6 h-6 shrink-0 flex items-center justify-center transition-transform duration-500 overflow-hidden ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true">
           <span className="absolute w-full h-[1px] bg-champagne" />
           <span className={`absolute w-[1px] h-full bg-champagne transition-transform duration-500 ${isOpen ? 'rotate-90 scale-0' : ''}`} />
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={contentId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="px-6 md:px-8 pb-6 pt-0 text-white/50 leading-relaxed font-light">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
