import Hero from "@/components/sections/Hero";
import NowShowing from "@/components/sections/NowShowing";
import BookingFlow from "@/components/sections/BookingFlow";
import Snacks from "@/components/sections/Snacks";
import Checkout from "@/components/sections/Checkout";
import Navbar from "@/components/ui/Navbar";

export default function Home() {
  return (
    <main className="grain relative w-full overflow-x-hidden bg-void">
      <Navbar />
      <Hero />
      <NowShowing />
      <BookingFlow />
      <Snacks />
      <Checkout />
    </main>
  );
}
