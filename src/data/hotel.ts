export const navigation = [
  { label: "Home", href: "/" },
  { label: "Rooms & suites", href: "/rooms" },
  { label: "Experiences", href: "/experiences" },
  { label: "Our story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const hotel = {
  name: "Aurelia",
  address: "GRA, Warri, Delta State",
  phoneDisplay: "+234 904 035 5802",
  phoneHref: "tel:+2349040355802",
  email: "stay@aureliahotel.ng",
};

/** Prefilled WhatsApp message for booking/enquiry calls to action. */
export const sampleWhatsAppMessage =
  "Hi, I saw the hotel sample website and I want one for my hotel.";

export const whatsappUrl = (message: string = sampleWhatsAppMessage) =>
  `https://wa.me/2349040355802?text=${encodeURIComponent(message)}`;

export const photos = {
  hero: "photo-1566073771259-6a8506099945",
  standard: "photo-1618773928121-c32242e63f39",
  deluxe: "photo-1582719478250-c89cae4dc85b",
  suite: "photo-1566665797739-1674de7a421a",
  dining: "https://images.pexels.com/photos/6496069/pexels-photo-6496069.jpeg?auto=compress&cs=tinysrgb",
  wellness: "photo-1540555700478-4be289fbecef",
  cta: "photo-1571896349842-33c89424de2d",
  stayCta: "photo-1551882547-ff40c63fe5fa",
  footerBand: "photo-1542314831-068cd1dbfeeb",
  about: "photo-1590490360182-c33d57733427",
  local: "https://images.pexels.com/photos/8425407/pexels-photo-8425407.jpeg?auto=compress&cs=tinysrgb",
  galleryPool: "photo-1584132967334-10e028bd69f7",
  galleryDining: "photo-1517248135467-4c7edcad34c4",
};

export const rooms = [
  { id: "standard", name: "Standard Room", tagline: "COMFORTABLE AND GOOD VALUE", rate: 45000, capacity: 2, image: photos.standard, imageAlt: "An airy hotel bedroom with crisp white linens and a generous upholstered bed", details: "32 m² · Queen bed · Work desk", description: "A comfortable room for work trips and short stays in Warri, with a queen bed, work desk, air conditioning and breakfast included in the rate.", amenities: ["Breakfast included", "Queen-size bed", "Air conditioning", "Work desk", "Walk-in shower", "Coffee and tea station", "Free Wi-Fi", "24/7 power"] },
  { id: "deluxe", name: "Deluxe Room", tagline: "MORE SPACE TO UNWIND", rate: 75000, capacity: 2, image: photos.deluxe, imageAlt: "A spacious light-filled hotel room with white bedding and comfortable seating", details: "45 m² · King bed · Sitting area", description: "Extra space to relax or work, with a king bed, sitting area, balcony and a deep soaking bath. Breakfast is included in the rate.", amenities: ["Breakfast included", "King-size bed", "Separate sitting area", "Balcony", "Deep soaking bath", "Coffee and tea station", "Free Wi-Fi", "24/7 power"] },
  { id: "executive-suite", name: "Executive Suite", tagline: "SPACE FOR THE WHOLE FAMILY", rate: 120000, capacity: 4, image: photos.suite, imageAlt: "A bright and spacious hotel bedroom with white linens and warm wood finishes", details: "86 m² · Two bedrooms · Separate living room", description: "Two bedrooms and a separate living room for families or longer stays, with two bathrooms and breakfast included for guests staying in the suite.", amenities: ["Breakfast included", "Two bedrooms", "Separate living room", "Two bathrooms", "Dining area", "Coffee and tea station", "Free Wi-Fi", "24/7 power"] },
] as const;

export type Room = (typeof rooms)[number];

export const experiences = [
  { icon: "dining", shortLabel: "Restaurant & breakfast", title: "Restaurant & breakfast", description: "Breakfast included with every room, plus lunch and dinner at the hotel restaurant.", image: photos.dining, alt: "Guests sharing dinner and wine at a restaurant table", detail: "Start the day with the included breakfast, then come back for Nigerian and continental lunch and dinner without leaving the hotel.", note: "Breakfast included · Lunch & dinner served daily" },
  { icon: "wellness", shortLabel: "Pool & relaxation", title: "Pool & relaxation", description: "A quiet pool and calm corners to unwind after a busy day in Warri.", image: photos.wellness, alt: "Fresh spa towels, a candle, and flowers beside a bottle of lotion", detail: "Take a swim, book a treatment, or simply find a comfortable spot to rest between meetings, events and family visits.", note: "Swimming pool · Treatments by appointment" },
  { icon: "local", shortLabel: "Around Warri", title: "Getting around Warri", description: "Airport pickup and local trips arranged at reception, with secure parking on site.", image: photos.local, alt: "A driver in a suit at the wheel of a luxury car for a trip around Warri", detail: "Share your arrival details on WhatsApp and reception can arrange airport pickup or a car for trips around Warri and Effurun.", note: "Airport pickup on request · Secure parking" },
] as const;

export const amenities = [
  { icon: "power", title: "24/7 power", description: "Generator and inverter backup, so your room stays cool all night." },
  { icon: "wifi", title: "Free Wi-Fi", description: "Fast Wi-Fi in every room for work calls and streaming." },
  { icon: "parking", title: "Secure parking", description: "Gated, guarded parking inside the hotel compound." },
  { icon: "dining", title: "Restaurant & breakfast", description: "Breakfast included in every rate; lunch and dinner served daily." },
  { icon: "laundry", title: "Laundry service", description: "Same-day laundry and pressing available on request." },
  { icon: "airport", title: "Airport pickup", description: "Pickup arranged on request — share your flight details on WhatsApp." },
] as const;

export const formatMoney = (amount: number) => new Intl.NumberFormat("en-NG", {
  style: "currency", currency: "NGN", maximumFractionDigits: 0,
}).format(amount);
