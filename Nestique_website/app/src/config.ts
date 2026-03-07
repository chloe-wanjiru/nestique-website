// Site-wide configuration
export interface SiteConfig {
  language: string;
  siteName: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteName: "Nestique",
  siteDescription: "Discover beautiful home décor ideas, room inspiration, and stylish interior design trends. Your digital interior design magazine for creating the home of your dreams.",
};

// Hero Section
export interface HeroConfig {
  backgroundImage: string;
  backgroundAlt: string;
  title: string;
  subtitle: string;
}

export const heroConfig: HeroConfig = {
  backgroundImage: "/hero-bg.jpg",
  backgroundAlt: "Beautiful modern living room with neutral tones and natural light",
  title: "Nestique",
  subtitle: "Discover Your Dream Home",
};

// Narrative Text Section
export interface NarrativeTextConfig {
  line1: string;
  line2: string;
  line3: string;
}

export const narrativeTextConfig: NarrativeTextConfig = {
  line1: "Transform Your Space",
  line2: "into something extraordinary",
  line3: "Browse thousands of curated home décor ideas, save your favorites, and create the perfect ambiance for every room in your home.",
};

// ZigZag Grid Section - Room Categories
export interface ZigZagGridItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse: boolean;
}

export interface ZigZagGridConfig {
  sectionLabel: string;
  sectionTitle: string;
  items: ZigZagGridItem[];
}

export const zigZagGridConfig: ZigZagGridConfig = {
  sectionLabel: "Explore by Room",
  sectionTitle: "Find Inspiration for Every Space",
  items: [
    {
      id: "bedroom",
      title: "Serene Bedrooms",
      subtitle: "Rest & Recharge",
      description: "Create your personal sanctuary with calming colors, soft textures, and thoughtful design. From minimalist retreats to cozy havens, discover bedroom ideas that help you unwind.",
      image: "/card-bedroom.jpg",
      imageAlt: "Scandinavian style bedroom with natural light and neutral tones",
      reverse: false,
    },
    {
      id: "living",
      title: "Inviting Living Rooms",
      subtitle: "Gather & Connect",
      description: "Design the heart of your home with comfortable seating, warm lighting, and stylish accents. Find inspiration for creating spaces where memories are made.",
      image: "/card-living.jpg",
      imageAlt: "Boho style living room with rattan furniture and plants",
      reverse: true,
    },
    {
      id: "kitchen",
      title: "Modern Kitchens",
      subtitle: "Cook & Create",
      description: "Transform your kitchen into a functional masterpiece with smart storage solutions, beautiful countertops, and appliances that inspire culinary creativity.",
      image: "/card-kitchen.jpg",
      imageAlt: "Minimalist modern kitchen with white cabinets and marble countertops",
      reverse: false,
    },
    {
      id: "bathroom",
      title: "Spa-Like Bathrooms",
      subtitle: "Relax & Refresh",
      description: "Turn your bathroom into a daily retreat with luxurious fixtures, natural materials, and calming aesthetics that make every moment feel like a spa experience.",
      image: "/grid-bathroom.jpg",
      imageAlt: "Modern spa-like bathroom with freestanding tub and plants",
      reverse: true,
    },
    {
      id: "office",
      title: "Productive Home Offices",
      subtitle: "Work & Focus",
      description: "Create a workspace that inspires productivity and creativity. From ergonomic furniture to organized storage, design an office that works as hard as you do.",
      image: "/grid-office.jpg",
      imageAlt: "Modern home office with wooden desk and bookshelves",
      reverse: false,
    },
    {
      id: "smallspace",
      title: "Clever Small Spaces",
      subtitle: "Maximize & Optimize",
      description: "Discover ingenious solutions for compact living. Multi-functional furniture, smart storage, and space-saving ideas that prove great design knows no size limits.",
      image: "/grid-smallspace.jpg",
      imageAlt: "Cozy small apartment studio with efficient space design",
      reverse: true,
    },
  ],
};

// Breath Section - Featured Collection
export interface BreathSectionConfig {
  backgroundImage: string;
  backgroundAlt: string;
  title: string;
  subtitle: string;
  description: string;
}

