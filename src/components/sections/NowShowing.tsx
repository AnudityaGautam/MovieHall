"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useBooking } from "@/store/booking";
import { Star, Ticket } from "lucide-react";
import MovieModal from "@/components/ui/MovieModal";
import { MOVIES, Movie } from "@/data/movies";

// 3D Tilt Card Component (No changes needed here)
function MovieCard({ movie, index, onClick }: { movie: Movie; index: number; onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], ["10deg", "-10deg"]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], ["-10deg", "10deg"]), { stiffness: 300, damping: 30 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 5) * 0.1, ease: "easeOut" }}
      className="relative"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouse}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        onClick={onClick}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative aspect-[2/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-surface transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.3)]"
      >
        <div style={{ transform: "translateZ(30px)" }} className="absolute inset-0 z-10 pointer-events-none">
          <img src={movie.poster} alt={movie.title} loading="lazy" className="h-full w-full object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-5">
            <div className="mb-2 flex items-center gap-2 text-[10px] font-mono text-neon-cyan uppercase">
              <Star className="h-3 w-3 fill-neon-cyan" /> {movie.rating} <span className="text-white/40">|</span> {movie.genre}
            </div>
            <h3 className="text-lg font-medium leading-tight text-white">{movie.title}</h3>
            
            <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-neon-violet opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
              <Ticket className="h-3.5 w-3.5" /> BOOK NOW
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function NowShowing() {
  const setMovie = useBooking((s) => s.setMovie);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleBook = () => {
    if (selectedMovie) {
      setMovie(selectedMovie);
      setSelectedMovie(null); // Close modal
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section className="relative min-h-screen bg-void py-24 px-6 md:px-12">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-violet/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto z-10">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-light text-white uppercase tracking-widest">Now Showing</h2>
            <p className="text-neon-cyan text-sm mt-2 font-mono tracking-widest">SELECT A MOVIE TO BEGIN</p>
          </div>

          {/* The Grid Layout */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {MOVIES.map((movie, i) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                index={i}
                onClick={() => setSelectedMovie(movie)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* The Modal */}
      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
        onBook={handleBook}
      />
    </>
  );
}