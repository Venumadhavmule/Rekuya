const whatsappDigits = process.env.NEXT_PUBLIC_REKUYA_WHATSAPP?.replace(/[\s()+-]/g, "");

export const BRAND_CONFIG = {
  name: "REKUYA",
  subtitle: "House of Atreyapuram",
  tagline: "Paper-Thin Heritage, Folded Fresh",
  originCoordinates: "16.8358° N, 81.7878° E",
  originLabel: "ATREYAPURAM • GI TAGGED",
  dispatchOrigin: "Atreyapuram & Rajahmundry, Konaseema, Andhra Pradesh",
  whatsappDigits: whatsappDigits && /^[1-9]\d{7,14}$/.test(whatsappDigits) ? whatsappDigits : undefined,
  freeShippingThresholdInr: 799,
  flatShippingInr: 69,
  box20DiscountRate: 0.1,
  exportMinWeightGrams: 2000,
  pack10WeightGrams: 250,
  pack20WeightGrams: 500,
  royalBoxPriceInr: 899,
  royalBoxWeightGrams: 500,
  panIndiaEta: "2–4 Days",
  worldwideEta: "5–7 Days",
} as const;
