"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Spotlight from "@/components/ui/Spotlight";
import { ease } from "@/lib/motion";

const HeroVortex = dynamic(() => import("@/components/three/HeroVortex"), {
  ssr: false,
});

const words = ["Book", "cinema", "from", "a", "new", "dimension."];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const h = ref.current.offsetHeight;
      const p = Math.min(window.scrollY / h, 1);
      setProgress(p);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="hero" ref={ref} className="relative h-[140vh] w-full overflow-hidden">
      <div className="sticky top-0 h-screen w-full">
        <div className="absolute inset-0">
          <HeroVortex />
        </div>

        <Spotlight />

        <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: ease.outExpo }}
            className="mb-6 font-mono text-[11px] uppercase tracking-[0.5em] text-neon-cyan/80"
          >
            CinemaÂ³D â€” Immersive Booking
          </motion.p>

          <h1 className="flex max-w-5xl flex-wrap justify-center gap-x-4 font-display text-[clamp(2.5rem,8vw,6.5rem)] font-light leading-[0.95] tracking-tight text-white">
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.5 + i * 0.08,
                    duration: 1,
                    ease: ease.outExpo,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4, ease: ease.outExpo }}
            className="mt-8 max-w-lg text-sm text-white/50"
          >
            Step inside the auditorium before you buy. Feel every seat, every
            frame, every moment â€” before the lights go down.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.6, ease: ease.outExpo }}
            className="pointer-events-auto mt-10 flex items-center gap-4"
          >
            <button
              onClick={() => document.getElementById("now-showing")?.scrollIntoView({ behavior: "smooth" })}
              className="group relative overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-medium text-black transition-transform hover:scale-105"
            >
              <span className="relative z-10">Explore Movies</span>
              <span className="absolute inset-0 bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-magenta opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </button>
            <button
              onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
              className="glass rounded-full px-7 py-3 text-sm text-white/80 transition-colors hover:text-white"
            >
              How it works
            </button>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
          <div className="flex flex-col items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
              Scroll
            </span>
            <div className="relative h-16 w-px overflow-hidden bg-white/10">
              <div
                className="absolute left-0 top-0 w-full bg-gradient-to-b from-neon-cyan to-neon-violet transition-[height] duration-100"
                style={{ height: `${progress * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
