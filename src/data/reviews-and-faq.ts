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
      "Every single Poothareku arrived completely intact. The pure cow ghee aroma filled the room when we broke the butter paper—our team finished the whole box in ten minutes.",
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
      "Ordered 25 custom gold-foil boxes for Diwali gifting. Crisp GST invoicing on WhatsApp, zero cheap cardboard feel, and clients asked where to reorder the Pista rolls.",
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
      "Molded trays held every wafer cylinder steady through courier transit. Real Damask Gulkand inside crisp Jaya rice parchment tastes regal—never artificial.",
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
      "All 11 dry varieties stay crisp for 20–25 days in an airtight tin at cool room temperature (Kova / Khoya: 7–10 days Express Air only). Never refrigerate—fridge humidity softens thin rice sheets.",
  },
  {
    id: "breakage",
    question: "Will the delicate rice sheets break or crumble during courier delivery?",
    tag: "ZERO-CRUMBLE GUARANTEE",
    answer:
      "No. Individual butter-paper collars, precision 10-slot cavities, and rigid outer armor stop collisions. Share a 24-hour unboxing photo on WhatsApp if damaged for a free replacement.",
  },
  {
    id: "ghee-purity",
    question: "Do you use 100% pure cow ghee or any vanaspati / palm oil?",
    tag: "INGREDIENT PURITY",
    answer:
      "100% pure clarified desi cow ghee only—zero vanaspati, dalda, or palm oil. Handfolded from soaked Konaseema Jaya rice (MTU-3626) over wood-heated earthen kundas in Atreyapuram.",
  },
  {
    id: "bulk-export",
    question:
      "Do you handle bulk wedding return gifts, corporate hampers, and international exports?",
    tag: "BULK & WORLDWIDE EXPORT",
    answer:
      "Yes—25+ box orders unlock wholesale pricing, custom wedding monogram or corporate foil sleeves, tasting samples, and GST invoices. International exports ship double moisture-sealed via 5–7 day DHL/FedEx (2kg+ recommended).",
  },
  {
    id: "mix-flavors",
    question: "Can I mix Heritage Classics and Modern Fusion flavors in one gift box?",
    tag: "CUSTOM ROYAL BOX",
    answer:
      "Yes—The Royal Assorted Gift Box (20 Pcs — ₹899) lets you pick any 4 flavors across 5-piece chambers before adding to your cart.",
  },
] as const;
