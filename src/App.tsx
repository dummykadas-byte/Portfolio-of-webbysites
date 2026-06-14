/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Preloader } from "./components/Preloader";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { TrustMetrics } from "./components/TrustMetrics";
import { Process } from "./components/Process";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CustomCursor } from "./components/CustomCursor";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // luxury easing
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-charcoal text-soft-white selection:bg-champagne selection:text-charcoal w-full overflow-hidden">
      <CustomCursor />
      <div className="luxury-noise" />
      
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      <Navigation />
      
      <main>
        <Hero />
        <Services />
        <TrustMetrics />
        <Process />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}