export const breathSectionConfig: BreathSectionConfig = {
  backgroundImage: "/breath-bg.jpg",
  backgroundAlt: "Elegant open concept living and dining area at golden hour",
  title: "The Art of Home",
  subtitle: "Curated Collections",
  description: "Explore our handpicked collections featuring the finest in interior design. From timeless classics to contemporary trends, find pieces that speak to your unique style and transform your house into a home.",
};

// Card Stack Section - Trending Designs
export interface CardStackItem {
  id: number;
  image: string;
  title: string;
  description: string;
  rotation: number;
}

export interface CardStackConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  cards: CardStackItem[];
}

export const cardStackConfig: CardStackConfig = {
  sectionTitle: "Trending Designs",
  sectionSubtitle: "Popular Styles This Season",
  cards: [
    {
      id: 1,
      image: "/trend-scandi.jpg",
      title: "Scandinavian Comfort",
      description: "Embrace the Nordic philosophy of hygge with warm woods, soft textiles, and functional beauty that creates cozy, inviting spaces.",
      rotation: -2,
    },
    {
      id: 2,
      image: "/trend-boho.jpg",
      title: "Bohemian Eclectic",
      description: "Express your free spirit with layered textures, global influences, and vibrant patterns that tell your unique story.",
      rotation: 1,
    },
    {
      id: 3,
      image: "/trend-minimalist.jpg",
      title: "Pure Minimalism",
      description: "Find peace in simplicity with clean lines, uncluttered spaces, and a less-is-more approach that brings clarity and calm.",
      rotation: -1,
    },
    {
      id: 4,
      image: "/trend-luxury.jpg",
      title: "Modern Luxury",
      description: "Indulge in sophisticated elegance with rich materials, statement pieces, and refined details that elevate everyday living.",
      rotation: 2,
    },
  ],
};

// Footer Section
export interface FooterContactItem {
  type: "email" | "phone";
  label: string;
  value: string;
  href: string;
}

export interface FooterSocialItem {
  platform: string;
  href: string;
}

export interface FooterConfig {
  heading: string;
  description: string;
  ctaText: string;
  contact: FooterContactItem[];
  locationLabel: string;
  address: string[];
  socialLabel: string;
  socials: FooterSocialItem[];
  logoText: string;
  copyright: string;
  links: { label: string; href: string }[];
}

export const footerConfig: FooterConfig = {
  heading: "Start Your Design Journey",
  description: "Join thousands of home enthusiasts discovering beautiful spaces and creating their dream homes. Save ideas, get inspired, and transform your space today.",
  ctaText: "Explore Collections",
  contact: [
    {
      type: "email",
      label: "hello@nestique.com",
      value: "hello@nestique.com",
      href: "mailto:hello@nestique.com",
    },
  ],
  locationLabel: "Location",
  address: ["123 Design District", "New York, NY 10001"],
  socialLabel: "Follow Us",
  socials: [
    {
      platform: "instagram",
      href: "https://instagram.com/nestique",
    },
    {
      platform: "facebook",
      href: "https://facebook.com/nestique",
    },
    {
      platform: "tiktok",
      href: "https://tiktok.com/@nestique",
    },
  ],
  logoText: "Nestique",
  copyright: "2025 Nestique. All rights reserved.",
  links: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
};

// Additional configuration for Nestique features
export interface SearchConfig {
  placeholder: string;
  popularSearches: string[];
}

export const searchConfig: SearchConfig = {
  placeholder: "Search for décor ideas...",
  popularSearches: [
    "modern bedroom",
    "boho living room",
    "minimalist kitchen",
    "scandinavian bathroom",
    "cozy apartment",
    "home office",
  ],
};

export interface SaveFeatureConfig {
  saveButtonText: string;
  savedButtonText: string;
  collectionTitle: string;
  emptyStateText: string;
}

export const saveFeatureConfig: SaveFeatureConfig = {
  saveButtonText: "Save Idea",
  savedButtonText: "Saved",
  collectionTitle: "My Collection",
  emptyStateText: "Start saving your favorite décor ideas to build your dream home collection.",
};
