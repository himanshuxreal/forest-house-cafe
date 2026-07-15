// ============================================================
// SITE CONFIGURATION — LUXURY EDITORIAL EDITION
// ============================================================

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  quote: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  nav: {
    links: { label: string; href: string }[];
    cta: { label: string; href: string };
  };
  hero: {
    headline: string;
    subheadline: string;
    image: string;
    videoPlaceholderImage: string;
  };
  about: {
    headline: string;
    paragraphs: string[];
    images: {
      main: string;
      secondary: string;
    };
  };
  menu: {
    headline: string;
    items: MenuItem[];
  };
  experience: {
    headline: string;
    subheadline: string;
    image: string;
    text: string;
  };
  gallery: {
    headline: string;
    images: { src: string; alt: string; aspect: string }[];
  };
  testimonials: {
    headline: string;
    items: Testimonial[];
  };
  location: {
    address: string;
    phone: string;
    whatsapp: string;
    email: string;
    image: string;
    openingHours: { days: string; hours: string }[];
  };
  footer: {
    description: string;
    socialLinks: { platform: string; url: string; label: string }[];
    quickLinks: { label: string; href: string }[];
    copyright: string;
  };
}

const siteConfig: SiteConfig = {
  name: "Forest House",
  tagline: "An immersive retreat in the heart of nature.",
  
  nav: {
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Menu", href: "#menu" },
      { label: "Gallery", href: "#gallery" }
    ],
    cta: { label: "Book a Table", href: "#location" }
  },

  hero: {
    headline: "Coffee. Forest. Silence.",
    subheadline: "A hidden sanctuary surrounded by ancient pines, artisan coffee, and the quiet rhythm of the mountains.",
    image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=2400&q=90", // Valid luxury cabin in the forest with warm lighting
    videoPlaceholderImage: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=2400&q=90",
  },

  about: {
    headline: "The Art of Slowness",
    paragraphs: [
      "In a world that never stops moving, Forest House was conceived as a sanctuary of stillness. Nestled within an ancient woodland, our spaces blur the boundaries between the indoors and the wild.",
      "Every detail—from the scent of burning cedar to the warmth of our handcrafted ceramics—is designed to anchor you in the present moment."
    ],
    images: {
      main: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1600&q=90", // Luxury warm cafe interior
      secondary: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=1200&q=90", // Coffee cup close up warm
    }
  },

  menu: {
    headline: "Earth to Table",
    items: [
      {
        id: "1",
        name: "Wild Mushroom Tartine",
        description: "Foraged chanterelles, whipped ricotta, thyme honey, charred sourdough.",
        price: "₹850",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1000&q=90",
        category: "Savory"
      },
      {
        id: "2",
        name: "Smoked Pine Salmon",
        description: "Cured Atlantic salmon, pine oil, pickled elderberry, rye crust.",
        price: "₹1,450",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=1000&q=90",
        category: "Savory"
      },
      {
        id: "3",
        name: "Ceremonial Matcha",
        description: "Uji matcha, oat milk, smoked vanilla bean, served in handmade clay.",
        price: "₹450",
        image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=1000&q=90",
        category: "Beverage"
      }
    ]
  },

  experience: {
    headline: "Designed for the Senses",
    subheadline: "A convergence of nature, architecture, and gastronomy.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=2000&q=90", // Forest mist architecture
    text: "Our spaces are carved from the landscape, embracing raw timber, natural stone, and walls of glass that invite the forest inside."
  },

  gallery: {
    headline: "Glimpses",
    images: [
      { src: "https://images.unsplash.com/photo-1478144592103-25e218a04891?w=1200&q=90", alt: "Morning mist", aspect: "portrait" },
      { src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1600&q=90", alt: "Coffee preparation", aspect: "landscape" },
      { src: "https://images.unsplash.com/photo-1445543949571-ffc3e0e2f55e?w=1200&q=90", alt: "Winter cabin exterior", aspect: "square" },
      { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=90", alt: "Evening dining", aspect: "portrait" }
    ]
  },

  testimonials: {
    headline: "Echoes",
    items: [
      {
        id: "1",
        name: "Isabella Rossi",
        role: "Kinfolk Magazine",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
        quote: "An ethereal experience. Forest House doesn't just serve food; it recalibrates your connection to the natural world."
      },
      {
        id: "2",
        name: "Julian Thorne",
        role: "Architectural Digest",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
        quote: "A masterpiece of biophilic design. The seamless integration of raw nature and refined hospitality is breathtaking."
      }
    ]
  },

  location: {
    address: "42 Whispering Pines, Dehradun, Uttarakhand",
    phone: "+91 98765 43210",
    whatsapp: "919876543210",
    email: "sanctuary@foresthouse.com",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1600&q=90",
    openingHours: [
      { days: "Mon - Fri", hours: "08:00 - 20:00" },
      { days: "Sat - Sun", hours: "09:00 - 22:00" }
    ]
  },
  footer: {
    description: "A sanctuary of stillness in the heart of the forest. Specializing in artisan coffee, wood-fired gastronomy, and peaceful escapes.",
    socialLinks: [
      { platform: "Instagram", url: "#", label: "Instagram" },
      { platform: "Facebook", url: "#", label: "Facebook" },
      { platform: "Twitter", url: "#", label: "Twitter" }
    ],
    quickLinks: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Menu", href: "#menu" },
      { label: "Gallery", href: "#gallery" }
    ],
    copyright: "© 2026 Forest House Cafe. All rights reserved."
  }
};

export default siteConfig;
