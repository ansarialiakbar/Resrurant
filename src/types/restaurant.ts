export type DietaryType = "veg" | "non-veg";

export type MenuBadge = "bestseller" | "chef-special" | "spicy" | "new";

export type MenuCategoryId =
  | "all"
  | "vegetarian"
  | "non-vegetarian"
  | "starters"
  | "main-course"
  | "biryani-rice"
  | "breads"
  | "beverages"
  | "desserts";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceInr: number;
  category: Exclude<MenuCategoryId, "all" | "vegetarian" | "non-vegetarian">;
  dietary: DietaryType;
  image: string;
  imageAlt: string;
  badges?: MenuBadge[];
  spiceLevel?: 1 | 2 | 3;
  isFeaturedSpecial?: boolean;
  pairingNote?: string;
  servingInfo?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: "Food" | "Interiors" | "Dining" | "Occasions";
  aspect: "wide" | "tall" | "square";
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  visitContext: string;
}

export interface ExperiencePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: "flame" | "leaf" | "chef" | "users" | "sparkles" | "heart";
}

export interface OpeningHour {
  days: string;
  hours: string;
  note?: string;
}

export interface SocialLink {
  platform: "instagram" | "facebook" | "youtube" | "tripadvisor";
  label: string;
  url: string;
}

export interface BrandColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  foreground: string;
  muted: string;
  accent: string;
  accentHover: string;
  border: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface RestaurantConfig {
  isDemo: boolean;
  demoNotice: string;
  name: string;
  shortName: string;
  monogram: string;
  tagline: string;
  cuisineLabel: string;
  establishedYear: string;
  description: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteUrl: string;
    ogImage: string;
  };
  colors: BrandColors;
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string; // digits only with country code, e.g. 919876543210
    email: string;
    addressLine1: string;
    addressLine2: string;
    cityStatePin: string;
    landmark: string;
    googleMapsEmbedUrl: string;
    googleMapsDirectionsUrl: string;
  };
  openingHours: OpeningHour[];
  socials: SocialLink[];
  navigation: NavItem[];
  hero: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    subheadline: string;
    image: string;
    imageAlt: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    highlightBadges: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    story: string[];
    interiorImage: string;
    interiorImageAlt: string;
    chef: {
      name: string;
      role: string;
      quote: string;
      bio: string;
      image: string;
      imageAlt: string;
    };
    highlights: {
      value: string;
      label: string;
    }[];
  };
  reservation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    timeSlots: string[];
    guestOptions: number[];
    dressCode?: string;
    parkingNote?: string;
  };
  footer: {
    tagline: string;
    copyrightOwner: string;
  };
}
