import { create } from "zustand";

export type Seat = {
  id: string;
  row: number;
  col: number;
  tier: "Standard" | "Premium" | "Club Royal";
  price: number;
};

type BookingState = {
  movie: any | null;
  date: string; // No longer null, has default
  time: string; // No longer null, has default
  selectedSeats: Seat[];
  snacks: Record<string, number>;
  setMovie: (movie: any) => void;
  setDate: (date: string) => void;
  setTime: (time: string) => void;
  toggleSeat: (seat: Seat) => void;
  toggleSnack: (snackId: string) => void;
  reset: () => void;
};

export const useBooking = create<BookingState>((set) => ({
  movie: null,
  date: "Oct 28", // Default Date
  time: "07:00 PM", // Default Time
  selectedSeats: [],
  snacks: {},
  
  setMovie: (movie) => set({ movie }),
  setDate: (date) => set({ date }),
  setTime: (time) => set({ time }),
  
  toggleSeat: (seat) =>
    set((state) => {
      const exists = state.selectedSeats.find((s) => s.id === seat.id);
      if (exists) return { selectedSeats: state.selectedSeats.filter((s) => s.id !== seat.id) };
      if (state.selectedSeats.length >= 8) return state; 
      return { selectedSeats: [...state.selectedSeats, seat] };
    }),
    
  toggleSnack: (snackId) =>
    set((state) => {
      const current = state.snacks[snackId] || 0;
      return { snacks: { ...state.snacks, [snackId]: current + 1 } };
    }),
    
  reset: () => set({ movie: null, date: "Oct 28", time: "07:00 PM", selectedSeats: [], snacks: {} }),
}));