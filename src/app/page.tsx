import Hero from "@/components/sections/Hero";
import NowShowing from "@/components/sections/NowShowing";
import BookingFlow from "@/components/sections/BookingFlow";
import Snacks from "@/components/sections/Snacks";
import Checkout from "@/components/sections/Checkout";

export default function Home() {
  return (
    <main className="grain relative w-full overflow-x-hidden bg-void">
      <Hero />
      <NowShowing />
      
      {/* The new cinematic flow */}
      <BookingFlow />
      
      <Snacks />
      <Checkout />
    </main>
  );
}