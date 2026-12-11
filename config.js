/**
 * ============================================================================
 * CLIENT WEBSITE CONFIGURATION (₹10,000 TIER TEMPLATE)
 * ============================================================================
 * How to deliver to a paying client:
 * 1. Copy the entire `template/` folder into a new folder for that client.
 * 2. Change `demoMode: false` below to hide the top Demo Switcher Bar.
 * 3. Update the gym's details, exact membership fees, coaches & photo URL.
 * ============================================================================
 */

window.GYM_CONFIG = {
  // Set to `false` when delivering the final website to a paying client
  demoMode: true,

  // Your Agency Contact (Used by selector.html so clients can WhatsApp their style choices to you)
  agencyName: "Your Web Studio",
  agencyWhatsappNumber: "", // Optional: e.g. "919830012345" (leave "" to copy summary / open WhatsApp without fixed recipient)

  // 3-Color Theme Presets (Primary + Secondary + Complementary):
  // "obsidian-gold" | "carbon-amber" | "slate-emerald" | "iron-crimson"
  theme: "obsidian-gold",

  // Eye-Catching Font Pairings:
  // "kinetic" (Syne + Instrument Serif + Plus Jakarta Sans)
  // "brutal-sport" (Bebas Neue + DM Sans)
  // "editorial-club" (Outfit + Cormorant Garamond + Manrope)
  fontPreset: "kinetic",

  // Animation Level (easy toggle if the buyer wants motion or a clean static site):
  // "rich" (scroll reveals, floating pass, 3D tilt, button sheen, ambient orbs)
  // "subtle" (gentle scroll fades & marquee only)
  // "off" (zero motion / completely static)
  animations: "rich",

  // Core Business Details (Overridden automatically in Demo Mode when ?gym=slug is used)
  name: "AltFit",
  area: "Behala, Kolkata",
  address: "287 Dhopapara, Parnasree Palli, Behala, Kolkata 700060",
  phoneDisplay: "062903 25416",
  whatsappNumber: "916290325416", // Format: 91 + 10-digit mobile number (no + or spaces)
  instagramHandle: "@altfit_parnasree",
  instagramUrl: "https://www.instagram.com/altfit_parnasree/",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=AltFit+Behala+Kolkata",

  // Optional Hero Photo (leave "" for sleek dark architectural card, or paste a real gym photo URL)
  heroImageUrl: "",

  // Hero Copy
  badgeText: "Accepting New Members • Free 1-Day Trial Pass",
  heroHeadlinePrefix: "Build Real Strength in",
  heroHeadlineItalicWord: "Real",
  heroSubheadline:
    "Modern strength equipment, dedicated cardio zone, and supportive local coaching built for fat loss, muscle gain, and everyday energy.",

  // Timings & Highlights
  timings: "Mon–Sat: 6:00 AM – 10:00 PM • Sun: 7:00 AM – 1:00 PM",
  stats: [
    { value: "6 AM – 10 PM", label: "Flexible Daily Slots" },
    { value: "1-on-1", label: "Personal Coaching" },
    { value: "Free Trial", label: "Walk-In Assessment" }
  ],

  // About Section
  aboutTitle: "Designed for Consistency, Built for Kolkata",
  aboutParagraph1:
    "Whether you are stepping into a gym for the first time or chasing a new personal best, our training floor combines clean, well-maintained machines with coaches who actually guide your form.",
  aboutParagraph2:
    "No guesswork, no intimidating crowds—just structured workouts, practical Indian diet advice, and flexible morning and evening batches that fit work or college schedules.",
  aboutStats: [
    { value: "100%", label: "Beginner Friendly" },
    { value: "AC Floor", label: "Sanitized Equipment" },
    { value: "Morning & Eve", label: "Trainer Support" },
    { value: "Custom Plans", label: "Fat Loss & Strength" }
  ],

  // Membership Pricing
  // In Demo Mode, set `showExactPrices: false` so you never display guessed fees to a prospect.
  // Once the client pays and shares their real fee card, set `showExactPrices: true` and update prices below!
  showExactPrices: false,
  plans: [
    {
      name: "General Fitness",
      description: "Full floor access for strength & cardio workouts",
      featured: false,
      prices: {
        monthly: "₹1,200*",
        quarterly: "₹3,200*",
        annual: "₹10,500*"
      },
      features: [
        "Full strength & free-weight floor access",
        "Treadmills, bikes & cardio section",
        "Initial workout orientation",
        "Morning & evening flexible entry"
      ]
    },
    {
      name: "All-Access + Diet Guide",
      description: "Our most chosen plan for visible body transformation",
      featured: true,
      badge: "Most Popular",
      prices: {
        monthly: "₹1,800*",
        quarterly: "₹4,800*",
        annual: "₹15,500*"
      },
      features: [
        "Everything in General Fitness",
        "Customized workout split every 6 weeks",
        "Practical Bengali/Indian meal plan",
        "Monthly body composition check-in",
        "Priority WhatsApp coach support"
      ]
    },
    {
      name: "1-on-1 Personal Training",
      description: "Dedicated coach beside you for every single rep",
      featured: false,
      prices: {
        monthly: "₹5,500*",
        quarterly: "₹14,500*",
        annual: "₹48,000*"
      },
      features: [
        "Dedicated certified personal trainer",
        "Form correction & injury-safe progression",
        "Weekly fat-loss / strength tracking",
        "Custom nutrition & recovery coaching"
      ]
    }
  ],

  // Coaches / Pillars (Customize with real coach names & specialties for paying clients)
  coaches: [
    {
      initials: "HC",
      role: "Head Strength Coach",
      name: "Strength & Hypertrophy Lead",
      bio: "Focuses on safe compound lifting, posture correction, and sustainable progressive overload for beginners and lifters."
    },
    {
      initials: "FL",
      role: "Transformation & Cardio",
      name: "Fat Loss & Conditioning Coach",
      bio: "Designs high-energy metabolic routines and sustainable Indian diet habits without extreme crash dieting."
    },
    {
      initials: "PT",
      role: "Mobility & Nutrition",
      name: "Personal Training & Diet Desk",
      bio: "Helps working professionals, students, and homemakers stay consistent with 45-minute focused sessions."
    }
  ],

  // Testimonials (Replace with client's real Google review quotes before final handover)
  reviews: [
    {
      quote:
        "Clean equipment, supportive trainers, and zero pushy sales. My evening batch helped me stay consistent for 6 months straight.",
      author: "Arjun S.",
      tag: "Demo Review • Replace with Client Google Review"
    },
    {
      quote:
        "As a complete beginner, I was nervous on day one—the coach walked me through every machine and gave a simple diet chart.",
      author: "Priya M.",
      tag: "Demo Review • Replace with Client Google Review"
    },
    {
      quote:
        "Best value gym in the neighborhood. Great atmosphere during morning hours and machines are always well maintained.",
      author: "Ritwik D.",
      tag: "Demo Review • Replace with Client Google Review"
    }
  ],

  // FAQ Accordion
  faqs: [
    {
      q: "I am a complete beginner. Can I join?",
      a: "Yes! Most of our members started from scratch. During your free trial and first week, a floor coach teaches you proper machine setup, breathing, and form."
    },
    {
      q: "How do I book my free 1-day trial pass?",
      a: "Fill out the short form below or click any WhatsApp button on this page. Pick morning or evening, and we will confirm your slot on WhatsApp in minutes."
    },
    {
      q: "What are the morning and evening gym timings?",
      a: "We open early at 6:00 AM for working professionals and students, and stay open until 10:00 PM Monday to Saturday (with Sunday morning sessions)."
    },
    {
      q: "Do you provide diet charts or personal training?",
      a: "Yes—we offer practical Indian/Bengali diet guidance tailored to vegetarian or non-vegetarian preferences, plus optional 1-on-1 personal training."
    },
    {
      q: "Are there separate or comfortable slots for women?",
      a: "Yes, our floor is a safe, respectful unisex space with attentive coaches, clean changing areas, and guided beginner onboarding."
    },
    {
      q: "Can I pause/freeze my membership if I travel?",
      a: "Multi-month and annual plans support travel pause options. Message us on WhatsApp to confirm the exact freeze policy for your chosen plan."
    }
  ]
};
