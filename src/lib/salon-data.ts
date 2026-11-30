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
    name: "Amélie Rose",
    title: "Creative Director",
    bio: "Known for lived-in colour and soft, editorial texture.",
    specialties: ["Hair", "Colour", "Bridal"],
    initials: "AR",
  },
  {
    id: "noor",
    name: "Noor Vale",
    title: "Senior Colourist",
    bio: "A colour specialist who loves glossy brunettes and luminous blondes.",
    specialties: ["Colour", "Hair"],
    initials: "NV",
  },
  {
    id: "celeste",
    name: "Céleste Moreau",
    title: "Nail & Brow Artist",
    bio: "A minimalist with an eye for clean shapes and quiet details.",
    specialties: ["Nails", "Skin & Brows"],
    initials: "CM",
  },
  {
    id: "jun",
    name: "Jun Park",
    title: "Skin Therapist",
    bio: "A skin therapist focused on gentle, thoughtful care.",
    specialties: ["Skin & Brows"],
    initials: "JP",
  },
];

export const FAQS = [
  {
    q: "What should I book for my first visit?",
    a: "Start with a Signature Cut & Style or choose your preferred treatment. Every appointment includes a consultation so we can tailor the service to you.",
  },
  {
    q: "How does the new-client offer work?",
    a: "New clients receive 15% off their first visit. Select ‘I’m a new client’ when booking to see the saving in your summary. The offer applies to services, not gift cards.",
  },
  {
    q: "How are prices shown?",
    a: "Prices are in Canadian dollars, before tax. Hair and colour pricing varies by stylist level. Your selection shows the applicable rate; final colour pricing depends on length and the consultation.",
  },
  {
    q: "Can I change my appointment?",
    a: "Please give at least 24 hours’ notice to reschedule or cancel. On this demo website, you can cancel a saved appointment on the booking page.",
  },
  {
    q: "What are your opening hours?",
    a: "Tuesday to Saturday, 10:00 to 19:00. Online appointments are available from tomorrow up to 60 days ahead.",
  },
  {
    q: "Where is the studio?",
    a: "Our sample studio location is in Calgary’s Beltline. Visit the Contact page for the address, parking and transit notes.",
  },
  {
    q: "Is Velvet Glow a real salon?",
    a: "Velvet Glow is a portfolio demo website, not an operating salon. Bookings, reviews, team portraits, offers, policies and contact details are samples. Appointments stay in your browser; contact and newsletter forms do not send or save anything. Gift card purchases take no payment.",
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
