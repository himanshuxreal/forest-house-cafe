// ============================================================
// SITE CONFIGURATION
// ============================================================
// This is the SINGLE source of truth for all website content.
// To rebrand this template for a new restaurant/cafe, simply
// change the values below. No component editing required.
// ============================================================

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  quote: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface OpeningHour {
  days: string;
  hours: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  // Brand
  name: string;
  tagline: string;
  logo: string;
  favicon: string;

  // SEO
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };

  // Colors (CSS custom property values)
  colors: {
    primary: string;
    primaryLight: string;
    accent: string;
    accentLight: string;
    background: string;
    backgroundAlt: string;
    dark: string;
    muted: string;
    white: string;
  };

  // Navigation
  nav: {
    links: NavLink[];
    cta: {
      label: string;
      href: string;
    };
  };

  // Hero Section
  hero: {
    headline: string[];
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    image: string;
    badges: {
      rating: string;
      ratingText: string;
      features: string[];
    };
  };

  // About Section
  about: {
    badge: string;
    headline: string;
    paragraphs: string[];
    stats: { value: string; label: string }[];
    image: string;
  };

  // Menu Section
  menu: {
    badge: string;
    headline: string;
    subheadline: string;
    items: MenuItem[];
    ctaLabel: string;
    ctaHref: string;
  };

  // Why Choose Us Section
  whyChooseUs: {
    badge: string;
    headline: string;
    subheadline: string;
    items: WhyChooseUsItem[];
  };

  // Gallery Section
  gallery: {
    badge: string;
    headline: string;
    subheadline: string;
    images: { src: string; alt: string; span?: "tall" | "wide" | "normal" }[];
  };

  // Testimonials Section
  testimonials: {
    badge: string;
    headline: string;
    subheadline: string;
    items: Testimonial[];
  };

  // Location Section
  location: {
    badge: string;
    headline: string;
    address: string;
    mapEmbedUrl: string;
    phone: string;
    whatsapp: string;
    email: string;
    googleMapsUrl: string;
    openingHours: OpeningHour[];
  };

  // CTA Section
  cta: {
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };

  // Footer
  footer: {
    description: string;
    socialLinks: SocialLink[];
    quickLinks: NavLink[];
    copyright: string;
  };
}

// ============================================================
// FOREST HOUSE CAFE — Demo Configuration
// ============================================================

