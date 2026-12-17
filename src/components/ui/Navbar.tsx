"use client";

import { useEffect, useMemo, useState } from "react";
import { useBooking } from "@/store/booking";
import { SNACKS } from "@/data/snacks";
import { Ticket } from "lucide-react";

const CHAPTERS = [
  { id: "hero", label: "01 Dimension" },
  { id: "now-showing", label: "02 Movies" },
  { id: "booking", label: "03 3D Hall" },
  { id: "snacks", label: "04 Lounge" },
  { id: "checkout", label: "05 Pass" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState("hero");
  const [scrollPct, setScrollPct] = useState(0);
  const selectedSeats = useBooking((s) => s.selectedSeats);
  const snacks = useBooking((s) => s.snacks);

  const total = useMemo(() => {
    const seatSum = selectedSeats.reduce((sum, s) => sum + s.price, 0);
    const snackSum = Object.entries(snacks).reduce((sum, [id, qty]) => {
      const item = SNACKS.find((x) => x.id === id);
      return sum + (item ? item.price * qty : 0);
    }, 0);
    return seatSum + snackSum;
  }, [selectedSeats, snacks]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min((window.scrollY / docHeight) * 100, 100) : 0);

      let current = "hero";
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = ch.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#00E5FF] via-[#7C4DFF] to-[#D4AF37] transition-[width] duration-75"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      <div className="mx-auto mt-3 flex max-w-7xl items-center justify-between px-4 md:px-8">
        <button
          onClick={() => jumpTo("hero")}
          className="pointer-events-auto rounded-full border border-white/10 bg-black/65 px-4 py-2 text-xs font-mono font-bold tracking-[0.25em] text-white backdrop-blur-md hover:border-[#00E5FF]/50 transition-colors"
        >
          CINEMA<span className="text-[#00E5FF]">Â³D</span>
        </button>

        <nav className="pointer-events-auto hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-black/65 p-1.5 backdrop-blur-md">
          {CHAPTERS.map((ch) => {
            const active = activeId === ch.id;
            return (
              <button
                key={ch.id}
                onClick={() => jumpTo(ch.id)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-all ${
                  active
                    ? "bg-white text-black font-bold"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {ch.label}
              </button>
            );
          })}
        </nav>

        <button
          onClick={() => jumpTo("checkout")}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-black/70 px-4 py-2 text-xs font-mono text-white backdrop-blur-md hover:border-[#D4AF37] transition-colors"
        >
          <Ticket className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>{selectedSeats.length} Seats</span>
          <span className="text-white/30">|</span>
          <span className="text-[#00E5FF] font-bold">${total}</span>
        </button>
      </div>
    </header>
  );
}
