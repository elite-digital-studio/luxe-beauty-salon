export type ServiceCategory = "Hair" | "Colour" | "Nails" | "Skin & Brows" | "Bridal";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  priceCad: number;
  durationMin: number;
}

export const SERVICES: Service[] = [
  { id: "signature-cut", name: "Signature Cut & Style", category: "Hair", description: "Consultation, precision cut, wash and a polished blow-dry finish.", priceCad: 95, durationMin: 60 },
  { id: "blowout", name: "Luxe Blowout", category: "Hair", description: "Smooth, voluminous or tousled — a finish that lasts for days.", priceCad: 65, durationMin: 45 },
  { id: "silk-treatment", name: "Silk Repair Treatment", category: "Hair", description: "Bond-building ritual with scalp massage and gloss.", priceCad: 80, durationMin: 45 },
  { id: "balayage", name: "Hand-Painted Balayage", category: "Colour", description: "Soft, sun-kissed dimension with toner and finish.", priceCad: 260, durationMin: 180 },
  { id: "gloss", name: "Champagne Gloss", category: "Colour", description: "Tone refresh and mirror-like shine between colour visits.", priceCad: 85, durationMin: 45 },
  { id: "root-colour", name: "Root Colour", category: "Colour", description: "Seamless regrowth coverage, tailored to your shade.", priceCad: 120, durationMin: 90 },
  { id: "gel-manicure", name: "Gel Manicure", category: "Nails", description: "Cuticle care, shaping and long-wear gel in a curated palette.", priceCad: 60, durationMin: 60 },
  { id: "spa-pedicure", name: "Rose Spa Pedicure", category: "Nails", description: "Warm soak, exfoliation, massage and polish.", priceCad: 75, durationMin: 60 },
  { id: "glow-facial", name: "Glow Facial", category: "Skin & Brows", description: "Cleanse, enzyme peel, massage and hydrating mask.", priceCad: 140, durationMin: 75 },
  { id: "brow-lamination", name: "Brow Lamination & Tint", category: "Skin & Brows", description: "Brushed-up, defined brows that hold for weeks.", priceCad: 85, durationMin: 45 },
  { id: "bridal-trial", name: "Bridal Hair Trial", category: "Bridal", description: "A relaxed rehearsal of your wedding-day look.", priceCad: 150, durationMin: 90 },
  { id: "event-updo", name: "Occasion Updo", category: "Bridal", description: "Elegant chignons, braids and soft sculpted styles.", priceCad: 110, durationMin: 60 },
];

export interface Stylist {
  id: string;
  name: string;
  title: string;
  bio: string;
  specialties: ServiceCategory[];
  initials: string;
}

export const STYLISTS: Stylist[] = [
  { id: "amelie", name: "Amélie Rose", title: "Creative Director", bio: "A fictional artist known for lived-in colour and soft, editorial texture.", specialties: ["Hair", "Colour", "Bridal"], initials: "AR" },
  { id: "noor", name: "Noor Vale", title: "Senior Colourist", bio: "Fictional colour specialist who loves glossy brunettes and luminous blondes.", specialties: ["Colour", "Hair"], initials: "NV" },
  { id: "celeste", name: "Céleste Moreau", title: "Nail & Brow Artist", bio: "Imagined minimalist with an eye for clean shapes and quiet details.", specialties: ["Nails", "Skin & Brows"], initials: "CM" },
  { id: "jun", name: "Jun Park", title: "Skin Therapist", bio: "A made-up therapist focused on calm, results-driven skin rituals.", specialties: ["Skin & Brows"], initials: "JP" },
];

export const FAQS = [
  { q: "Is Luxe Beauty Salon a real business?", a: "No. Luxe Beauty Salon is a fictional concept website created as a portfolio demo. Services, prices, stylists and imagery are samples only." },
  { q: "Will my demo booking create a real appointment?", a: "No. Demo bookings are stored only in your own browser so you can try the flow. Nothing is sent anywhere, no payment is taken and no personal information is requested." },
  { q: "How are prices shown?", a: "Sample prices are listed in Canadian dollars (CAD) with approximate durations, to illustrate how a real salon menu could be presented." },
  { q: "Can I cancel a demo booking?", a: "Yes. Open the Book page, find your demo booking under “Your demo bookings” and choose Cancel. You can also clear all demo bookings at once." },
  { q: "What hours does the demo calendar use?", a: "The demo uses sample hours of Tuesday to Saturday, 10:00 to 19:00, and lets you choose dates from tomorrow up to 60 days ahead." },
  { q: "Could this design be adapted for my salon?", a: "That is exactly the idea — this concept shows how a premium salon website, menu and booking experience could look and feel." },
];

export const formatCad = (n: number) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(n);

export const formatDuration = (min: number) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return [h ? `${h} hr` : "", m ? `${m} min` : ""].filter(Boolean).join(" ");
};
