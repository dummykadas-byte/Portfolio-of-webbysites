export function Footer() {
  return (
    <footer className="relative w-full py-20 px-6 bg-charcoal border-t border-white/5 z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-12 border-b border-white/10 pb-12 mb-12">
        <div className="flex flex-col items-start max-w-sm">
          <a href="#" className="font-display font-bold tracking-widest text-2xl uppercase text-soft-white group relative mb-6">
            Webbysites
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-champagne transition-all duration-300 group-hover:w-full"></span>
          </a>
          <p className="text-white/60 text-sm leading-relaxed font-light">
            Creating premium websites that elevate brands and drive growth.
          </p>
        </div>
        
        <div className="flex flex-col gap-4 text-sm font-medium">
          <a href="mailto:webbysites001@gmail.com" className="hover:text-champagne transition-colors flex items-center gap-3 text-white/70 group">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            webbysites001@gmail.com
          </a>
          <a href="https://www.instagram.com/dude_monish_designs?igsh=N3JzNzlvbHVxaXMx" target="_blank" rel="noopener noreferrer" className="hover:text-champagne transition-colors flex items-center gap-3 text-white/70 group">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 transition-transform"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            Instagram
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-white/30">
        <p>&copy; {new Date().getFullYear()} WEBBYSITES AGENCY. All rights reserved.</p>
        <div className="flex space-x-8 mt-6 md:mt-0">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#process" className="hover:text-white transition-colors">Process</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </div>
      </div>
    </footer>
  );
}
