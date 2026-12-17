export type SnackCategory = "beverages" | "food" | "combos";

export type Snack = {
  id: string;
  name: string;
  price: number;
  icon: string;
  image: string;
  desc: string;
  category: SnackCategory;
  badge?: string;
  serveInfo: string;
};

export const SNACKS: Snack[] = [
  {
    id: "b1",
    name: "Cyber Blue Fizz",
    price: 7,
    icon: "ðŸ¹",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    desc: "Chilled blue curacao, lime zest & sparkling botanical tonic",
    category: "beverages",
    badge: "Chilled",
    serveInfo: "400ml Â· Zero Proof",
  },
  {
    id: "b2",
    name: "Iced Caramel Espresso",
    price: 8,
    icon: "â˜•",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
    desc: "Double-shot arabica over crystal ice & salted caramel foam",
    category: "beverages",
    badge: "Barista",
    serveInfo: "350ml Â· Arabica",
  },
  {
    id: "b3",
    name: "Royal Berry Mojito",
    price: 9,
    icon: "ðŸ«",
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    desc: "Crushed blackberries, garden mint & sparkling elderflower",
    category: "beverages",
    badge: "Popular",
    serveInfo: "420ml Â· Craft",
  },
  {
    id: "b4",
    name: "Sparkling Yuzu Cooler",
    price: 7,
    icon: "ðŸ‹",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80",
    desc: "Japanese yuzu citrus infused with crushed ginger & mint",
    category: "beverages",
    serveInfo: "380ml Â· Refreshing",
  },

  {
    id: "s1",
    name: "Truffle Gold Popcorn",
    price: 12,
    icon: "ðŸ¿",
    image: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&w=800&q=80",
    desc: "Warm butterfly kernels, aged white cheddar & black truffle oil",
    category: "food",
    badge: "Best Seller",
    serveInfo: "Large Tub Â· Hot",
  },
  {
    id: "s2",
    name: "Loaded Peri-Peri Nachos",
    price: 14,
    icon: "ðŸ§€",
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=800&q=80",
    desc: "Stone-ground tortilla chips, warm queso, jalapeÃ±os & guacamole",
    category: "food",
    serveInfo: "Shareable Â· Spicy",
  },
  {
    id: "s3",
    name: "Artisan Slider Trio",
    price: 16,
    icon: "ðŸ”",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    desc: "Toasted brioche mini burgers with smoky chipotle glaze",
    category: "food",
    badge: "Chef's Pick",
    serveInfo: "3 Sliders Â· Hot",
  },
  {
    id: "s4",
    name: "Belgian Chocolate Bites",
    price: 6,
    icon: "ðŸ¬",
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
    desc: "70% dark Belgian chocolate truffles dusted with sea salt",
    category: "food",
    serveInfo: "8 Pieces Â· Sweet",
  },

  {
    id: "c1",
    name: "Club Royal Duo Combo",
    price: 24,
    icon: "ðŸ‘‘",
    image: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?auto=format&fit=crop&w=800&q=80",
    desc: "Large Truffle Gold Popcorn + any 2 Signature Beverages",
    category: "combos",
    badge: "Save $4",
    serveInfo: "For 2 Â· VIP Tray",
  },
  {
    id: "c2",
    name: "Date Night Lounge Box",
    price: 32,
    icon: "ðŸ¥‚",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    desc: "Peri-Peri Nachos + Artisan Sliders + 2 Royal Berry Mojitos",
    category: "combos",
    badge: "Best Value",
    serveInfo: "For 2 Â· Full Feast",
  },
];
