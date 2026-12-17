import { create } from "zustand";
import { Movie } from "@/data/movies";

export type Seat = {
  id: string;
  row: string;
  col: number;
  tier: "Standard" | "Premium" | "Club Royal";
  price: number;
};

type BookingState = {
  movie: Movie | null;
  date: string;
  time: string;
  selectedSeats: Seat[];
  snacks: Record<string, number>;
  setMovie: (movie: Movie) => void;
  setDate: (date: string) => void;
  setTime: (time: string) => void;
  toggleSeat: (seat: Seat) => void;
  toggleSnack: (snackId: string) => void;
  decrementSnack: (snackId: string) => void;
  reset: () => void;
};

export const useBooking = create<BookingState>((set) => ({
  movie: null,
  date: "Oct 28",
  time: "07:00 PM",
  selectedSeats: [],
  snacks: {},

  setMovie: (movie) => set({ movie }),
  setDate: (date) => set({ date }),
  setTime: (time) => set({ time }),

  toggleSeat: (seat) =>
    set((state) => {
      const exists = state.selectedSeats.find((s) => s.id === seat.id);
      if (exists) {
        return { selectedSeats: state.selectedSeats.filter((s) => s.id !== seat.id) };
      }
      if (state.selectedSeats.length >= 8) return state;
      return { selectedSeats: [...state.selectedSeats, seat] };
    }),

  toggleSnack: (snackId) =>
    set((state) => {
      const current = state.snacks[snackId] || 0;
      return { snacks: { ...state.snacks, [snackId]: current + 1 } };
    }),

  decrementSnack: (snackId) =>
    set((state) => {
      const current = state.snacks[snackId] || 0;
      if (current <= 1) {
        const next = { ...state.snacks };
        delete next[snackId];
        return { snacks: next };
      }
      return { snacks: { ...state.snacks, [snackId]: current - 1 } };
    }),

  reset: () =>
    set({
      movie: null,
      date: "Oct 28",
      time: "07:00 PM",
      selectedSeats: [],
      snacks: {},
    }),
}));
