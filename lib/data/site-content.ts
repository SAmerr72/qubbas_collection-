import { Collection, NotificationItem, Product } from "@/lib/types";

export const navLinks = ["Home", "Shop", "Collections", "New Arrivals", "About", "Contact"];

export const products: Product[] = [
  {
    id: "royal-ember-gown",
    name: "Royal Ember Gown",
    category: "Evening Wear",
    collection: "Royal Elegance",
    description: "Structured couture gown with pearl drape detailing.",
    price: 1290,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Gold"],
  },
  {
    id: "desert-silk-abaya",
    name: "Desert Silk Abaya",
    category: "Abayas",
    collection: "Desert Bloom",
    description: "Flowing abaya in satin silk with couture cuffs.",
    price: 940,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Beige", "Emerald"],
  },
  {
    id: "pearl-night-dress",
    name: "Pearl Night Dress",
    category: "Dresses",
    collection: "Pearl Heritage",
    description: "Bias-cut evening silhouette with hand-finished beadwork.",
    price: 1150,
    sizes: ["XS", "S", "M", "L"],
    colors: ["White", "Gold"],
  },
  {
    id: "midnight-regalia",
    name: "Midnight Regalia",
    category: "Luxury Collection",
    collection: "Midnight Luxury",
    description: "Tailored statement set with velvet sheen finish.",
    price: 1380,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Emerald"],
  },
  {
    id: "golden-grace-wrap",
    name: "Golden Grace Wrap",
    category: "Wedding Collection",
    collection: "Golden Grace",
    description: "Layered bridal-ready wrap with soft metallic threading.",
    price: 1540,
    sizes: ["S", "M", "L"],
    colors: ["Ivory", "Gold"],
  },
];

export const collections: Collection[] = [
  {
    id: "royal-elegance",
    name: "Royal Elegance",
    description: "Opulent silhouettes shaped for ceremonial evenings.",
    heroLabel: "Regal couture inspired by palace architecture.",
  },
  {
    id: "desert-bloom",
    name: "Desert Bloom",
    description: "Breathable luxury forms with contemporary draping.",
    heroLabel: "Soft earth tones and flowing movement.",
  },
  {
    id: "pearl-heritage",
    name: "Pearl Heritage",
    description: "Classic pieces finished with heirloom details.",
    heroLabel: "Refined staples curated for elevated wardrobes.",
  },
  {
    id: "midnight-luxury",
    name: "Midnight Luxury",
    description: "Dark editorial tailoring with luminous accents.",
    heroLabel: "Modern glamour in deep noir palettes.",
  },
  {
    id: "golden-grace",
    name: "Golden Grace",
    description: "Bridal and celebratory couture with artisan finish.",
    heroLabel: "Ceremonial luxury defined by radiant textures.",
  },
];

export const defaultNotifications: NotificationItem[] = [
  { id: "1", message: "New Collection Added", createdAt: new Date().toISOString() },
  { id: "2", message: "Sale Starting Soon", createdAt: new Date().toISOString() },
  { id: "3", message: "Limited Stock Alerts", createdAt: new Date().toISOString() },
  { id: "4", message: "New Dresses Added", createdAt: new Date().toISOString() },
  { id: "5", message: "Fashion News", createdAt: new Date().toISOString() },
];

export const filterOptions = {
  categories: [
    "Dresses",
    "Abayas",
    "Evening Wear",
    "Casual Wear",
    "Luxury Collection",
    "Wedding Collection",
    "New Arrivals",
  ],
  sizes: ["XS", "S", "M", "L", "XL"],
  colors: ["Black", "White", "Beige", "Gold", "Emerald"],
  materials: ["Silk", "Satin", "Velvet", "Crepe", "Organza"],
};
