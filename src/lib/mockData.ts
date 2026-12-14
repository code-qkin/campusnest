// src/lib/mockData.ts

export type ListingType = "Self-Con" | "1 Bedroom Flat" | "2 Bedroom Flat" | "3 Bedroom Flat" | "Student Share" | "Studio";

export interface ListingImages {
  exterior: string;
  kitchen: string;
  livingRoom?: string; 
  bedrooms: string[]; 
  toilets: string[];  
}

export interface Listing {
  id: string;
  title: string;
  location: string;
  price: number;
  type: ListingType;
  status: "Available" | "Taken" | "Fast Selling" | "New" | "Premium" | "Budget";
  description: string;
  amenities: string[];
  host: {
    name: string;
    avatar: string;
    verified: boolean;
  };
  images: ListingImages;
}

export const LISTINGS: Listing[] = [
  // --- 1. The Original Self-Con ---
  {
    id: "1",
    title: "Modern Self-Con",
    location: "Moremi Hall Area, Akoka",
    price: 350000,
    type: "Self-Con",
    status: "Available",
    description: "A compact, newly painted self-contained room. Tiled floors, personal kitchenette, and a very clean toilet. Perfect for a serious student.",
    amenities: ["Running Water", "Tiled Floor", "Wardrobe", "Security"],
    host: { name: "Tolu A.", avatar: "https://i.pravatar.cc/150?u=1", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556912173-3db996ea0667?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  },
  
  // --- 2. Luxury 1-Bedroom Flat ---
  {
    id: "2",
    title: "Luxury 1-Bedroom Flat",
    location: "FUTA South Gate",
    price: 600000,
    type: "1 Bedroom Flat",
    status: "Fast Selling",
    description: "Spacious flat with separate parlor. Features large kitchen cabinets and prepaid meter.",
    amenities: ["Separate Parlor", "Kitchen Cabinets", "Fenced", "Prepaid Meter"],
    host: { name: "David O.", avatar: "https://i.pravatar.cc/150?u=2", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800",
      livingRoom: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1588854337421-29a81191127c?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1616594039964-40891a909d99?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1620626012053-1c1670745800?auto=format&fit=crop&w=800"]
    }
  },

  // --- 3. Budget Share ---
  {
    id: "3",
    title: "Budget Student Share",
    location: "Oduduwa Street, Ife",
    price: 150000,
    type: "Student Share",
    status: "Available",
    description: "Bed space in a 2-man room. Shared kitchen and toilet cleaned weekly.",
    amenities: ["Shared Kitchen", "Cleaning Service", "Proximity to Campus"],
    host: { name: "Sarah K.", avatar: "https://i.pravatar.cc/150?u=3", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800"]
    }
  },

  // --- 4. Minimalist Studio ---
  {
    id: "4",
    title: "Minimalist Studio",
    location: "Yaba Tech Back Gate",
    price: 250000,
    type: "Studio",
    status: "Available",
    description: "Open plan studio with kitchenette. Perfect for art students or minimalists.",
    amenities: ["Open Plan", "Light", "Ventilation"],
    host: { name: "Emmanuel", avatar: "https://i.pravatar.cc/150?u=4", verified: false },
    images: {
      exterior: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  },

  // --- 5. New Build Self-Con ---
  {
    id: "5",
    title: "New Build Self-Con",
    location: "Unilag Road",
    price: 400000,
    type: "Self-Con",
    status: "New",
    description: "Brand new house. Never been lived in. POP ceiling and wardrobe.",
    amenities: ["POP Ceiling", "New House", "Water"],
    host: { name: "Chisom", avatar: "https://i.pravatar.cc/150?u=5", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1600596542815-27b88e31e976?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1588854337421-29a81191127c?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1620626012053-1c1670745800?auto=format&fit=crop&w=800"]
    }
  },

  // --- 6. Executive 1-Bed ---
  {
    id: "6",
    title: "Executive 1-Bed",
    location: "Alagbaka, Akure",
    price: 550000,
    type: "1 Bedroom Flat",
    status: "Available",
    description: "Executive standard. Tiled road, constant light area.",
    amenities: ["Tarred Road", "Security", "Stable Light"],
    host: { name: "Mr. Ojo", avatar: "https://i.pravatar.cc/150?u=6", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800",
      livingRoom: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556912173-3db996ea0667?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  },

  // --- 7. Ladies Lodge ---
  {
    id: "7",
    title: "Ladies Lodge",
    location: "OAU Road 7",
    price: 180000,
    type: "Student Share",
    status: "Taken",
    description: "Very safe lodge for female students. Gate locked at 10pm.",
    amenities: ["Female Only", "Security", "Water"],
    host: { name: "Mrs. Ade", avatar: "https://i.pravatar.cc/150?u=7", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1616594039964-40891a909d99?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800"]
    }
  },

  // --- 8. The BQ ---
  {
    id: "8",
    title: "The BQ",
    location: "Staff Quarters",
    price: 120000,
    type: "Self-Con",
    status: "Available",
    description: "Small BQ behind main house. Very quiet. Good for final year students.",
    amenities: ["Quiet", "Trees", "Security"],
    host: { name: "Dr. K", avatar: "https://i.pravatar.cc/150?u=8", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1599809275311-273a3a99399b?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  },

  // --- 9. Serviced Studio ---
  {
    id: "9",
    title: "Serviced Studio",
    location: "Lekki Phase 1 (Student)",
    price: 900000,
    type: "Studio",
    status: "Available",
    description: "Fully serviced. 24/7 light. AC installed.",
    amenities: ["AC", "Gym", "24/7 Power"],
    host: { name: "Agent Mike", avatar: "https://i.pravatar.cc/150?u=9", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556912173-3db996ea0667?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1620626012053-1c1670745800?auto=format&fit=crop&w=800"]
    }
  },

  // --- 10. The Loft ---
  {
    id: "10",
    title: "Creative Loft",
    location: "Yaba",
    price: 450000,
    type: "Studio",
    status: "Fast Selling",
    description: "High ceilings, industrial vibe. Great for creatives.",
    amenities: ["High Ceiling", "Industrial", "Internet"],
    host: { name: "Design Studio", avatar: "https://i.pravatar.cc/150?u=10", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  },

  // --- 11. 2-Bed Flat ---
  {
    id: "11",
    title: "Executive 2-Bedroom Flat",
    location: "Alagbaka Estate, Akure",
    price: 1200000,
    type: "2 Bedroom Flat",
    status: "Available",
    description: "Perfect for two friends or a small family. Features a massive living room, two ensuite bedrooms, and a guest toilet.",
    amenities: ["Ensuite Rooms", "Guest Toilet", "Parking"],
    host: { name: "Agent Mike", avatar: "https://i.pravatar.cc/150?u=201", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?auto=format&fit=crop&w=800",
      livingRoom: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&w=800",
      bedrooms: [
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800", 
        "https://images.unsplash.com/photo-1512918760532-3ea44e008ecf?auto=format&fit=crop&w=800"
      ],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  },

  // --- 12. 3-Bed Premium ---
  {
    id: "12",
    title: "Premium 3-Bedroom",
    location: "Yaba Tech GRA",
    price: 2500000,
    type: "3 Bedroom Flat",
    status: "Premium",
    description: "A luxury 3-bedroom apartment. All rooms ensuite. Huge living area.",
    amenities: ["All Ensuite", "Dining Area", "24/7 Power"],
    host: { name: "Mrs. Johnson", avatar: "https://i.pravatar.cc/150?u=301", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1600596542815-27b88e31e976?auto=format&fit=crop&w=800",
      livingRoom: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800",
      bedrooms: [
        "https://images.unsplash.com/photo-1616594039964-40891a909d99?auto=format&fit=crop&w=800",
        "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800",
        "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800"
      ],
      toilets: ["https://images.unsplash.com/photo-1620626012053-1c1670745800?auto=format&fit=crop&w=800"]
    }
  },

  // --- 13. Cheap Boys Quarters ---
  {
    id: "13",
    title: "Cheap BQ",
    location: "Bariga",
    price: 90000,
    type: "Self-Con",
    status: "Available",
    description: "Very manageable space for a student on a budget. Low cost.",
    amenities: ["Water", "Low Cost"],
    host: { name: "Mr. Lateef", avatar: "https://i.pravatar.cc/150?u=13", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556912173-3db996ea0667?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800"]
    }
  },

  // --- 14. Postgraduate Hall ---
  {
    id: "14",
    title: "PG Hall Suites",
    location: "Inside Campus, OAU",
    price: 300000,
    type: "Studio",
    status: "Taken",
    description: "Located inside campus. Very secure. For PGs only.",
    amenities: ["Campus WiFi", "Reading Room", "Quiet"],
    host: { name: "PG School", avatar: "https://i.pravatar.cc/150?u=14", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556912173-3db996ea0667?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  },

  // --- 15. The Hive Co-Living ---
  {
    id: "15",
    title: "The Hive Co-Living",
    location: "Yaba",
    price: 200000,
    type: "Student Share",
    status: "Available",
    description: "Modern co-living space with shared workspace. Generator fee included.",
    amenities: ["Workspace", "Generator", "Community"],
    host: { name: "Hive Mgmt", avatar: "https://i.pravatar.cc/150?u=15", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  },

  // --- 16. Riverside Lodge ---
  {
    id: "16",
    title: "Riverside Lodge",
    location: "Abule Oja",
    price: 220000,
    type: "Self-Con",
    status: "Available",
    description: "Close to the canal gate. Easy access to school. Water runs well.",
    amenities: ["Water", "Proximity"],
    host: { name: "Iya Ibeji", avatar: "https://i.pravatar.cc/150?u=16", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1616594039964-40891a909d99?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800"]
    }
  },

  // --- 17. Green House ---
  {
    id: "17",
    title: "Green House",
    location: "FUTA North Gate",
    price: 180000,
    type: "Self-Con",
    status: "Available",
    description: "Famous green painted house. Very popular with students. Secure.",
    amenities: ["Popular", "Secure", "Water"],
    host: { name: "Chairman", avatar: "https://i.pravatar.cc/150?u=17", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556912173-3db996ea0667?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  },

  // --- 18. The Bunker ---
  {
    id: "18",
    title: "The Bunker",
    location: "Ife Town",
    price: 80000,
    type: "Student Share",
    status: "Budget",
    description: "Cheapest room in town. 4 man room. Rugged student life.",
    amenities: ["Cheap", "Water"],
    host: { name: "Alumni", avatar: "https://i.pravatar.cc/150?u=18", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800"]
    }
  },

  // --- 19. Sunny Side ---
  {
    id: "19",
    title: "Sunny Side Apt",
    location: "Akure GRA",
    price: 700000,
    type: "2 Bedroom Flat",
    status: "Available",
    description: "Beautiful 2 bedroom in a serene environment. Good for focus.",
    amenities: ["Serene", "Tarred Road", "Modern"],
    host: { name: "Agent Tunde", avatar: "https://i.pravatar.cc/150?u=19", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800",
      livingRoom: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1556912173-3db996ea0667?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1616594039964-40891a909d99?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1620626012053-1c1670745800?auto=format&fit=crop&w=800"]
    }
  },

  // --- 20. Final Year Lodge ---
  {
    id: "20",
    title: "Final Year Lodge",
    location: "Akoka",
    price: 450000,
    type: "Self-Con",
    status: "Fast Selling",
    description: "The place where 5.0 CGPA students live. Very quiet. No noise policy.",
    amenities: ["Quiet", "No Noise", "Gen"],
    host: { name: "Prof", avatar: "https://i.pravatar.cc/150?u=20", verified: true },
    images: {
      exterior: "https://images.unsplash.com/photo-1600596542815-27b88e31e976?auto=format&fit=crop&w=800",
      kitchen: "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&w=800",
      bedrooms: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800"],
      toilets: ["https://images.unsplash.com/photo-1584622050111-993a426fbf0a?auto=format&fit=crop&w=800"]
    }
  }
];