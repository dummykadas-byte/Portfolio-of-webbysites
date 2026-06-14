import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

const NAV_LINKS = ["Services", "Process", "FAQ", "Contact"];

export function Navigation() {
  const { scrollY } = useScroll();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Shrink/Fade background on scroll
  const navBgOpacity = useTransform(scrollY, [0, 100], [0, 0.05]);
  const navBackdropBlur = useTransform(scrollY, [0, 100], [0, 12]);
  const navBorderOpacity = useTransform(scrollY, [0, 100], [0, 0.1]);
  const navY = useTransform(scrollY, [0, 50], [0, 10]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-[100] flex justify-center py-4 px-4 md:px-6 md:py-6"
        style={{ y: navY }}
        aria-label="Main Navigation"
      >
        <motion.div
          className="flex items-center justify-between w-full max-w-7xl px-4 md:px-6 py-4 rounded-2xl transition-shadow duration-300"
          style={{
            backgroundColor: useTransform(navBgOpacity, (o) => `rgba(255, 255, 255, ${o})`),
            backdropFilter: useTransform(navBackdropBlur, (b) => `blur(${b}px)`),
            WebkitBackdropFilter: useTransform(navBackdropBlur, (b) => `blur(${b}px)`),
            border: useTransform(navBorderOpacity, (o) => `1px solid rgba(255, 255, 255, ${o})`),
            boxShadow: useTransform(scrollY, [0, 100], ["none", "0 10px 30px -10px rgba(0,0,0,0.3)"])
          }}
        >
          <a href="#" className="font-display font-bold tracking-widest text-lg md:text-xl uppercase text-soft-white group relative z-[110]" aria-label="Go to homepage">
            Webbysites
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-champagne transition-all duration-300 group-hover:w-full"></span>
          </a>

          <div className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="relative px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-full"
                onMouseEnter={() => setHoveredLink(link)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {link}
                {hoveredLink === link && (
                  <motion.div
                    layoutId="nav-hover"
                    className="absolute inset-0 bg-white/10 rounded-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden sm:flex relative overflow-hidden px-5 py-2.5 rounded-full bg-champagne text-charcoal font-medium text-sm transition-transform hover:scale-105 active:scale-95 group z-[110]"
              aria-label="Contact Us"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Contact Us</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-0.5 transition-transform" aria-hidden="true">
                  <path d="M1 6H11M11 6L6 1M11 6L6 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <div className="absolute inset-0 bg-white/30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative z-[110] p-2 text-white outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-full"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              <div className="w-6 h-5 flex flex-col justify-between items-end">
                <motion.span 
                  className="w-full h-[2px] bg-white block origin-left"
                  animate={{ rotate: mobileMenuOpen ? 45 : 0, width: mobileMenuOpen ? "100%" : "100%" }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span 
                  className="w-full h-[2px] bg-white block"
                  animate={{ opacity: mobileMenuOpen ? 0 : 1, width: mobileMenuOpen ? "100%" : "75%" }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span 
                  className="w-full h-[2px] bg-white block origin-left"
                  animate={{ rotate: mobileMenuOpen ? -45 : 0, width: mobileMenuOpen ? "100%" : "50%" }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </button>
          </div>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)", transition: { duration: 0.4 } }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)", transition: { duration: 0.4, delay: 0.2 } }}
            className="fixed inset-0 z-[90] bg-charcoal/95 flex flex-col items-center justify-center pointer-events-auto"
          >
            <div className="flex flex-col items-center gap-8 w-full px-6 text-center">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-4xl font-semibold text-soft-white hover:text-champagne transition-colors outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-md px-4 py-2"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }}
                  exit={{ opacity: 0, y: -20, transition: { duration: 0.3, delay: i * 0.05 } }}
                >
                  {link}
                </motion.a>
              ))}
              
              <motion.a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-8 px-8 py-4 w-full max-w-[280px] rounded-full bg-champagne text-charcoal font-semibold text-lg transition-transform active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: NAV_LINKS.length * 0.1 } }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.3, delay: NAV_LINKS.length * 0.05 } }}
              >
                Contact Us
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
