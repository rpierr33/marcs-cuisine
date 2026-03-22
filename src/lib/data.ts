// Static data for Marc's Cuisine — used across all pages

export interface MenuItem {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  imageUrl: string;
  available: boolean;
  featured: boolean;
  sides?: SideOption[];
  sauces?: string[];
}

export interface SideOption {
  name: string;
  price: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
  selectedSides: { name: string; price: number }[];
  selectedSauce: string;
  specialInstructions: string;
}

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  imageUrl: string;
  capacity: number;
  isFeatured: boolean;
  isPast: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
  rating: number;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
}

export const restaurantInfo = {
  name: "Marc's Cuisine",
  tagline: "The Art of Haitian Fine Dining",
  cuisine: "Caribbean Food",
  address: "1201 NE 38th St, Oakland Park, FL 33334",
  phone: "(954) 990-4360",
  email: "info@marcscuisine.com",
  hours: {
    "Tue–Thu": "5pm–10pm",
    "Fri–Sat": "5pm–11pm",
    "Sun": "12pm–9pm",
    "Mon": "Closed",
  },
  social: {
    instagram: "https://instagram.com/Marcs_Cuisine",
    tiktok: "https://tiktok.com/@Marcs_Cuisine",
    facebook: "https://facebook.com/marcscuisine",
  },
};

export const sideOptions: SideOption[] = [
  { name: "Diri Djon Djon (Black Mushroom Rice)", price: 6 },
  { name: "Bannann Peze (Fried Plantains)", price: 5 },
  { name: "Maïs Moulin (Cornmeal)", price: 5 },
  { name: "White Rice", price: 4 },
  { name: "Pikliz", price: 4 },
  { name: "Side Salad", price: 5 },
];

export const sauceOptions = [
  "House Pepper Vinaigrette",
  "Tamarind Dipping Sauce",
  "Creole Tomato Sauce",
  "Citrus Dipping Sauce",
  "Marinara",
  "Ranch",
  "No Sauce",
];

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Griot",
    category: "Entrées",
    description: "Slow-marinated pork shoulder, twice-fried to a crisp mahogany crust, served with pikliz — the fiery pickled cabbage slaw that is the soul of Haitian street food, elevated here with a house pepper vinaigrette.",
    price: 32,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2025/05/Haitian-Griot-Savory-Thoughts-3.jpg",
    available: true,
    featured: true,
  },
  {
    id: 2,
    name: "Poulet en Sauce",
    category: "Entrées",
    description: "Free-range chicken braised low and slow in a deeply aromatic sofrito of Scotch bonnet, thyme, and clove. The sauce is built over hours, yielding a velvety, perfumed richness.",
    price: 28,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2023/05/Poulet-En-Sauce-1-SAVORY-THOUGHTS.jpg",
    available: true,
    featured: true,
  },
  {
    id: 3,
    name: "Joumou Soup",
    category: "Appetizers",
    description: "Haiti's national independence soup — a luxurious, saffron-gold squash broth laden with tender beef, root vegetables, and pasta. Served every January 1st since 1804, now available year-round at Marc's.",
    price: 16,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2020/12/overhead-view-of-soup-joumou-and-red-and-white-cloth-on-cutting-board.jpg",
    available: true,
    featured: false,
  },
  {
    id: 4,
    name: "Diri Djon Djon",
    category: "Sides",
    description: "Black mushroom rice, a Haitian delicacy prized for its earthy, ink-dark color and deeply savory, umami-rich perfume. Simmered with lima beans and a touch of butter.",
    price: 12,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2023/12/HAITIAN-BLACK-RICE-Savory-Thoughts-4.jpg",
    available: true,
    featured: false,
  },
  {
    id: 5,
    name: "Lambi en Sauce",
    category: "Entrées",
    description: "Conch slow-braised in a Creole tomato-herb sauce with caramelized shallots and a hit of Scotch bonnet. Tender, briny, and hauntingly fragrant.",
    price: 38,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2021/08/Flavorful-Haitian-Lambi.jpg",
    available: true,
    featured: false,
  },
  {
    id: 6,
    name: "Tassot de Boeuf",
    category: "Entrées",
    description: "Beef that has been marinated in sour orange and spice, then fried until deeply caramelized and served with fried plantains and a bright citrus dipping sauce.",
    price: 34,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2022/02/Haitian-Tasso-Savory-Thoughts-14.jpg",
    available: true,
    featured: true,
  },
  {
    id: 7,
    name: "Maïs Moulin",
    category: "Sides",
    description: "Stone-ground cornmeal slow-cooked into a silky, savory porridge — Haiti's answer to polenta — finished with kidney beans and coconut milk for a hint of sweetness.",
    price: 10,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2024/02/Mais-Moulin-Haitian-Syle-Creamy-Polenta-Recipe-Savory-Thoughts-5.jpg",
    available: true,
    featured: false,
  },
  {
    id: 8,
    name: "Pikliz",
    category: "Appetizers",
    description: "House-fermented Scotch bonnet, cabbage, and carrot slaw dressed in spiced vinegar. A Marc's staple, served with crispy tostones.",
    price: 8,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2025/05/Haitian-Pikliz-Savory-Thoughts-4.jpg",
    available: true,
    featured: false,
  },
  {
    id: 9,
    name: "Bannann Peze",
    category: "Sides",
    description: "Twice-fried green plantain planks — pressed flat, fried golden, salted with fleur de sel. Simple perfection.",
    price: 9,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2024/06/Haitian-Fried-Plantains-with-steamed-cabbage.jpg",
    available: true,
    featured: false,
  },
  {
    id: 10,
    name: "Akra",
    category: "Appetizers",
    description: "Crispy malanga fritters, laced with scallion and Scotch bonnet, fried to a shatteringly thin crust. Served with a tamarind dipping sauce.",
    price: 14,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2021/07/Haitian-Akra-Accra-Recipe-Savory-Thoughts-8.jpg",
    available: true,
    featured: false,
  },
  {
    id: 11,
    name: "Pain Patate",
    category: "Desserts",
    description: "Sweet potato pudding cake, spiced with cinnamon, nutmeg, and vanilla, baked until set and served warm with a coconut cream drizzle.",
    price: 11,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2023/12/Pain-Patate-Savory-Thoughts-5.jpg",
    available: true,
    featured: false,
  },
  {
    id: 12,
    name: "Kremas",
    category: "Drinks",
    description: "Haiti's beloved coconut cream liqueur, blended in-house with sweetened condensed milk, rum, cinnamon, star anise, and lime zest. Served chilled over a single large ice cube.",
    price: 14,
    imageUrl: "https://www.savorythoughts.com/wp-content/uploads/2021/12/Haitian-Kremas-A-Savory-Thoughts.jpg",
    available: true,
    featured: false,
  },
];

