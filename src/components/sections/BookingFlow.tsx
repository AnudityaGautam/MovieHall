"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useBooking } from "@/store/booking";
import { X, Ticket, Calendar, Clock, Utensils, Star, Crown, Eye, Sparkles, DoorOpen } from "lucide-react";
import type { CameraPreset } from "@/components/three/CinemaHall";

const CinemaHall = dynamic(() => import("@/components/three/CinemaHall"), { ssr: false });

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

const TIMES = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "07:00 PM", "09:30 PM", "11:00 PM", "01:00 AM"];

export default function BookingFlow() {
  const { movie, date, time, setDate, setTime, selectedSeats, toggleSeat, reset } = useBooking();
  const [step, setStep] = useState<"pre" | "hall">("pre");
  const [entering, setEntering] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("overview");

  const total = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  const handleEnterHall = () => {
    setCameraPreset("overview");
    setEntering(true);
    setStep("hall");
    setTimeout(() => setEntering(false), 1100);
  };

  return (
    <section id="booking" className="relative h-screen w-full overflow-hidden bg-black font-sans">
      <motion.div 
        className="absolute inset-0 z-0"
        animate={{ opacity: step === "hall" ? 1 : 0.25, pointerEvents: step === "hall" ? "auto" : "none" }}
        transition={{ duration: 0.5 }}
      >
        <CinemaHall cameraPreset={cameraPreset} />
      </motion.div>

      <AnimatePresence>
        {step === "pre" && (
          <motion.div 
            key="pre" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.03 }}
            className="absolute inset-0 flex flex-col items-center justify-center p-6 z-20 overflow-y-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/90 pointer-events-none" />
            
            <div className="relative text-center mb-6 z-10 shrink-0">
              <div className="flex justify-center mb-3"><Crown className="h-10 w-10 text-[#D4AF37]" /></div>
              <h2 className="text-4xl md:text-6xl font-light text-white mb-2 uppercase tracking-widest">Club Royal</h2>
              <p className="text-[#D4AF37] font-mono text-xs tracking-[0.4em]">SELECT YOUR EXPERIENCE</p>
            </div>

            <div className="relative z-10 mb-6 w-full max-w-6xl">
              {movie ? (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-black/60 px-5 py-3.5 backdrop-blur-md">
                  <div className="flex items-center gap-4">
                    <img src={movie.poster} alt={movie.title} className="h-14 w-10 rounded-lg object-cover border border-white/20" />
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-neon-cyan">Selected Movie</p>
                      <h3 className="text-base md:text-lg font-semibold text-white">{movie.title}</h3>
                      <p className="text-xs text-white/60 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-[#D4AF37]"><Star className="h-3 w-3 fill-[#D4AF37]" /> {movie.rating}</span>
                        <span>Â·</span>
                        <span>{movie.duration}</span>
                        <span>Â·</span>
                        <span>{movie.genre}</span>
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => document.getElementById("now-showing")?.scrollIntoView({ behavior: "smooth" })}
                    className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-mono uppercase tracking-wider text-white/80 hover:border-neon-cyan hover:text-neon-cyan transition-colors"
                  >
                    Change Movie
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-3.5 backdrop-blur-md">
                  <p className="text-sm text-white/85">No movie selected yet â€” pick a movie above or continue to preview the 3D hall.</p>
                  <button
                    onClick={() => document.getElementById("now-showing")?.scrollIntoView({ behavior: "smooth" })}
                    className="rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-yellow-400 transition-colors"
                  >
                    Pick a Movie
                  </button>
                </div>
              )}
            </div>

            <div className="relative flex flex-col lg:flex-row gap-6 max-w-6xl w-full z-10">
              
              <div className="flex-1 bg-black/55 border border-white/10 rounded-3xl p-6 backdrop-blur-md shadow-2xl">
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

              <div className="flex-1 bg-black/55 border border-white/10 rounded-3xl p-6 backdrop-blur-md shadow-2xl">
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
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleEnterHall}
              className="group relative mt-10 flex items-center gap-4 overflow-hidden rounded-full border-2 border-[#D4AF37]/80 bg-gradient-to-r from-[#1a1205] via-[#2b1d07] to-[#1a1205] px-10 py-4 text-white shadow-[0_0_45px_rgba(212,175,55,0.35)] transition-all hover:border-[#FFD700] hover:shadow-[0_0_65px_rgba(212,175,55,0.6)] z-10 shrink-0"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

              <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD700] to-[#B8860B] text-black shadow-inner">
                <DoorOpen className="h-5 w-5" />
              </span>

              <span className="relative z-10 flex flex-col items-start text-left">
                <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.28em] text-[#D4AF37]">
                  <Sparkles className="h-3 w-3" /> Royal Entrance
                </span>
                <span className="text-base md:text-lg font-bold tracking-wide text-white group-hover:text-[#FFE89E] transition-colors">
                  Enter Cinema Hall
                </span>
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {entering && (
          <div className="pointer-events-none fixed inset-0 z-50 flex overflow-hidden">
            <motion.div
              initial={{ x: "0%" }}
              animate={{ x: "-105%" }}
              transition={{ duration: 0.95, ease: [0.77, 0, 0.175, 1] }}
              className="h-full w-1/2 border-r-4 border-[#D4AF37] bg-gradient-to-r from-[#280308] via-[#6B0F1A] to-[#4A0912] shadow-[20px_0_60px_rgba(0,0,0,0.9)]"
            />
            <motion.div
              initial={{ x: "0%" }}
              animate={{ x: "105%" }}
              transition={{ duration: 0.95, ease: [0.77, 0, 0.175, 1] }}
              className="h-full w-1/2 border-l-4 border-[#D4AF37] bg-gradient-to-l from-[#280308] via-[#6B0F1A] to-[#4A0912] shadow-[-20px_0_60px_rgba(0,0,0,0.9)]"
            />
          </div>
        )}
      </AnimatePresence>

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
              
              <div className="pointer-events-auto bg-black/70 backdrop-blur-md border border-white/10 px-5 py-3.5 rounded-2xl flex flex-wrap items-center gap-4 text-xs font-mono">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-[#6B0F1A]" /> Standard (A-C) $15</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-[#9E7208]" /> Premium (D-F) $25</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-[#220D3D] border border-[#00E5FF]" /> Club Royal (G-H) $40</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-[#1A1A1A] border border-white/20" /> Sold</div>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <div className="hidden md:flex items-center gap-1 bg-black/70 backdrop-blur-md border border-white/10 p-1.5 rounded-xl text-[11px] font-mono">
                  <Eye className="h-3.5 w-3.5 text-[#D4AF37] mx-1.5" />
                  {(["overview", "front", "royal"] as CameraPreset[]).map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setCameraPreset(preset)}
                      className={`px-3 py-1.5 rounded-lg uppercase transition-colors ${
                        cameraPreset === preset
                          ? "bg-[#D4AF37] text-black font-bold"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {preset === "overview" ? "Stairs View" : preset === "royal" ? "Club Royal" : "Front"}
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep("pre")} className="bg-black/70 backdrop-blur-md border border-white/10 px-5 py-3.5 rounded-xl text-xs font-mono tracking-widest text-white/70 hover:text-white hover:border-[#D4AF37]/50 transition-all">
                  BACK
                </button>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2 self-start rounded-full border border-white/10 bg-black/65 px-4 py-2 text-[11px] font-mono text-white/70 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] animate-pulse" />
              Drag to rotate 360Â° Â· Scroll to zoom Â· Click any seat
            </div>

            <div className="self-end w-full max-w-xs pointer-events-auto">
              <div className="bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-3">
                  <h3 className="text-white font-medium text-sm flex items-center gap-2"><Ticket className="h-4 w-4 text-[#D4AF37]" /> Your Order</h3>
                  <button onClick={reset} className="text-[11px] text-white/40 hover:text-red-400 transition-colors font-mono tracking-widest">CLEAR</button>
                </div>
                
                {movie && (
                  <div className="flex gap-3 mb-4">
                    <img src={movie.poster} className="w-12 h-16 object-cover rounded-md border border-white/10" alt="poster" />
                    <div className="min-w-0">
                      <h4 className="text-white font-medium text-xs leading-tight truncate">{movie.title}</h4>
                      <p className="text-[11px] text-white/50 mt-1 flex items-center gap-1"><Star className="h-3 w-3 text-[#D4AF37]" /> {movie.rating}</p>
                      <p className="text-[11px] text-[#D4AF37] mt-1">{date} Â· {time}</p>
                    </div>
                  </div>
                )}

                <div className="mb-4 max-h-[110px] overflow-y-auto pr-1">
                  <p className="text-[10px] text-white/50 font-mono tracking-widest mb-2">SELECTED SEATS</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSeats.length === 0 ? <span className="text-white/30 text-xs italic">Click a seat in the 3D hall</span> : 
                      selectedSeats.map(s => (
                        <span key={s.id} className="flex items-center gap-1 bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-white text-[11px] px-2.5 py-1 rounded-lg">
                          {s.id} <span className="text-white/50">(${s.price})</span> <button onClick={() => toggleSeat(s)}><X className="h-3 w-3 text-white/50 hover:text-red-400" /></button>
                        </span>
                      ))
                    }
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-xs text-white/50 font-mono">TOTAL</span>
                    <span className="font-mono text-2xl text-white">${total}.00</span>
                  </div>
                  <button 
                    disabled={selectedSeats.length === 0}
                    onClick={() => document.getElementById('snacks')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] py-3 text-xs font-bold text-black transition-all hover:bg-yellow-500 hover:scale-[1.02] disabled:opacity-50"
                  >
                    <Utensils className="h-3.5 w-3.5" /> Proceed to Beverages &amp; Food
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
