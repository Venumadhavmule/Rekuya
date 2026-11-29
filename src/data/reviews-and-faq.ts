export interface ReviewItem {
  id: string;
  initials: string;
  author: string;
  city: string;
  personaTag: string;
  orderedItem: string;
  rating: number;
  quote: string;
}

export const REVIEWS: readonly ReviewItem[] = [
  {
    id: "priya-blr",
    initials: "PR",
    author: "Priya R.",
    city: "Bengaluru",
    personaTag: "First-Time Metro Buyer",
    orderedItem: "Dry Fruit (Bellam) • Box of 20",
    rating: 5,
    quote:
      "Every single Poothareku arrived completely intact—not even a chipped corner. The molten cow ghee fragrance hit the moment we broke the butter-paper wrap, and my non-Telugu colleagues finished the whole box in ten minutes.",
  },
  {
    id: "karthik-hyd",
    initials: "KM",
    author: "Karthik M.",
    city: "Hyderabad",
    personaTag: "Festive & Corporate Gifter",
    orderedItem: "25 × Royal Assorted 20-Pc Boxes",
    rating: 5,
    quote:
      "Ordered 25 custom gold-foil boxes for Diwali client gifting after seeing the craft story. Zero cheap cardboard look, crisp GST invoicing on WhatsApp, and clients actually called back asking where the Bellam & Pista sheets came from.",
  },
  {
    id: "ananya-bom",
    initials: "AS",
    author: "Ananya S.",
    city: "Mumbai",
    personaTag: "Modern Fusion & Gifting",
    orderedItem: "Gulkand & Dark Chocolate • 10 Pcs",
    rating: 5,
    quote:
      "I always avoided ordering mithai online because sweets turn soggy or powdery in transit. The molded tray held every roll steady, and Gulkand inside paper-thin Jaya rice parchment tastes genuinely regal—never artificial.",
  },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  tag: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "shelf-life",
    question: "How long do Pootharekulu stay crisp, and how should I store them?",
    tag: "STORAGE & SHELF LIFE",
    answer:
      "All 11 dry variants (Sugar, Bellam, Dry Fruit, Kaju, Badam, Pista, Elachi & Saffron, Chocolate, Oreo, Boost/Horlicks, and Gulkand) stay crisp for 20–25 days in an airtight container at cool room temperature. Our Kova / Khoya variant uses fresh slow-reduced milk solids, so it ships via Express Air Only with a 7–10 day optimal window. Important: never refrigerate Pootharekulu—fridge moisture softens the paper-thin rice sheets.",
  },
  {
    id: "breakage",
    question: "Will the delicate rice sheets break or crumble during courier delivery?",
    tag: "ZERO-CRUMBLE GUARANTEE",
    answer:
      "No. Every roll is wrapped individually in butter paper, seated in its own precision-molded cavity slot so zero pieces collide, and sealed inside a rigid keepsake box within a shock-absorbing corrugated shipper. If any box arrives damaged, share an unboxing photo on WhatsApp within 24 hours for a free replacement.",
  },
  {
    id: "ghee-purity",
    question: "Do you use 100% pure cow ghee or any vanaspati / palm oil?",
    tag: "INGREDIENT PURITY",
    answer:
      "100% pure clarified desi cow ghee only—zero vanaspati, zero dalda, zero palm oil, and zero synthetic preservatives. Our sheets (rekulu) are made exclusively from soaked Konaseema Jaya rice (MTU-3626) on wood-heated inverted earthen kundas in Atreyapuram.",
  },
  {
    id: "bulk-export",
    question:
      "Do you handle bulk wedding return gifts, corporate hampers, and international exports?",
    tag: "BULK & WORLDWIDE EXPORT",
    answer:
      "Yes. Orders of 25+ boxes qualify for tiered wholesale pricing, custom wedding name sleeves or corporate foil logos, tasting sample boxes, and GST tax invoicing. For international NRI & specialty-store dispatches (USA, UK, UAE, Singapore, Australia), we double-seal export batches in moisture-barrier liners and recommend 2kg+ (4 × 20-Pc boxes) via DHL/FedEx 5–7 day express air.",
  },
  {
    id: "mix-flavors",
    question: "Can I mix Heritage Classics and Modern Fusion flavors in one gift box?",
    tag: "CUSTOM ROYAL BOX",
    answer:
      "Yes—our Royal Assorted Gift Box (20 Pcs — ₹899) features 4 independent 5-piece chambers that you can customize with any combination across all 12 flavors, plus our house Badam Pista blend, right before adding to your cart.",
  },
] as const;
