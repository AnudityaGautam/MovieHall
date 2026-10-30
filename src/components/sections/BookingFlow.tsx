"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useBooking } from "@/store/booking";
import { X, Ticket, Calendar, Clock, Play, Utensils, Star, Crown } from "lucide-react";

const CinemaHall = dynamic(() => import("@/components/three/CinemaHall"), { ssr: false });

// 10 DATES
const DATES = [
  { day: "Oct 28", label: "Today" },
  { day: "Oct 29", label: "Tomorrow" },
  { day: "Oct 30", label: "Wed" },
  { day: "Oct 31", label: "Thu" },
  { day: "Nov 01", label: "Fri" },
  { day: "Nov 02", label: "Sat" },
  { day: "Nov 03", label: "Sun" },
  { day: "Nov 04", label: "Mon" },
  { day: "Nov 05", label: "Tue" },
  { day: "Nov 06", label: "Wed" },
];

// 8 TIMES
const TIMES = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "07:00 PM", "09:30 PM", "11:00 PM", "01:00 AM"];

export default function BookingFlow() {
  const { movie, date, time, setDate, setTime, selectedSeats, toggleSeat, reset } = useBooking();
  const [step, setStep] = useState<"pre" | "hall">("pre");

  const total = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <section id="booking" className="relative h-screen w-full overflow-hidden bg-black font-sans">
      <motion.div 
        className="absolute inset-0 z-0"
        animate={{ opacity: step === "hall" ? 1 : 0.2, filter: step === "hall" ? "blur(0px)" : "blur(10px)", pointerEvents: step === "hall" ? "auto" : "none" }}
        transition={{ duration: 0.8 }}
      >
        <CinemaHall />
      </motion.div>

      <AnimatePresence>
        {step === "pre" && (
          <motion.div 
            key="pre" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
            className="absolute inset-0 flex flex-col items-center justify-center p-6 z-20 overflow-y-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/90 pointer-events-none" />
            
            <div className="relative text-center mb-8 z-10 shrink-0">
              <div className="flex justify-center mb-4"><Crown className="h-12 w-12 text-[#D4AF37] animate-pulse" /></div>
              <h2 className="text-5xl md:text-7xl font-light text-white mb-2 uppercase tracking-widest">Club Royal</h2>
              <p className="text-[#D4AF37] font-mono text-xs tracking-[0.4em]">SELECT YOUR EXPERIENCE</p>
            </div>

            <div className="relative flex flex-col lg:flex-row gap-6 max-w-6xl w-full z-10">
              
              {/* DATE KIOSK (Scrollable) */}
              <div className="flex-1 bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-3xl shadow-2xl">
                <div className="flex items-center gap-3 mb-4 text-white font-mono text-sm tracking-widest border-b border-white/10 pb-4">
                  <Calendar className="h-5 w-5 text-[#D4AF37]" /> SELECT DATE
                </div>
                
                <div className="flex gap-3 overflow-x-auto pb-4 custom-scrollbar">
                  {DATES.map((d) => (
                    <button
                      key={d.day}
                      onClick={() => setDate(d.day)}
                      className={`relative flex flex-col items-center justify-center min-w-[80px] rounded-2xl py-3 transition-colors duration-300 ${date === d.day ? "text-black" : "text-white/70 hover:text-white bg-white/5 hover:bg-white/10"}`}
                    >
                      {date === d.day && (
                        <motion.div
                          layoutId="date-highlight"
                          className="absolute inset-0 bg-[#D4AF37] rounded-2xl shadow-[0_0_30px_rgba(212,175,55,0.5)]"
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                      )}
                      <span className="relative z-10 text-[10px] font-mono mb-1">{d.label}</span>
                      <span className="relative z-10 font-bold text-sm">{d.day}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* TIME KIOSK (Scrollable) */}
              <div className="flex-1 bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-3xl shadow-2xl">
                <div className="flex items-center gap-3 mb-4 text-white font-mono text-sm tracking-widest border-b border-white/10 pb-4">
                  <Clock className="h-5 w-5 text-[#00E5FF]" /> SELECT TIME
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {TIMES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTime(t)}
                      className={`relative rounded-2xl py-3 text-xs font-mono transition-colors duration-300 ${time === t ? "text-black font-bold" : "text-white/70 hover:text-white bg-white/5 hover:bg-white/10"}`}
                    >
                      {time === t && (
                        <motion.div
                          layoutId="time-highlight"
                          className="absolute inset-0 bg-[#00E5FF] rounded-2xl shadow-[0_0_30px_rgba(0,229,255,0.5)]"
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                      )}
                      <span className="relative z-10">{t}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => setStep("hall")}
              // NO LONGER DISABLED! You can always click it
              className="group relative mt-10 flex items-center gap-3 overflow-hidden rounded-full bg-white px-12 py-5 font-bold text-black transition-all z-10 shadow-[0_0_40px_rgba(255,255,255,0.2)] shrink-0"
            >
              <span className="relative z-10 flex items-center gap-2 text-lg"><Play className="h-5 w-5 fill-black" /> Enter Cinema Hall</span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HALL HUD */}
      <AnimatePresence>
        {step === "hall" && (
          <motion.div 
            key="hall-hud" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-6 md:p-8"
          >
            <div className="flex justify-between items-start w-full">
              <div className="pointer-events-auto bg-black/70 backdrop-blur-md border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-4">
                <Crown className="h-6 w-6 text-[#D4AF37]" />
                <div>
                  <h1 className="text-xl font-bold tracking-widest text-white leading-none">LUMIERE</h1>
                  <p className="text-[10px] text-[#D4AF37] tracking-[0.2em] mt-1">CLUB ROYAL</p>
                </div>
              </div>
              
              <div className="pointer-events-auto bg-black/70 backdrop-blur-md border border-white/10 px-6 py-4 rounded-2xl flex flex-wrap gap-4 text-xs font-mono">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-[#6B0F1A]" /> Standard $15</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-[#B8860B]" /> Premium $25</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-[#1A0B2E]" /> VIP $40</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-[#1A1A1A]" /> Sold</div>
              </div>

              <div className="pointer-events-auto">
                <button onClick={() => setStep("pre")} className="bg-black/70 backdrop-blur-md border border-white/10 px-6 py-4 rounded-xl text-xs font-mono tracking-widest text-white/70 hover:text-white hover:border-[#D4AF37]/50 transition-all">
                  BACK
                </button>
              </div>
            </div>

            <div className="absolute right-6 md:right-8 top-1/2 -translate-y-1/2 w-full max-w-sm pointer-events-auto">
              <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                  <h3 className="text-white font-medium flex items-center gap-2"><Ticket className="h-5 w-5 text-[#D4AF37]" /> Your Order</h3>
                  <button onClick={reset} className="text-xs text-white/40 hover:text-red-400 transition-colors font-mono tracking-widest">CLEAR</button>
                </div>
                
                {movie && (
                  <div className="flex gap-4 mb-6">
                    <img src={movie.poster} className="w-16 h-24 object-cover rounded-md border border-white/10" alt="poster" />
                    <div>
                      <h4 className="text-white font-medium text-sm leading-tight">{movie.title}</h4>
                      <p className="text-xs text-white/50 mt-1 flex items-center gap-1"><Star className="h-3 w-3 text-[#D4AF37]" /> {movie.rating} | {movie.genre}</p>
                      <p className="text-xs text-[#D4AF37] mt-2">{date} · {time}</p>
                    </div>
                  </div>
                )}

                <div className="mb-6 max-h-[150px] overflow-y-auto pr-2">
                  <p className="text-xs text-white/50 font-mono tracking-widest mb-3 sticky top-0 bg-black/80 py-2">SELECTED SEATS</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedSeats.length === 0 ? <span className="text-white/30 text-sm italic">No seats selected</span> : 
                      selectedSeats.map(s => (
                        <span key={s.id} className="flex items-center gap-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-white text-xs px-3 py-1.5 rounded-lg">
                          {s.id} <span className="text-white/40">(${s.price})</span> <button onClick={() => toggleSeat(s)}><X className="h-3.5 w-3.5 text-white/40 hover:text-red-400" /></button>
                        </span>
                      ))
                    }
                  </div>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <div className="flex justify-between items-end mb-6">
                    <span className="text-sm text-white/50 font-mono">TOTAL</span>
                    <span className="font-mono text-3xl text-white">${total}.00</span>
                  </div>
                  <button 
                    disabled={selectedSeats.length === 0}
                    onClick={() => document.getElementById('snacks')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] py-4 text-sm font-bold text-black transition-all hover:bg-yellow-500 hover:scale-[1.02] disabled:opacity-50"
                  >
                    <Utensils className="h-4 w-4" /> Proceed to Snacks
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}