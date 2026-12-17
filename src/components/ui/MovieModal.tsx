"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Play, Clock, User } from "lucide-react";
import { Movie } from "@/data/movies";

interface MovieModalProps {
  movie: Movie | null;
  onClose: () => void;
  onBook: () => void;
}

export default function MovieModal({ movie, onClose, onBook }: MovieModalProps) {
  return (
    <AnimatePresence>
      {movie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a0c10] shadow-[0_0_50px_rgba(0,229,255,0.1)] md:flex-row"
          >
            <div className="relative h-72 w-full shrink-0 md:h-auto md:w-2/5">
              <img
                src={movie.poster}
                alt={movie.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c10] via-transparent to-transparent md:bg-gradient-to-r" />
            </div>

            <div className="flex flex-col p-6 md:p-10 md:w-3/5">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white/70 transition-colors hover:bg-white/20 hover:text-white md:right-6 md:top-6"
              >
                <X className="h-5 w-5" />
              </button>

              <h2 className="mb-2 text-3xl font-light text-white md:text-4xl">{movie.title}</h2>
              
              <div className="mb-4 flex flex-wrap items-center gap-4 text-sm font-mono text-neon-cyan">
                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-neon-cyan" /> {movie.rating}</span>
                <span className="text-white/30">|</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {movie.duration}</span>
                <span className="text-white/30">|</span>
                <span>{movie.genre}</span>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-white/70">
                {movie.synopsis}
              </p>

              <div className="mb-8 space-y-3 text-sm">
                <div className="flex items-start gap-3 text-white/60">
                  <span className="font-mono text-xs uppercase tracking-widest text-white/40 w-20 shrink-0">Director</span>
                  <span className="text-white">{movie.director}</span>
                </div>
                <div className="flex items-start gap-3 text-white/60">
                  <span className="font-mono text-xs uppercase tracking-widest text-white/40 w-20 shrink-0">Cast</span>
                  <span className="text-white">{movie.cast.join(", ")}</span>
                </div>
              </div>

              <div className="mt-auto flex gap-4">
                <button
                  onClick={onBook}
                  className="group relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition-all hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2"><Play className="h-4 w-4 fill-black" /> Book Tickets</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-violet opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </button>
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} official trailer`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm text-white transition-colors hover:bg-white/10"
                >
                  Watch Trailer
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
