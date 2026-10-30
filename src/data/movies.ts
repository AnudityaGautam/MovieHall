// src/data/movies.ts
export interface Movie {
  id: string;
  title: string;
  rating: number;
  genre: string;
  poster: string;
  synopsis: string;
  director: string;
  cast: string[];
  duration: string;
}

export const MOVIES: Movie[] = [
  // --- Indian Releases ---
  {
    id: "m1",
    title: "Main Vaapas Aaunga",
    rating: 8.2,
    genre: "Romance / Drama",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    synopsis: "A heartwarming tale of love and redemption set against the backdrop of modern India.",
    director: "Karan Johar",
    cast: ["Ranbir Kapoor", "Alia Bhatt"],
    duration: "2h 35m"
  },
  {
    id: "m2",
    title: "Dhurandhar: The Revenge",
    rating: 8.5,
    genre: "Action / Crime",
    poster: "https://image.tmdb.org/t/p/w500/r4w2Ps0QN9wzMHDepRoj4H7tAM.jpg",
    synopsis: "A gripping tale of rivalry, corruption, and a ruthless Major Iqbal closing in on the streets of Lyari.",
    director: "Aditya Dhar",
    cast: ["Ranveer Singh", "Sanjay Dutt"],
    duration: "2h 45m"
  },
  {
    id: "m3",
    title: "Border 2",
    rating: 6.8,
    genre: "War / Drama",
    poster: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    synopsis: "Three idealistic soldiers face grueling combat conditions during the 1971 Indo-Pak war.",
    director: "Anurag Singh",
    cast: ["Varun Dhawan", "Ahan Shetty"],
    duration: "3h 10m"
  },
  {
    id: "m4",
    title: "Ikkis",
    rating: 7.9,
    genre: "Biographical / War",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    synopsis: "The story of Arun Khetarpal, India's youngest Param Vir Chakra recipient, and his heroic sacrifice.",
    director: "Sriram Raghavan",
    cast: ["Agastya Nanda", "Dharmendra"],
    duration: "2h 20m"
  },
  {
    id: "m5",
    title: "Bohurupi: The Golden Daku",
    rating: 8.7,
    genre: "Action / Adventure",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    synopsis: "A mysterious dacoit known as the Golden Daku terrorizes the region, hiding a secret identity.",
    director: "Nandita Roy",
    cast: ["Shiboprosad Mukherjee", "Jisshu Sengupta"],
    duration: "2h 30m"
  },
  {
    id: "m6",
    title: "Ramayana: Part 1",
    rating: 8.8,
    genre: "Mythological / Epic",
    poster: "https://image.tmdb.org/t/p/w500/f3yZZw7zIsWo6m9xJStfjDauIZX.jpg",
    synopsis: "The epic tale of Lord Rama, his exile, and the beginning of his journey to rescue Sita from Ravana.",
    director: "Nitesh Tiwari",
    cast: ["Ranbir Kapoor", "Sai Pallavi", "Yash"],
    duration: "2h 50m"
  },
  {
    id: "m7",
    title: "King",
    rating: 8.0,
    genre: "Action / Thriller",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    synopsis: "A high-octane action thriller where a former assassin is pulled back into the underworld for one last job.",
    director: "Siddharth Anand",
    cast: ["Shah Rukh Khan", "Deepika Padukone"],
    duration: "2h 25m"
  },
  {
    id: "m8",
    title: "Toxic: A Fairytale for Grown-Ups",
    rating: 7.8,
    genre: "Gangster / Action",
    poster: "https://image.tmdb.org/t/p/w500/kj3t03ZS6BBVXgM4p1TPXy3QssI.jpg",
    synopsis: "Set in 1960s Goa, a gritty underworld power struggle emerges during the crumbling of Portuguese colonial rule.",
    director: "Geetu Mohandas",
    cast: ["Yash", "Kiara Advani"],
    duration: "2h 40m"
  },
  {
    id: "m9",
    title: "Peddi",
    rating: 7.5,
    genre: "Sports / Action",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    synopsis: "A rural athlete fights against all odds to represent his country in a global sporting event.",
    director: "Buchi Babu Sana",
    cast: ["Ram Charan", "Janhvi Kapoor"],
    duration: "2h 35m"
  },
  {
    id: "m10",
    title: "Jailer 2",
    rating: 8.2,
    genre: "Action / Comedy",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    synopsis: "Tiger Muthuvel Pandian is back in action, ready to unleash his unique brand of justice.",
    director: "Nelson Dilipkumar",
    cast: ["Rajinikanth", "Mohanlal"],
    duration: "2h 45m"
  },
  {
    id: "m11",
    title: "Drishyam 3: The Conclusion",
    rating: 8.1,
    genre: "Thriller / Crime",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    synopsis: "Georgekutty's past comes back to haunt him as the truth he buried years ago begins to surface.",
    director: "Jeethu Joseph",
    cast: ["Ajay Devgn", "Tabu"],
    duration: "2h 30m"
  },
  {
    id: "m12",
    title: "Maatrubhumi",
    rating: 7.9,
    genre: "War / Drama",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    synopsis: "A soldier's promise and a family's strength are tested in the crucible of war.",
    director: "Apoorva Lakhia",
    cast: ["Salman Khan", "Chitrangda Singh"],
    duration: "2h 50m"
  },
  {
    id: "m13",
    title: "Jana Nayagan",
    rating: 7.6,
    genre: "Action / Political",
    poster: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    synopsis: "A former police officer is drawn into a political conspiracy that threatens the very fabric of democracy.",
    director: "H. Vinoth",
    cast: ["Vijay", "Pooja Hegde"],
    duration: "2h 55m"
  },

  // --- US Releases ---
  {
    id: "m14",
    title: "Project Hail Mary",
    rating: 8.2,
    genre: "Sci-Fi / Adventure",
    poster: "https://image.tmdb.org/t/p/w500/yihdXomYb5kTeSivtFndMy5iDmf.jpg",
    synopsis: "A science teacher wakes up on a spaceship light years from home with no memory of who he is or how he got there, only to uncover a mission to save humanity.",
    director: "Phil Lord",
    cast: ["Ryan Gosling", "Sandra Hüller"],
    duration: "2h 15m"
  },
  {
    id: "m15",
    title: "The Super Mario Galaxy Movie",
    rating: 7.5,
    genre: "Animation / Adventure",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    synopsis: "Mario and Luigi travel across the stars to stop Bowser Jr. from freeing his father.",
    director: "Aaron Horvath",
    cast: ["Chris Pratt", "Anya Taylor-Joy"],
    duration: "1h 45m"
  },
  {
    id: "m16",
    title: "The Drama",
    rating: 7.0,
    genre: "RomCom / Drama",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    synopsis: "A happily engaged couple's wedding week is sent off the rails by an unexpected turn of events.",
    director: "Kristoffer Borgli",
    cast: ["Robert Pattinson", "Zendaya"],
    duration: "1h 55m"
  },
  {
    id: "m17",
    title: "The Bride",
    rating: 7.2,
    genre: "Horror",
    poster: "https://image.tmdb.org/t/p/w500/lV8YHwGkYZsm6EfIqnhaSz2avKt.jpg",
    synopsis: "A lonely Frankenstein travels to 1930s Chicago to ask a scientist to create a companion for him, leading to unforeseen consequences.",
    director: "Maggie Gyllenhaal",
    cast: ["Christian Bale", "Jessie Buckley"],
    duration: "2h 05m"
  },
  {
    id: "m18",
    title: "Ready or Not 2: Here I Come",
    rating: 6.9,
    genre: "Horror / Thriller",
    poster: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    synopsis: "Moments after surviving the Le Domas family, Grace must face a new nightmare with her estranged sister.",
    director: "Matt Bettinelli-Olpin",
    cast: ["Samara Weaving", "Kathryn Newton"],
    duration: "1h 50m"
  },
  {
    id: "m19",
    title: "The Mummy",
    rating: 6.5,
    genre: "Horror / Adventure",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    synopsis: "An ancient mummy is resurrected and unleashes a reign of terror on the modern world.",
    director: "Lee Cronin",
    cast: ["TBD"],
    duration: "2h 00m"
  },
  {
    id: "m20",
    title: "Michael",
    rating: 7.8,
    genre: "Biography / Drama",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    synopsis: "The cinematic portrayal of the life and legacy of Michael Jackson, beyond the music.",
    director: "Antoine Fuqua",
    cast: ["Jaafar Jackson", "Colman Domingo"],
    duration: "2h 30m"
  },
  {
    id: "m21",
    title: "In The Grey",
    rating: 7.1,
    genre: "Action / Thriller",
    poster: "https://image.tmdb.org/t/p/w500/kQik7Yfcs3O8dCBpIUGSdXOMOnQ.jpg",
    synopsis: "A covert team of elite operatives living in the shadows must complete their most dangerous mission yet.",
    director: "Guy Ritchie",
    cast: ["Henry Cavill", "Jake Gyllenhaal"],
    duration: "2h 10m"
  },
  {
    id: "m22",
    title: "Reminders of Him",
    rating: 7.4,
    genre: "Romance / Drama",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    synopsis: "A young mother returns to her hometown after a tragic mistake, hoping for a second chance.",
    director: "Vanessa Caswill",
    cast: ["Maika Monroe", "Tyriq Withers"],
    duration: "1h 55m"
  },
  {
    id: "m23",
    title: "They Will Kill You",
    rating: 6.8,
    genre: "Horror / Thriller",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    synopsis: "A young woman moves into a new apartment building, only to discover her neighbors have a deadly secret.",
    director: "Kirill Sokolov",
    cast: ["Zazie Beetz", "Patricia Arquette"],
    duration: "1h 40m"
  },
  {
    id: "m24",
    title: "4 Kids Walk Into a Bank",
    rating: 7.3,
    genre: "Comedy / Crime",
    poster: "https://image.tmdb.org/t/p/w500/lQXsh3LCs7NjLPMCkWvI0xV4r0I.jpg",
    synopsis: "A group of kids plot a heist to prevent a reformed criminal from returning to his old ways.",
    director: "Frankie Shaw",
    cast: ["Liam James", "Sarah Gadon"],
    duration: "1h 48m"
  },
  {
    id: "m25",
    title: "Animal Farm",
    rating: 7.6,
    genre: "Animation / Drama",
    poster: "https://image.tmdb.org/t/p/w500/oIxTLazUZ5imTidoCUQzAu52km4.jpg",
    synopsis: "A group of farm animals rise up against their owner, but their revolution turns into tyranny.",
    director: "Andy Serkis",
    cast: ["Seth Rogen", "Glenn Close"],
    duration: "2h 16m"
  },
];