export const events: Event[] = [
  {
    id: 1,
    title: "Haitian Independence Gala",
    description: "Celebrate Haitian independence with a five-course tasting menu featuring the most iconic dishes of the revolution era, reimagined by Chef Marc. Live kompa music, rum tastings, and a midnight Joumou Soup toast.",
    date: "January 1, 2025",
    time: "7:00 PM",
    imageUrl: "/images/dining-couple.png",
    capacity: 120,
    isFeatured: true,
    isPast: true,
  },
  {
    id: 2,
    title: "Caribbean Jazz Night",
    description: "An evening of world-class jazz featuring Caribbean-influenced musicians. Enjoy handcrafted cocktails and small plates in our intimate lounge setting. Featured performer: The Ayiti Ensemble.",
    date: "April 21, 2026",
    time: "8:00 PM",
    imageUrl: "/images/live-music.jpg",
    capacity: 80,
    isFeatured: true,
    isPast: false,
  },
  {
    id: 3,
    title: "Chef's Table: Roots & Routes",
    description: "A ten-seat, seven-course journey through the origins of Haitian cuisine. Chef Marc traces each dish from its African, Taino, and French roots to the modern plate. Wine pairings included.",
    date: "May 6, 2026",
    time: "7:30 PM",
    imageUrl: "/images/food-spread.jpg",
    capacity: 10,
    isFeatured: false,
    isPast: false,
  },
  {
    id: 4,
    title: "Carnival Dinner Experience",
    description: "A vibrant celebration of Carnival season with a prix-fixe menu, live rara music, and masquerade-inspired décor. Dress code: festive elegance.",
    date: "February 15, 2025",
    time: "6:30 PM",
    imageUrl: "/images/bar-interior.jpg",
    capacity: 100,
    isFeatured: false,
    isPast: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: "The griot alone is worth the trip. Perfectly fried, the pikliz has exactly the right amount of fire. This is the best Haitian food I've had outside of my mother's kitchen.",
    author: "Nadège P.",
    location: "Miami",
    rating: 5,
  },
  {
    quote: "We held our corporate dinner here and the staff was impeccable. The Chef's Table experience is unlike anything in the city.",
    author: "David Chen",
    location: "Miami",
    rating: 5,
  },
  {
    quote: "Joumou soup that made me cry. Marc's is doing something really important — preserving Haitian food culture at the highest level.",
    author: "Fabienne L.",
    location: "Fort Lauderdale",
    rating: 5,
  },
];

