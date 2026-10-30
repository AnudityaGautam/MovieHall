"use client";

import { useState } from "react";
import { useBooking } from "@/store/booking";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Checkout() {
  const movie = useBooking((s) => s.movie);
  const selectedSeats = useBooking((s) => s.selectedSeats);
  const snacks = useBooking((s) => s.snacks) || {};
  const [paid, setPaid] = useState(false);

  const seatTotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const snackTotal = Object.values(snacks).reduce((sum, qty) => sum + (qty * 7), 0); // Flat rate for demo
  const finalTotal = seatTotal + snackTotal;

  return (
    <section id="checkout" className="relative flex min-h-screen items-center justify-center bg-void overflow-hidden">
      <AnimatePresence>
        {!paid ? (
          <motion.div key="summary" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }} className="w-full max-w-lg rounded-3xl glass p-8">
            <h2 className="text-2xl font-light text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Movie</span>
                <span className="text-white">{movie?.title || "Not selected"}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Seats ({selectedSeats.length})</span>
                <span className="text-white">{selectedSeats.map(s => s.id).join(", ") || "None"}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Snacks</span>
                <span className="text-white">{Object.keys(snacks).length} items</span>
              </div>
            </div>

            <div className="flex justify-between items-end border-t border-white/10 pt-4 mb-8">
              <span className="text-white/50">Total</span>
              <span className="text-4xl font-mono text-neon-cyan">${finalTotal.toFixed(2)}</span>
            </div>

            <button onClick={() => setPaid(true)} className="w-full rounded-full bg-neon-cyan py-4 text-sm font-bold text-black transition-transform hover:scale-[1.02]">
              Pay Now
            </button>
          </motion.div>
        ) : (
          <motion.div key="success" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center text-center">
            <CheckCircle2 className="h-24 w-24 text-neon-cyan mb-6" />
            <h2 className="text-4xl font-light text-white mb-4">Booking Confirmed!</h2>
            <p className="text-white/50 mb-8">Check your email for the 3D tickets.</p>
            
            <div className="relative h-48 w-96 rounded-2xl glass border-neon-cyan/30 overflow-hidden flex flex-col justify-between p-6">
              <div className="flex justify-between items-start">
                <div>
                   <p className="text-xs text-white/50 uppercase tracking-widest">Movie</p>
                   <p className="text-lg text-white font-medium">{movie?.title || "Cinema 3D"}</p>
                </div>
                <div className="text-right">
                   <p className="text-xs text-white/50 uppercase tracking-widest">Seats</p>
                   <p className="text-lg text-neon-cyan font-mono">{selectedSeats.map(s => s.id).join(",") || "A1"}</p>
                </div>
              </div>
              <div className="absolute right-4 bottom-4 h-16 w-16 bg-white/10 rounded flex items-center justify-center">
                 <div className="h-10 w-10 bg-white/50 blur-sm animate-pulse" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}