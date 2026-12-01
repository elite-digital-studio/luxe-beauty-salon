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
  {
    id: "signature-cut",
    name: "Signature Cut & Style",
    category: "Hair",
    description: "Consultation, precision cut, wash and a polished blow-dry finish.",
    priceCad: 95,
    durationMin: 60,
  },
  {
    id: "blowout",
    name: "Velvet Blowout",
    category: "Hair",
    description: "A smooth, voluminous or tousled finish, tailored to you.",
    priceCad: 65,
    durationMin: 45,
  },
  {
    id: "silk-treatment",
    name: "Silk Repair Treatment",
    category: "Hair",
    description: "Bond-building ritual with scalp massage and gloss.",
    priceCad: 80,
    durationMin: 45,
  },
  {
    id: "balayage",
    name: "Hand-Painted Balayage",
    category: "Colour",
    description: "Soft, sun-kissed dimension with toner and finish.",
    priceCad: 260,
    durationMin: 180,
  },
  {
    id: "gloss",
    name: "Champagne Gloss",
    category: "Colour",
    description: "Tone refresh and mirror-like shine between colour visits.",
    priceCad: 85,
    durationMin: 45,
  },
  {
    id: "root-colour",
    name: "Root Colour",
    category: "Colour",
    description: "Natural-looking regrowth coverage, tailored to your shade.",
    priceCad: 120,
    durationMin: 90,
  },
  {
    id: "gel-manicure",
    name: "Gel Manicure",
    category: "Nails",
    description: "Cuticle care, shaping and long-wear gel in a curated palette.",
    priceCad: 60,
    durationMin: 60,
  },
  {
    id: "spa-pedicure",
    name: "Rose Spa Pedicure",
    category: "Nails",
    description: "Warm soak, exfoliation, massage and polish.",
    priceCad: 75,
    durationMin: 60,
  },
  {
    id: "glow-facial",
    name: "Glow Facial",
    category: "Skin & Brows",
    description: "Cleanse, enzyme peel, massage and hydrating mask.",
    priceCad: 140,
    durationMin: 75,
  },
  {
    id: "brow-lamination",
    name: "Brow Lamination & Tint",
    category: "Skin & Brows",
    description: "Brushed-up, defined brows with a tailored tint.",
    priceCad: 85,
    durationMin: 45,
  },
  {
    id: "bridal-trial",
    name: "Bridal Hair Trial",
    category: "Bridal",
    description: "A relaxed rehearsal of your wedding-day look.",
    priceCad: 150,
    durationMin: 90,
  },
  {
    id: "event-updo",
    name: "Occasion Updo",
    category: "Bridal",
    description: "Elegant chignons, braids and soft sculpted styles.",
    priceCad: 110,
    durationMin: 60,
  },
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
  {
    id: "amelie",
    name: "Amélie",
    title: "Colour Specialist",
    bio: "Soft dimension, thoughtful tones and colour that grows out beautifully.",
    specialties: ["Colour"],
    initials: "A",
  },
  {
    id: "celeste",
    name: "Céleste",
    title: "Cut & Styling Specialist",
    bio: "Considered shapes and polished finishes, tailored to your everyday routine.",
    specialties: ["Hair", "Bridal"],
    initials: "C",
  },
  {
    id: "jun",
    name: "Jun",
    title: "Nail Artist",
    bio: "Clean shaping, careful detail and a fresh eye for understated colour.",
    specialties: ["Nails"],
    initials: "J",
  },
  {
    id: "noor",
    name: "Noor",
    title: "Skin Specialist",
    bio: "Gentle, attentive skin care and a calm approach to every appointment.",
    specialties: ["Skin & Brows"],
    initials: "N",
  },
];

export const FAQS = [
  {
    q: "Where can I park?",
    a: "Old Strathcona has street parking and public parking lots. Check posted restrictions and allow a little extra time before your visit.",
  },
  {
    q: "Is a deposit required?",
    a: "A $25 deposit secures your booking (demo, nothing is charged).",
  },
  {
    q: "Can I reschedule or cancel?",
    a: "Please give at least 24 hours’ notice. You can reschedule or cancel your appointment from the booking page.",
  },
  {
    q: "What if I arrive late?",
    a: "Please call if you’re running late. We may need to shorten or reschedule your service so the next guest’s appointment can start on time.",
  },
  {
    q: "Do I need a patch test?",
    a: "A patch test may be needed before colour or tint services. Contact us before your visit so we can discuss the product and timing with you.",
  },
  {
    q: "How does the first-visit offer work?",
    a: "New clients receive 15% off their first service visit. Select ‘I’m a new client’ when booking to see your saving. The offer does not apply to gift cards.",
  },
  {
    q: "When are you open?",
    a: "Tuesday to Saturday, 10 am to 7 pm. Appointments are available from tomorrow up to 60 days ahead. All booking times are Edmonton time.",
  },
];

export const formatCad = (n: number) =>
  new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(n);

export const formatDuration = (min: number) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return [h ? `${h} hr` : "", m ? `${m} min` : ""].filter(Boolean).join(" ");
};