export const services: Service[] = [
  {
    title: "Private Dining",
    description: "Host an intimate gathering in our elegantly appointed private dining room. Customized menus, dedicated service, and an atmosphere of refined exclusivity for up to 24 guests.",
    icon: "🏛",
    imageUrl: "/images/bar-interior.jpg",
  },
  {
    title: "Catering & Events",
    description: "Bring the Marc's Cuisine experience to your venue. Our catering team delivers the same exacting standards — from intimate home dinners to grand corporate galas of 300+.",
    icon: "🍽",
    imageUrl: "/images/food-spread.jpg",
  },
  {
    title: "Chef's Table Experience",
    description: "A ten-seat, multi-course journey guided by Chef Marc himself. Watch each dish come to life, hear its story, and taste the soul of Haiti in an unforgettable evening.",
    icon: "👨‍🍳",
    imageUrl: "/images/dining-couple.png",
  },
  {
    title: "Corporate Lunches",
    description: "Elevate your corporate dining with bespoke lunch menus, efficient service, and a space that impresses clients and colleagues alike. Packages starting from $45 per person.",
    icon: "💼",
    imageUrl: "/images/bar-interior-2.jpg",
  },
];

// Dummy orders for admin dashboard
export interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  fulfillmentType: "delivery" | "pickup";
  items: { name: string; quantity: number; price: number }[];
  subtotal: number;
  tax: number;
  tip: number;
  total: number;
  status: "pending" | "confirmed" | "preparing" | "ready" | "delivered" | "cancelled";
  specialInstructions: string;
  createdAt: string;
}

export interface Inquiry {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  preferredDate: string;
  status: "new" | "in_review" | "responded" | "closed";
  adminNotes: string;
  createdAt: string;
}

export const dummyOrders: Order[] = [
  {
    id: 1001,
    customerName: "Marie Duvalier",
    customerEmail: "marie.d@email.com",
    customerPhone: "(305) 555-0101",
    address: "456 Ocean Dr, Miami, FL",
    fulfillmentType: "delivery",
    items: [
      { name: "Griot", quantity: 2, price: 32 },
      { name: "Diri Djon Djon", quantity: 2, price: 12 },
      { name: "Kremas", quantity: 2, price: 14 },
    ],
    subtotal: 116,
    tax: 9.86,
    tip: 23.2,
    total: 149.06,
    status: "pending",
    specialInstructions: "Extra pikliz on the side please",
    createdAt: "2026-03-22T18:30:00Z",
  },
  {
    id: 1002,
    customerName: "Jean-Pierre Estimé",
    customerEmail: "jpestime@email.com",
    customerPhone: "(305) 555-0102",
    address: "",
    fulfillmentType: "pickup",
    items: [
      { name: "Lambi en Sauce", quantity: 1, price: 38 },
      { name: "Joumou Soup", quantity: 1, price: 16 },
    ],
    subtotal: 54,
    tax: 4.59,
    tip: 10.8,
    total: 69.39,
    status: "pending",
    specialInstructions: "",
    createdAt: "2026-03-22T17:15:00Z",
  },
  {
    id: 1003,
    customerName: "Claudette Fils",
    customerEmail: "cfils@email.com",
    customerPhone: "(954) 555-0103",
    address: "789 Biscayne Blvd, Miami, FL",
    fulfillmentType: "delivery",
    items: [
      { name: "Poulet en Sauce", quantity: 2, price: 28 },
      { name: "Bannann Peze", quantity: 1, price: 9 },
      { name: "Pain Patate", quantity: 2, price: 11 },
    ],
    subtotal: 87,
    tax: 7.4,
    tip: 17.4,
    total: 111.8,
    status: "confirmed",
    specialInstructions: "No Scotch bonnet in the chicken please — mild",
    createdAt: "2026-03-21T19:45:00Z",
  },
  {
    id: 1004,
    customerName: "Robert Aristide",
    customerEmail: "raristide@email.com",
    customerPhone: "(305) 555-0104",
    address: "",
    fulfillmentType: "pickup",
    items: [
      { name: "Tassot de Boeuf", quantity: 1, price: 34 },
      { name: "Akra", quantity: 1, price: 14 },
    ],
    subtotal: 48,
    tax: 4.08,
    tip: 9.6,
    total: 61.68,
    status: "confirmed",
    specialInstructions: "",
    createdAt: "2026-03-21T18:00:00Z",
  },
  {
    id: 1005,
    customerName: "Yolande Chéry",
    customerEmail: "ychery@email.com",
    customerPhone: "(786) 555-0105",
    address: "321 Collins Ave, Miami Beach, FL",
    fulfillmentType: "delivery",
    items: [
      { name: "Griot", quantity: 3, price: 32 },
      { name: "Maïs Moulin", quantity: 2, price: 10 },
      { name: "Pikliz", quantity: 1, price: 8 },
    ],
    subtotal: 124,
    tax: 10.54,
    tip: 24.8,
    total: 159.34,
    status: "preparing",
    specialInstructions: "Family dinner — please include extra napkins",
    createdAt: "2026-03-20T20:30:00Z",
  },
  {
    id: 1006,
    customerName: "Patrick Saint-Louis",
    customerEmail: "pstlouis@email.com",
    customerPhone: "(305) 555-0106",
    address: "",
    fulfillmentType: "pickup",
    items: [
      { name: "Lambi en Sauce", quantity: 2, price: 38 },
      { name: "Diri Djon Djon", quantity: 2, price: 12 },
    ],
    subtotal: 100,
    tax: 8.5,
    tip: 20,
    total: 128.5,
    status: "preparing",
    specialInstructions: "",
    createdAt: "2026-03-20T19:00:00Z",
  },
  {
    id: 1007,
    customerName: "Michèle Beaumont",
    customerEmail: "mbeaumont@email.com",
    customerPhone: "(954) 555-0107",
    address: "555 Las Olas Blvd, Fort Lauderdale, FL",
    fulfillmentType: "delivery",
    items: [
      { name: "Poulet en Sauce", quantity: 1, price: 28 },
      { name: "Joumou Soup", quantity: 1, price: 16 },
      { name: "Kremas", quantity: 1, price: 14 },
    ],
    subtotal: 58,
    tax: 4.93,
    tip: 11.6,
    total: 74.53,
    status: "delivered",
    specialInstructions: "",
    createdAt: "2026-03-19T18:45:00Z",
  },
  {
    id: 1008,
    customerName: "André Toussaint",
    customerEmail: "atoussaint@email.com",
    customerPhone: "(305) 555-0108",
    address: "890 NW 2nd Ave, Miami, FL",
    fulfillmentType: "delivery",
    items: [
      { name: "Tassot de Boeuf", quantity: 2, price: 34 },
    ],
    subtotal: 68,
    tax: 5.78,
    tip: 0,
    total: 73.78,
    status: "cancelled",
    specialInstructions: "Cancel — ordered by mistake",
    createdAt: "2026-03-19T17:00:00Z",
  },
];

