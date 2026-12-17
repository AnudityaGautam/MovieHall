"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useBooking } from "@/store/booking";
import { Star, Ticket, Clock, Search, Film, Check, ChevronLeft, ChevronRight, Info } from "lucide-react";
import MovieModal from "@/components/ui/MovieModal";
import { MOVIES, Movie } from "@/data/movies";

const GENRE_FILTERS = ["All", "Action", "Drama", "Thriller", "Comedy", "Sci-Fi", "Horror", "Romance"];

export default function NowShowing() {
  const activeMovie = useBooking((s) => s.movie);
  const setMovie = useBooking((s) => s.setMovie);

  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [modalMovie, setModalMovie] = useState<Movie | null>(null);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [query, setQuery] = useState("");

  const featuredMovie = activeMovie ?? MOVIES[featuredIndex];

  const filteredMovies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOVIES.filter((m) => {
      const matchesGenre =
        selectedGenre === "All" || m.genre.toLowerCase().includes(selectedGenre.toLowerCase());
      const matchesQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.genre.toLowerCase().includes(q) ||
        m.cast.some((c) => c.toLowerCase().includes(q));
      return matchesGenre && matchesQuery;
    });
  }, [selectedGenre, query]);

  const handleBookMovie = (movieToBook: Movie) => {
    setMovie(movieToBook);
    setModalMovie(null);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  const cycleFeatured = (dir: -1 | 1) => {
    const nextIdx = (featuredIndex + dir + MOVIES.length) % MOVIES.length;
    setFeaturedIndex(nextIdx);
    setMovie(MOVIES[nextIdx]);
  };

  return (
    <>
      <section id="now-showing" className="relative min-h-screen bg-void py-24 px-6 md:px-12">
        <div className="relative max-w-7xl mx-auto z-10">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-neon-cyan text-xs font-mono tracking-[0.35em] uppercase mb-2">
                Curated Cinema Experience
              </p>
              <h2 className="text-4xl md:text-5xl font-light text-white uppercase tracking-widest">
                Now Showing
              </h2>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, genre, cast..."
                className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-white/40 focus:border-neon-cyan focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="relative mb-14 overflow-hidden rounded-3xl border border-white/15 bg-[#0c0f17] shadow-[0_20px_70px_rgba(0,0,0,0.7)]">
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25 blur-2xl scale-110"
              style={{ backgroundImage: `url(${featuredMovie.poster})` }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06080e] via-[#06080e]/85 to-[#06080e]/60" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 p-6 md:p-10 items-center">
              <div className="relative mx-auto md:mx-0 aspect-[2/3] w-48 md:w-60 overflow-hidden rounded-2xl border border-white/20 shadow-[0_0_40px_rgba(0,229,255,0.2)]">
                <img
                  src={featuredMovie.poster}
                  alt={featuredMovie.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-3 left-3 rounded-full bg-black/75 border border-neon-cyan/40 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-neon-cyan backdrop-blur-sm">
                  Featured
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-neon-cyan/15 border border-neon-cyan/30 px-3 py-1 text-neon-cyan">
                    <Star className="h-3.5 w-3.5 fill-neon-cyan" /> {featuredMovie.rating}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-white/80">
                    <Clock className="h-3.5 w-3.5 text-[#D4AF37]" /> {featuredMovie.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-white/80">
                    <Film className="h-3.5 w-3.5 text-neon-violet" /> {featuredMovie.genre}
                  </span>
                </div>

                <h3 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-3">
                  {featuredMovie.title}
                </h3>

                <p className="max-w-2xl text-sm md:text-base leading-relaxed text-white/75 mb-5">
                  {featuredMovie.synopsis}
                </p>

                <div className="mb-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/60">
                  <span>
                    <strong className="font-mono uppercase tracking-wider text-white/40 mr-2">Director</strong>
                    <span className="text-white">{featuredMovie.director}</span>
                  </span>
                  <span>
                    <strong className="font-mono uppercase tracking-wider text-white/40 mr-2">Cast</strong>
                    <span className="text-white">{featuredMovie.cast.join(", ")}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => handleBookMovie(featuredMovie)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-cyan to-[#00b8d4] px-7 py-3.5 text-sm font-bold text-black shadow-[0_0_25px_rgba(0,229,255,0.35)] transition-transform hover:scale-105"
                  >
                    <Ticket className="h-4 w-4" /> Book This Movie
                  </button>
                  <button
                    onClick={() => setModalMovie(featuredMovie)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                  >
                    <Info className="h-4 w-4" /> More Details
                  </button>

                  <div className="ml-auto flex items-center gap-2">
                    <button
                      onClick={() => cycleFeatured(-1)}
                      aria-label="Previous movie"
                      className="rounded-full border border-white/15 bg-white/5 p-2.5 text-white/70 hover:bg-white/15 hover:text-white transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => cycleFeatured(1)}
                      aria-label="Next movie"
                      className="rounded-full border border-white/15 bg-white/5 p-2.5 text-white/70 hover:bg-white/15 hover:text-white transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-2">
            {GENRE_FILTERS.map((genre) => {
              const active = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`rounded-full px-4 py-1.5 text-xs font-mono tracking-wider uppercase transition-all ${
                    active
                      ? "bg-neon-cyan text-black font-bold shadow-[0_0_20px_rgba(0,229,255,0.35)]"
                      : "border border-white/10 bg-white/5 text-white/65 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>

          {filteredMovies.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center text-white/60">
              No movies match &ldquo;{query}&rdquo; in {selectedGenre}.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {filteredMovies.map((movie, i) => {
                const isSelected = featuredMovie.id === movie.id;
                return (
                  <motion.div
                    key={movie.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.35, delay: (i % 5) * 0.05 }}
                    onClick={() => {
                      setMovie(movie);
                      setModalMovie(movie);
                    }}
                    className={`group relative aspect-[2/3] w-full cursor-pointer overflow-hidden rounded-2xl border bg-surface transition-all duration-300 hover:-translate-y-1.5 ${
                      isSelected
                        ? "border-neon-cyan shadow-[0_0_30px_rgba(0,229,255,0.35)]"
                        : "border-white/10 hover:border-white/30 hover:shadow-[0_12px_30px_rgba(0,0,0,0.6)]"
                    }`}
                  >
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-85 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

                    {isSelected && (
                      <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-neon-cyan px-2.5 py-1 text-[10px] font-mono font-bold text-black">
                        <Check className="h-3 w-3" /> SELECTED
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 w-full p-4">
                      <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-mono text-neon-cyan uppercase">
                        <Star className="h-3 w-3 fill-neon-cyan" /> {movie.rating}
                        <span className="text-white/40">|</span>
                        <span className="truncate">{movie.genre}</span>
                      </div>
                      <h3 className="text-base font-medium leading-tight text-white line-clamp-2">
                        {movie.title}
                      </h3>

                      <div className="mt-2.5 flex items-center gap-1.5 text-xs font-bold text-neon-cyan opacity-0 transition-all duration-200 group-hover:opacity-100">
                        <Ticket className="h-3.5 w-3.5" /> SELECT &amp; BOOK
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <MovieModal
        movie={modalMovie}
        onClose={() => setModalMovie(null)}
        onBook={() => modalMovie && handleBookMovie(modalMovie)}
      />
    </>
  );
}
