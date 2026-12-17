"use client";

import { useMemo, useState } from "react";
import { useBooking } from "@/store/booking";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, RotateCcw, Ticket } from "lucide-react";
import { SNACKS } from "@/data/snacks";

export default function Checkout() {
  const movie = useBooking((s) => s.movie);
  const date = useBooking((s) => s.date);
  const time = useBooking((s) => s.time);
  const selectedSeats = useBooking((s) => s.selectedSeats);
  const snacks = useBooking((s) => s.snacks);
  const reset = useBooking((s) => s.reset);
  const [paid, setPaid] = useState(false);

  const seatTotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  const snackItems = useMemo(() => {
    return Object.entries(snacks)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = SNACKS.find((s) => s.id === id);
        return item ? { ...item, qty, lineTotal: item.price * qty } : null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [snacks]);

  const snackTotal = snackItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const finalTotal = seatTotal + snackTotal;

  const handleReset = () => {
    reset();
    setPaid(false);
    document.getElementById("now-showing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="checkout" className="relative flex min-h-screen items-center justify-center bg-void py-20 px-6 overflow-hidden">
      <AnimatePresence mode="wait">
        {!paid ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-lg rounded-3xl glass p-8 border border-white/15"
          >
            <h2 className="text-2xl font-light text-white mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-white/50">Movie</span>
                <span className="text-white font-medium text-right">{movie?.title || "Not selected"}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-white/50">Showtime</span>
                <span className="text-[#D4AF37] font-mono">{date} Â· {time}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-white/50">Seats ({selectedSeats.length})</span>
                <span className="text-white font-mono text-right">
                  {selectedSeats.map((s) => `${s.id} ($${s.price})`).join(", ") || "None"}
                </span>
              </div>

              {snackItems.length > 0 && (
                <div className="border-t border-white/10 pt-3 space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-white/40">
                    Food &amp; Beverages
                  </p>
                  {snackItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-xs text-white/80">
                      <span>
                        {item.icon} {item.name} Ã— {item.qty}
                      </span>
                      <span className="font-mono">${item.lineTotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between items-end border-t border-white/10 pt-4 mb-8">
              <span className="text-white/50 font-mono text-sm">TOTAL</span>
              <span className="text-4xl font-mono text-neon-cyan">${finalTotal.toFixed(2)}</span>
            </div>

            {selectedSeats.length === 0 ? (
              <button
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 py-4 text-sm font-bold text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/25"
              >
                <Ticket className="h-4 w-4" /> Select at least 1 seat to Pay
              </button>
            ) : (
              <button
                onClick={() => setPaid(true)}
                className="w-full rounded-full bg-neon-cyan py-4 text-sm font-bold text-black transition-transform hover:scale-[1.02]"
              >
                Pay Now Â· ${finalTotal.toFixed(2)}
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center"
          >
            <CheckCircle2 className="h-20 w-20 text-neon-cyan mb-5" />
            <h2 className="text-4xl font-light text-white mb-2">Booking Confirmed!</h2>
            <p className="text-white/55 mb-8 text-sm">Your Club Royal 3D pass is ready.</p>

            <div className="relative w-full max-w-md rounded-2xl glass border border-neon-cyan/30 overflow-hidden flex flex-col justify-between p-6 text-left mb-8">
              <div className="flex justify-between items-start gap-4 mb-4">
                <div>
                  <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Movie</p>
                  <p className="text-lg text-white font-medium">{movie?.title || "CinemaÂ³D Experience"}</p>
                  <p className="text-xs font-mono text-[#D4AF37] mt-1">{date} Â· {time}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Seats</p>
                  <p className="text-lg text-neon-cyan font-mono">
                    {selectedSeats.map((s) => s.id).join(", ")}
                  </p>
                </div>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between items-center text-xs font-mono text-white/60">
                <span>Lounge Items: {snackItems.reduce((s, i) => s + i.qty, 0)}</span>
                <span className="text-white font-bold">Paid ${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-mono uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Book Another Movie
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
