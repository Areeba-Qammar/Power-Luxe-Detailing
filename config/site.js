// ============================================================
// POWERLUXE DETAILING, single source of truth for the site.
// Edit anything here and the whole site updates.
// ============================================================

// Swap this when you attach a real domain. Metadata, OpenGraph,
// sitemap, robots, and JSON-LD all derive from it.
export const SITE_URL = "https://powerluxe-detailing.vercel.app";

export const site = {
  name: "PowerLuxe Detailing",
  legalName: "PowerLuxe Detailing - Mobile Auto Detailing",
  tagline: "Showroom shine, delivered to your driveway.",
  description:
    "PowerLuxe Detailing is a mobile auto detailing service for Phoenix and Glendale, AZ. Interior, exterior, and full details plus ceramic protection. We come to you.",
  trade: "Mobile Auto Detailing",

  // Contact
  phone: "+1 602-209-3330",
  phoneDial: "+16022093330", // used for tel: and sms: links
  email: "powerluxedetailing@gmail.com", // placeholder, swap when ready

  // Location
  baseCity: "Phoenix, AZ",
  serviceAreas: ["Phoenix", "Glendale"],
  geo: { lat: 33.5287915, lng: -112.2014362 },
  mapsUrl:
    "https://www.google.com/maps/place/PowerLuxe+Detailing-+Mobile+Auto+Detailing/@33.5287915,-112.2014362,17z",

  hours: "Mon to Sat, 7am to 7pm",

  // Brand colors (also mirrored in tailwind.config.js)
  colors: {
    base: "#0B0D12",
    surface: "#151A23",
    accent: "#E5B24A",
    text: "#F5F2EB",
    muted: "#8E97A3",
  },

  // Trust strip stats
  stats: [
    { value: 250, suffix: "+", label: "Cars detailed" },
    { value: 5, suffix: ".0", label: "Google rating" },
    { value: 100, suffix: "%", label: "Mobile, we come to you" },
    { value: 7, suffix: "", label: "Days a week" },
  ],

  // Service packages
  services: [
    {
      id: "interior",
      name: "Interior Detail",
      price: 120,
      image: "/images/sonata-interior.webp",
      pos: "50% 55%",
      blurb:
        "Deep vacuum, steam clean, shampoo and extraction, leather and trim conditioning, glass, and a fresh finish.",
      features: ["Full vacuum + steam", "Shampoo & extraction", "Leather conditioning", "Interior glass"],
    },
    {
      id: "exterior",
      name: "Exterior Detail",
      price: 90,
      image: "/images/camry-gold-side.webp",
      pos: "68% 62%",
      blurb:
        "Foam bath, hand wash, wheel and tire deep clean, bug and tar removal, spray sealant, and tire shine.",
      features: ["Foam hand wash", "Wheels & tires", "Bug + tar removal", "Spray sealant"],
    },
    {
      id: "full",
      name: "Full Detail",
      price: 180,
      image: "/images/camry-front-doors.webp",
      pos: "50% 68%",
      blurb:
        "The complete PowerLuxe treatment, interior and exterior packages combined at a bundled price.",
      features: ["Everything in Interior", "Everything in Exterior", "Door jambs", "Final inspection"],
      popular: true,
    },
    {
      id: "ceramic",
      name: "Luxe Ceramic Package",
      price: 299,
      image: "/images/mclaren-front.webp",
      pos: "50% 74%",
      blurb:
        "Full detail plus a one-year ceramic sealant for deep gloss and lasting protection against the Arizona sun.",
      features: ["Full detail included", "Paint decontamination", "1-year ceramic sealant", "Hydrophobic finish"],
    },
  ],

  addons: [
    { name: "Pet hair removal", price: 35 },
    { name: "Engine bay detail", price: 40 },
    { name: "Headlight restoration", price: 50 },
    { name: "Odor treatment", price: 45 },
  ],

  // Reviews (demo placeholders, swap in your real Google reviews)
  reviews: [
    {
      name: "Marcus T.",
      city: "Phoenix",
      stars: 5,
      text: "They came to my office and my car looked better than the day I bought it. Wheels, interior, everything spotless.",
    },
    {
      name: "Alyssa R.",
      city: "Glendale",
      stars: 5,
      text: "Two kids and a dog had destroyed my seats. PowerLuxe got every stain and all the pet hair out. It smells brand new.",
    },
    {
      name: "Devon K.",
      city: "Phoenix",
      stars: 5,
      text: "Booked the ceramic package for my BMW. The water just rolls off now and the gloss is unreal. Worth every penny.",
    },
    {
      name: "Sandra M.",
      city: "Glendale",
      stars: 5,
      text: "On time, professional, and careful with every panel. The before and after difference was night and day.",
    },
    {
      name: "Jorge A.",
      city: "Phoenix",
      stars: 5,
      text: "Easiest detail I have ever booked. They pulled up, hooked up, and two hours later my truck was showroom clean.",
    },
  ],

  // Social links (placeholders except Maps, edit anytime)
  socials: [
    { id: "instagram", label: "Instagram", url: "https://instagram.com/powerluxedetailing" },
    { id: "facebook", label: "Facebook", url: "https://facebook.com/powerluxedetailing" },
    {
      id: "maps",
      label: "Google Maps",
      url: "https://www.google.com/maps/place/PowerLuxe+Detailing-+Mobile+Auto+Detailing/@33.5287915,-112.2014362,17z",
    },
  ],

  // Before / after pairs (before images are demo renders, swap for real ones)
  beforeAfter: [
    {
      label: "Dash & cockpit",
      before: "/images/camry-dash-wide-before.webp",
      after: "/images/camry-dash-wide.webp",
    },
    {
      label: "Front seats",
      before: "/images/camry-front-seats-before.webp",
      after: "/images/camry-front-seats.webp",
    },
  ],

  // Rub-to-clean interactive
  rubToClean: {
    before: "/images/x5-interior-before.webp",
    after: "/images/x5-interior.webp",
    cloth: "/images/wipe.png",
  },

  // Marquee + portfolio imagery
  // pos is an optional CSS object-position, used to keep the car centered
  // when a photo gets cropped into a fixed frame.
  marquee: [
    { src: "/images/mclaren-front.webp", alt: "McLaren Artura detailed in a Phoenix driveway", pos: "50% 72%" },
    { src: "/images/x5-interior.webp", alt: "BMW X5 interior with ambient lighting after detail" },
    { src: "/images/camry-front-seats.webp", alt: "Fabric seats shampooed and extracted" },
    { src: "/images/bmw-135-front.webp", alt: "Blue BMW 135i convertible after full detail", pos: "50% 68%" },
    { src: "/images/bmw-1-interior.webp", alt: "BMW leather interior deep cleaned" },
    { src: "/images/audi-a3-dash.webp", alt: "Audi A3 dashboard after interior detail", pos: "50% 62%" },
    { src: "/images/camry-black-front.webp", alt: "Camry cabin detailed at night" },
    { src: "/images/camry-gold-side.webp", alt: "Sedan exterior washed and detailed", pos: "68% 62%" },
  ],
  portfolio: [
    { src: "/images/mclaren-front.webp", alt: "McLaren Artura mobile detail", pos: "50% 70%" },
    { src: "/images/sonata-interior.webp", alt: "Sonata interior deep cleaned" },
    { src: "/images/x5-interior.webp", alt: "BMW X5 ambient interior detail" },
    { src: "/images/bmw-135-front.webp", alt: "BMW 135i convertible exterior", pos: "50% 62%" },
    { src: "/images/bmw-1-interior.webp", alt: "BMW 1 Series leather interior" },
    { src: "/images/audi-a3-dash.webp", alt: "Audi A3 interior detail" },
    { src: "/images/camry-black-rear-seats.webp", alt: "Leather rear seats deep cleaned" },
    { src: "/images/camry-front-doors.webp", alt: "Camry full interior detail", pos: "50% 72%" },
  ],

  aboutImage: "/images/camry-open-door.webp",
  heroImage: "/images/bmw-135-front.webp",
  heroAlt: "Deep blue BMW 135i convertible detailed by PowerLuxe in Phoenix",
  heroCaption: "BMW 135i, Full Detail",

  // Booking form choices
  vehicleTypes: ["Sedan", "SUV / Crossover", "Truck", "Coupe / Sports", "Van / Minivan"],
};

export default site;