const siteConfig: SiteConfig = {
  // Brand
  name: "Forest House Cafe",
  tagline: "Where Nature Meets Flavor",
  logo: "/logo.svg",
  favicon: "/favicon.ico",

  // SEO
  seo: {
    title: "Forest House Cafe — Where Nature Meets Flavor",
    description:
      "Nestled amidst nature, Forest House Cafe offers an extraordinary dining experience with chef-crafted dishes, farm-fresh ingredients, and a warm, inviting atmosphere.",
    keywords: [
      "forest cafe",
      "nature dining",
      "premium restaurant",
      "farm to table",
      "organic cafe",
    ],
  },

  // Colors
  colors: {
    primary: "#1F4D3A",
    primaryLight: "#2A6B4F",
    accent: "#C89B5A",
    accentLight: "#D4AD6E",
    background: "#F8F5F0",
    backgroundAlt: "#EDE8E0",
    dark: "#1C1C1C",
    muted: "#6B6B6B",
    white: "#FFFFFF",
  },

  // Navigation
  nav: {
    links: [
      { label: "Home", href: "#home" },
      { label: "Menu", href: "#menu" },
      { label: "About", href: "#about" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#testimonials" },
      { label: "Contact", href: "#location" },
    ],
    cta: {
      label: "Reserve Table",
      href: "#reserve",
    },
  },

  // Hero
  hero: {
    headline: ["Escape Into Nature,", "One Bite At A Time."],
    subheadline:
      "Discover a culinary sanctuary where farm-fresh ingredients meet chef-crafted perfection, surrounded by the serene beauty of nature.",
    primaryCta: { label: "Reserve a Table", href: "#reserve" },
    secondaryCta: { label: "View Menu", href: "#menu" },
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80",
    badges: {
      rating: "4.9",
      ratingText: "Exceptional",
      features: ["Fresh Ingredients", "Open Daily"],
    },
  },

  // About
  about: {
    badge: "Our Story",
    headline: "A Sanctuary of Flavor & Nature",
    paragraphs: [
      "Born from a passion for bringing people closer to nature, Forest House Cafe is more than a restaurant — it's an experience. Nestled amidst towering trees and lush greenery, every visit feels like a gentle escape from the everyday.",
      "Our chefs handcraft each dish using locally-sourced, seasonal ingredients, ensuring that every bite tells a story of the land it came from. From our slow-brewed artisan coffees to our farm-fresh signature plates, we believe in the transformative power of food made with intention.",
    ],
    stats: [
      { value: "2018", label: "Est. Since" },
      { value: "50+", label: "Signature Dishes" },
      { value: "4.9★", label: "Guest Rating" },
      { value: "100%", label: "Farm Fresh" },
    ],
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=960&q=80",
  },

  // Menu
  menu: {
    badge: "Our Menu",
    headline: "Chef's Signature Collection",
    subheadline:
      "Each dish is a canvas of flavor, crafted with locally-sourced ingredients and artisan techniques.",
    items: [
      {
        id: "1",
        name: "Forest Herb Salmon",
        description:
          "Pan-seared Atlantic salmon with wild herbs, lemon butter, and seasonal greens",
        price: "₹1,290",
        image:
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
        category: "Mains",
        badge: "Chef's Special",
      },
      {
        id: "2",
        name: "Garden Avocado Toast",
        description:
          "Smashed avocado on artisan sourdough with poached eggs, microgreens & chili flakes",
        price: "₹590",
        image:
          "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600&q=80",
        category: "Breakfast",
        badge: "Bestseller",
      },
      {
        id: "3",
        name: "Matcha Ceremony Latte",
        description:
          "Ceremonial-grade Japanese matcha, steamed oat milk, with house-made vanilla syrup",
        price: "₹390",
        image:
          "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80",
        category: "Beverages",
      },
      {
        id: "4",
        name: "Wild Mushroom Risotto",
        description:
          "Arborio rice slow-cooked with forest mushrooms, truffle oil, and aged parmesan",
        price: "₹990",
        image:
          "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80",
        category: "Mains",
      },
      {
        id: "5",
        name: "Berry Açaí Bowl",
        description:
          "Hand-blended açaí base topped with fresh berries, granola, coconut flakes & honey",
        price: "₹490",
        image:
          "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&q=80",
        category: "Breakfast",
        badge: "Healthy",
      },
      {
        id: "6",
        name: "Truffle Margherita",
        description:
          "Wood-fired pizza with San Marzano tomatoes, buffalo mozzarella & black truffle",
        price: "₹890",
        image:
          "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
        category: "Mains",
      },
    ],
    ctaLabel: "View Full Menu",
    ctaHref: "#menu",
  },

  // Why Choose Us
  whyChooseUs: {
    badge: "Why Forest House",
    headline: "An Experience Beyond Dining",
    subheadline:
      "We don't just serve food — we craft moments that linger long after the last bite.",
    items: [
      {
        title: "Farm Fresh Ingredients",
        description:
          "Every ingredient is hand-picked from local organic farms, ensuring peak freshness and uncompromised quality in every dish.",
        icon: "Leaf",
      },
      {
        title: "Chef Crafted Recipes",
        description:
          "Our award-winning chefs blend global culinary traditions with local flavors to create dishes that are both innovative and soulful.",
        icon: "ChefHat",
      },
      {
        title: "Nature Inspired Dining",
        description:
          "Surrounded by lush greenery and natural light, our space is designed to make every meal feel like a peaceful retreat into the woods.",
        icon: "TreePine",
      },
      {
        title: "Exceptional Hospitality",
        description:
          "From the warm greeting at the door to the final farewell, every interaction is designed to make you feel truly special.",
        icon: "Heart",
      },
    ],
  },

  // Gallery
  gallery: {
    badge: "Gallery",
    headline: "Moments at Forest House",
    subheadline:
      "A glimpse into the experiences, ambiance, and culinary artistry that await you.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
        alt: "Restaurant interior with warm lighting",
        span: "tall",
      },
      {
        src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        alt: "Beautifully plated gourmet dish",
        span: "normal",
      },
      {
        src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
        alt: "Outdoor terrace dining area",
        span: "normal",
      },
      {
        src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80",
        alt: "Chef preparing a dish",
        span: "wide",
      },
      {
        src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
        alt: "Artisan coffee and pastries",
        span: "normal",
      },
      {
        src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80",
        alt: "Fresh ingredients and herbs",
        span: "tall",
      },
      {
        src: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=800&q=80",
        alt: "Evening ambiance with candles",
        span: "normal",
      },
      {
        src: "https://images.unsplash.com/photo-1481833761820-0509d3217039?w=800&q=80",
        alt: "Cozy indoor seating",
        span: "normal",
      },
    ],
  },

  // Testimonials
  testimonials: {
    badge: "Testimonials",
    headline: "Words From Our Guests",
    subheadline:
      "Don't just take our word for it — hear from those who've experienced the Forest House magic.",
    items: [
      {
        id: "1",
        name: "Priya Sharma",
        role: "Food Blogger",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
        rating: 5,
        quote:
          "Forest House Cafe is unlike anything I've experienced. The ambiance is magical, the food is extraordinary, and the attention to detail is impeccable. It's not just a cafe — it's a destination.",
      },
      {
        id: "2",
        name: "Arjun Mehta",
        role: "Architect",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
        rating: 5,
        quote:
          "The architecture alone is worth the visit. But paired with the incredible menu and warm hospitality, Forest House has become my go-to for client dinners and weekend escapes.",
      },
      {
        id: "3",
        name: "Ananya Desai",
        role: "Wellness Coach",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
        rating: 5,
        quote:
          "As someone who values clean, organic eating — this place is a dream. Every ingredient feels intentional, every dish tells a story. The matcha latte is the best I've had outside Japan.",
      },
      {
        id: "4",
        name: "Rohan Kapoor",
        role: "Tech Entrepreneur",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
        rating: 5,
        quote:
          "I stumbled upon Forest House on a weekend road trip and it completely changed my expectations for what a cafe can be. The wild mushroom risotto is life-changing.",
      },
    ],
  },

  // Location
  location: {
    badge: "Find Us",
    headline: "Visit Forest House",
    address: "42 Greenwood Lane, Whispering Pines, Dehradun, Uttarakhand 248001",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3444.5!2d78.0322!3d30.3165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE5JzAwLjAiTiA3OMKwMDEnNTYuMCJF!5e0!3m2!1sen!2sin!4v1620000000000",
    phone: "+91 98765 43210",
    whatsapp: "919876543210",
    email: "hello@foresthousecafe.com",
    googleMapsUrl: "https://goo.gl/maps/example",
    openingHours: [
      { days: "Monday — Friday", hours: "8:00 AM — 10:00 PM" },
      { days: "Saturday — Sunday", hours: "7:00 AM — 11:00 PM" },
      { days: "Public Holidays", hours: "9:00 AM — 10:00 PM" },
    ],
  },

  // CTA
  cta: {
    headline: "Ready to Visit Forest House Cafe?",
    subheadline:
      "Reserve your table today and experience dining the way nature intended. Your forest escape awaits.",
    primaryCta: { label: "Call Now", href: "tel:+919876543210" },
    secondaryCta: {
      label: "WhatsApp Us",
      href: "https://wa.me/919876543210",
    },
  },

  // Footer
  footer: {
    description:
      "A nature-inspired culinary sanctuary offering chef-crafted dishes, artisan beverages, and an unforgettable dining experience.",
    socialLinks: [
      {
        platform: "Instagram",
        url: "https://instagram.com/foresthousecafe",
        label: "@foresthousecafe",
      },
      {
        platform: "Facebook",
        url: "https://facebook.com/foresthousecafe",
        label: "Forest House Cafe",
      },
      {
        platform: "Twitter",
        url: "https://twitter.com/foresthousecafe",
        label: "@foresthousecafe",
      },
    ],
    quickLinks: [
      { label: "Home", href: "#home" },
      { label: "Menu", href: "#menu" },
      { label: "About", href: "#about" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#testimonials" },
      { label: "Contact", href: "#location" },
    ],
    copyright: `© ${new Date().getFullYear()} Forest House Cafe. All rights reserved.`,
  },
};

export default siteConfig;
