import type { RestaurantConfig } from "@/types/restaurant";

/**
 * Centralized Restaurant Configuration
 * ------------------------------------
 * Update this single file (and src/data/*) to rebrand the entire site
 * for any vegetarian, non-vegetarian, multi-cuisine, fine dining,
 * family restaurant, or café client.
 */
export const restaurantConfig: RestaurantConfig = {
  isDemo: true,
  demoNotice:
    "Showcase Demo — Sample brand, contact details, menu prices, and reviews are illustrative.",
  name: "Saffron & Ember",
  shortName: "Saffron & Ember",
  monogram: "S&E",
  tagline: "Contemporary Indian & Multi-Cuisine Kitchen",
  cuisineLabel: "Fine Dining • Vegetarian & Non-Vegetarian",
  establishedYear: "2018",
  description:
    "A warm, modern dining room celebrating slow-simmered Indian classics, live-charred tandoor plates, royal biryanis, and thoughtfully crafted multi-cuisine dishes.",
  seo: {
    title: "Saffron & Ember | Contemporary Indian & Multi-Cuisine Restaurant",
    description:
      "Experience slow-cooked Indian classics, live tandoor starters, royal biryanis, vegetarian specialties, and warm hospitality at Saffron & Ember.",
    keywords: [
      "Indian restaurant",
      "multi-cuisine dining",
      "vegetarian and non-vegetarian restaurant",
      "fine dining",
      "biryani",
      "table reservation",
    ],
    siteUrl: "https://saffronandember.example",
    ogImage: "/images/hero-dining.jpg",
  },
  colors: {
    background: "#11100E",
    surface: "#181613",
    surfaceElevated: "#211E1A",
    foreground: "#F4EFE6",
    muted: "#B5AB9D",
    accent: "#C99A4E",
    accentHover: "#D9AE68",
    border: "rgba(244, 239, 230, 0.12)",
  },
  contact: {
    phoneDisplay: "+91 98200 12345",
    phoneHref: "tel:+919820012345",
    whatsappNumber: "919820012345",
    email: "reservations@saffronandember.example",
    addressLine1: "42, Courtyard Promenade, Indiranagar 100 Feet Road",
    addressLine2: "Near Defence Colony Park",
    cityStatePin: "Bengaluru, Karnataka 560038",
    landmark: "Complimentary valet parking available",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Indiranagar+100+Feet+Road+Bengaluru&output=embed",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Indiranagar+100+Feet+Road+Bengaluru",
  },
  openingHours: [
    { days: "Monday – Thursday", hours: "12:00 PM – 11:00 PM" },
    { days: "Friday – Saturday", hours: "12:00 PM – 11:45 PM", note: "Live acoustic evenings" },
    { days: "Sunday", hours: "12:00 PM – 11:00 PM", note: "Family brunch & dinner" },
  ],
  socials: [
    { platform: "instagram", label: "Instagram", url: "https://instagram.com" },
    { platform: "facebook", label: "Facebook", url: "https://facebook.com" },
    { platform: "youtube", label: "YouTube", url: "https://youtube.com" },
    { platform: "tripadvisor", label: "TripAdvisor", url: "https://tripadvisor.com" },
  ],
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reservations", href: "#reservations" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "Contemporary Indian & Multi-Cuisine • Est. 2018",
    headline: "Fire, Spice &",
    headlineAccent: "Timeless Hospitality",
    subheadline:
      "From hand-ground heirloom masalas and charcoal-kissed tandoor plates to fragrant dum biryanis, every table is set for unhurried conversation.",
    image: "/images/hero-dining.jpg",
    imageAlt:
      "Candlelit dining table at Saffron & Ember showcasing copper bowls of curry, saffron biryani, blistered naan, and warm brass tableware",
    primaryCta: { label: "Explore Menu", href: "#menu" },
    secondaryCta: { label: "Reserve a Table", href: "#reservations" },
    highlightBadges: [
      "Veg & Non-Veg Kitchen",
      "Wood-Fired Tandoor",
      "Private Family Dining",
    ],
  },
  about: {
    eyebrow: "Our Story & Philosophy",
    title: "Crafted over slow embers, served with modern warmth",
    lead: "Saffron & Ember brings together the depth of regional Indian cooking and the polish of a contemporary multi-cuisine kitchen — thoughtfully welcoming both vegetarian and non-vegetarian guests at one table.",
    story: [
      "Every morning begins before dawn: whole spices toasted on cast iron, dals simmered gently for fourteen hours, and seasonal produce sourced directly from trusted local growers.",
      "Whether it is an intimate anniversary dinner, a lively family celebration, or a relaxed midweek meal, our dining room balances soft lighting, unhurried service, and honest flavours that stay with you long after the last bite.",
    ],
    interiorImage: "/images/about-interior.jpg",
    interiorImageAlt:
      "Warm charcoal and brass interior of Saffron & Ember featuring pendant lamps, walnut dining tables, and ambient evening lighting",
    chef: {
      name: "Chef Raghav Kulkarni",
      role: "Executive Chef & Co-Founder",
      quote:
        "Great food never shouts. It respects the ingredient, trusts the flame, and makes every guest feel remembered.",
      bio: "With over 16 years leading heritage Indian and pan-Asian kitchens across Mumbai, Delhi, and Bengaluru, Chef Raghav pairs classic slow-cooking discipline with crisp, modern presentation.",
      image: "/images/chef-portrait.jpg",
      imageAlt:
        "Executive Chef Raghav Kulkarni carefully plating a signature dish in a warm, dimly lit open kitchen",
    },
    highlights: [
      { value: "40+", label: "Curated Veg & Non-Veg Dishes" },
      { value: "14 hrs", label: "Slow-Simmered Signature Dal" },
      { value: "100%", label: "Fresh Daily Ground Spices" },
      { value: "7 Days", label: "Lunch, Dinner & Celebrations" },
    ],
  },
  reservation: {
    eyebrow: "Table Reservations",
    title: "Reserve your table for an unhurried evening",
    subtitle:
      "Select your preferred date, time, and party size. Submitting opens a prefilled WhatsApp enquiry directly with our host desk.",
    disclaimer:
      "Please note: Sending a WhatsApp enquiry is a reservation request only. Your table is confirmed once our team replies to verify availability.",
    timeSlots: [
      "12:30 PM",
      "1:15 PM",
      "2:00 PM",
      "6:30 PM",
      "7:15 PM",
      "8:00 PM",
      "8:45 PM",
      "9:30 PM",
      "10:15 PM",
    ],
    guestOptions: [1, 2, 3, 4, 5, 6, 8, 10, 12],
    dressCode: "Smart Casual",
    parkingNote: "Complimentary valet parking at the main entrance",
  },
  footer: {
    tagline:
      "Slow-simmered Indian heritage, vibrant vegetarian & non-vegetarian plates, and warm contemporary hospitality.",
    copyrightOwner: "Saffron & Ember Hospitality",
  },
};