export const dummyInquiries: Inquiry[] = [
  {
    id: 1,
    name: "Sophie Laurent",
    email: "sophie.l@email.com",
    phone: "(305) 555-0201",
    subject: "Reservation",
    message: "I'd like to reserve a table for 6 this Saturday evening around 7:30 PM. Is the private dining room available?",
    preferredDate: "2026-03-28",
    status: "new",
    adminNotes: "",
    createdAt: "2026-03-22T10:00:00Z",
  },
  {
    id: 2,
    name: "Marcus Williams",
    email: "mwilliams@corp.com",
    phone: "(786) 555-0202",
    subject: "Private Event",
    message: "We're planning a corporate holiday party for 50 people in December. Can you accommodate us with a custom menu? Budget is approximately $5,000.",
    preferredDate: "2026-12-15",
    status: "new",
    adminNotes: "",
    createdAt: "2026-03-21T14:30:00Z",
  },
  {
    id: 3,
    name: "Nadine Beauvais",
    email: "nadine.b@email.com",
    phone: "(954) 555-0203",
    subject: "Catering",
    message: "I'm getting married in June and would love Marc's Cuisine to cater the rehearsal dinner. 30 guests, Haitian menu, at our home in Coral Gables.",
    preferredDate: "2026-06-20",
    status: "in_review",
    adminNotes: "Reached out for more details on venue setup. Waiting for floor plan.",
    createdAt: "2026-03-18T09:15:00Z",
  },
  {
    id: 4,
    name: "James Petit-Frère",
    email: "jpf@email.com",
    phone: "(305) 555-0204",
    subject: "General Inquiry",
    message: "Do you offer gift cards? I'd like to purchase one for my parents' anniversary.",
    preferredDate: "",
    status: "in_review",
    adminNotes: "Gift card program launching next month — follow up.",
    createdAt: "2026-03-17T16:00:00Z",
  },
  {
    id: 5,
    name: "Carla Desrosiers",
    email: "carla.d@email.com",
    phone: "(786) 555-0205",
    subject: "Reservation",
    message: "Party of 4 for Valentine's Day dinner. Any special menu that evening?",
    preferredDate: "2026-02-14",
    status: "responded",
    adminNotes: "Sent Valentine's menu PDF. Confirmed reservation.",
    createdAt: "2026-02-01T11:00:00Z",
  },
  {
    id: 6,
    name: "Emmanuel Joseph",
    email: "ejoseph@email.com",
    phone: "(954) 555-0206",
    subject: "Catering",
    message: "Thank you for the amazing catering at our event last weekend. The griot was the talk of the party!",
    preferredDate: "",
    status: "closed",
    adminNotes: "Positive feedback — ask for Google review.",
    createdAt: "2026-01-15T08:30:00Z",
  },
];
