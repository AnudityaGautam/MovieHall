export type SeatData = {
  id: string;
  row: number;
  col: number;
  x: number;
  z: number;
  tier: "standard" | "premium" | "recliner";
  occupied: boolean;
};

export function generateSeats(): SeatData[] {
  const seats: SeatData[] = [];
  const rows = 10;
  const cols = 14;
  
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (c === 3 || c === 10) continue; 
      
      seats.push({
        id: `R${r + 1}-S${c + 1}`,
        row: r + 1,
        col: c + 1,
        x: (c - cols / 2) * 1.2,
        z: r * 1.5 - 2,
        tier: r > 7 ? "premium" : "standard",
        occupied: Math.random() > 0.85,
      });
    }
  }
  return seats;
}
