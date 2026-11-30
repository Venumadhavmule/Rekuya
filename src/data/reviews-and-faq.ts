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
      "Follow the storage instructions on your box. Keep the dry varieties sealed to protect the delicate sheets from moisture. Kova contains milk solids and has separate storage guidance.",
  },
  {
    id: "breakage",
    question: "Will the delicate rice sheets break or crumble during courier delivery?",
    tag: "PACKAGING",
    answer:
      "Each roll has its own space in the tray, with individual wrapping and a rigid box to help protect the folds in transit.",
  },
  {
    id: "ghee-purity",
    question: "What goes into Pootharekulu?",
    tag: "INGREDIENT PURITY",
    answer:
      "The traditional sweet starts with thin rice sheets, ghee and a filling such as bellam jaggery or sugar. Many varieties contain nuts, and Kova contains milk solids. Check the ingredients for your chosen flavors before ordering.",
  },
  {
    id: "bulk-export",
    question:
      "Do you handle bulk wedding return gifts, corporate hampers, and international exports?",
    tag: "BULK & WORLDWIDE EXPORT",
    answer:
      "Use the bulk or export inquiry to share the destination, occasion, and number of boxes. You can ask about custom sleeves, samples and delivery options in the same inquiry.",
  },
  {
    id: "mix-flavors",
    question: "Can I mix Heritage Classics and Modern Fusion flavors in one gift box?",
    tag: "CUSTOM ROYAL BOX",
    answer:
      "Yes. The 20-piece Royal Assorted Gift Box has four chambers. Choose a flavor for each chamber to make your own assortment.",
  },
] as const;
