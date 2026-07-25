import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { useLenis } from "@/lib/useLenis";
import { CustomCursor } from "@/components/CustomCursor";
import { Preloader } from "@/components/Preloader";
import { Nav } from "@/sections/Nav";
import { Hero } from "@/sections/Hero";
import { Ticker } from "@/sections/Ticker";
import { Services } from "@/sections/Services";
import { Approach } from "@/sections/Approach";
import { Stats } from "@/sections/Stats";
import { Showreel } from "@/sections/Showreel";
import { Work } from "@/sections/Work";
import { Testimonial } from "@/sections/Testimonial";
import { CTA } from "@/sections/CTA";
import { Footer } from "@/sections/Footer";

export default function App() {
  const [ready, setReady] = useState(false);
  useLenis();

  // lock scroll until the preloader lifts
  useEffect(() => {
    document.body.style.overflow = ready ? "" : "hidden";
  }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative">
        <Preloader onDone={() => setReady(true)} />
        <CustomCursor />
        <Nav />
        <main>
          <Hero ready={ready} />
          <Ticker />
          <Services />
          <Approach />
          <Stats />
          <Showreel />
          <Work />
          <Testimonial />
          <CTA />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
