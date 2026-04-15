export const contactDetails = {
  email: "nehal@theweddingworks.co",
  phone: "+91 91674 67675",
  instagram: "https://www.instagram.com/",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const homeSequence = [
  {
    title: "Celebrate",
    copy:
      "Weddings and milestone events shaped with emotional warmth, intentional atmosphere, and a guest experience that feels effortless from arrival to farewell.",
  },
  {
    title: "Curate",
    copy:
      "Destinations, venues, design language, ceremony flow, decor, and hospitality are selected with a clear point of view instead of a catalogue mindset.",
  },
  {
    title: "Commemorate",
    copy:
      "Whether intimate or multi-day, every event is planned to hold memory beautifully and leave a lasting sense of occasion.",
  },
];

export const projectCards = [
  {
    slug: "gitika-varun",
    title: "Gitika & Varun",
    category: "Antalya, Turkey",
    description:
      "A destination wedding layered with floral canopies, elegant ceremony styling, and immersive guest hospitality.",
    overview:
      "A destination celebration envisioned with romantic florals, warm hospitality, and refined planning woven through every guest touchpoint.",
  },
  {
    slug: "shloka-akash-ambani",
    title: "Shloka & Akash Ambani",
    category: "Mumbai, India",
    description:
      "A grand wedding celebration designed with high-detail staging, immersive decor, and polished event flow.",
    overview:
      "An expansive wedding narrative built around scale, elegance, and meticulous orchestration across every ceremonial and social moment.",
  },
  {
    slug: "aneree-elton",
    title: "Aneree & Elton",
    category: "Mumbai, India",
    description:
      "A wedding story shaped through warm rituals, elegant portrait moments, and beautifully orchestrated guest experiences.",
    overview:
      "A richly emotional celebration balancing intimate rituals, portrait-worthy design, and a guest journey that felt natural throughout.",
  },
  {
    slug: "sachin-savita-25th-anniversary",
    title: "Sachin & Savita's 25th Anniversary",
    category: "Siliguri, India",
    description:
      "A milestone anniversary celebration with dramatic lighting, festive installations, and celebratory atmosphere.",
    overview:
      "A silver anniversary evening designed to feel festive, heartfelt, and visually memorable from arrival to final toast.",
  },
  {
    slug: "rustomjee-building-launch",
    title: "Rustomjee Building Launch",
    category: "Mumbai, India",
    description:
      "A launch event delivered with precise logistics, brand-sensitive presentation, and seamless hosting energy.",
    overview:
      "A launch experience shaped with brand sensitivity, disciplined production planning, and guest-facing polish.",
  },
  {
    slug: "shristi-anshu",
    title: "Shristi & Anshu",
    category: "Chandigarh & Mumbai",
    description:
      "A joyful wedding celebration balancing intimacy, color, and a visually rich sense of occasion.",
    overview:
      "A color-rich celebration that held on to intimacy while still feeling festive, elevated, and visually layered.",
  },
  {
    slug: "sameeksha-tanmay",
    title: "Sameeksha & Tanmay",
    category: "Alibaug",
    description:
      "A sparkling celebration framed by performance moments, grand entrances, and refined wedding styling.",
    overview:
      "A wedding with strong performance energy, dramatic reveals, and a polished design language throughout the guest experience.",
  },
  {
    slug: "pri-ritvik",
    title: "Pri & Ritvik",
    category: "Mahabaleshwar & Mumbai",
    description:
      "A destination wedding set against sweeping views with ceremony design rooted in natural beauty.",
    overview:
      "A destination affair that leaned into sweeping landscapes, clean ceremony composition, and quietly elegant planning.",
  },
  {
    slug: "tarini-alex",
    title: "Tarini & Alex",
    category: "Alibaug & Mumbai",
    description:
      "A cross-cultural wedding narrative designed to feel warm, personal, and visually effortless.",
    overview:
      "A cross-cultural celebration crafted with warmth, narrative sensitivity, and a visual rhythm that felt effortless.",
  },
  {
    slug: "luba-oleg",
    title: "Luba & Oleg",
    category: "Herzliya, Israel",
    description:
      "A seaside celebration with elegant floral framing, international hospitality, and destination ease.",
    overview:
      "A coastal destination wedding shaped with international hospitality, floral softness, and a calm planning backbone.",
  },
  {
    slug: "vidhi-vishal",
    title: "Vidhi & Vishal",
    category: "Lonavala, India",
    description:
      "An atmospheric celebration built around lighting, evening mood, and layered guest experience.",
    overview:
      "A mood-led celebration that used lighting, night-time energy, and guest choreography to create atmosphere.",
  },
  {
    slug: "hemaji-60th-bday-party",
    title: "Hemaji's 60th Bday Party",
    category: "Mumbai",
    description:
      "A milestone birthday celebration planned with warmth, detail, and a joyful sense of occasion.",
    overview:
      "A milestone birthday gathering planned to feel generous, elegant, and full of warmth across every detail.",
  },
];

export const projectDetailSections = [
  {
    title: "Highlights",
    description:
      "Hero imagery, celebration details, and cinematic moments can be featured here to tell the story of the event.",
  },
  {
    title: "Gallery",
    description:
      "This section is designed for a larger image spread with portrait, landscape, and close-detail moments from the project.",
  },
  {
    title: "Films",
    description:
      "Short event films, teaser reels, and walkthrough videos can be embedded here for a richer storytelling experience.",
  },
];

export function getProjectBySlug(slug) {
  return projectCards.find((project) => project.slug === slug);
}

export const services = [
  {
    title: "Wedding Planning",
    points: [
      "Comprehensive planning from the first briefing to the final guest departure.",
      "Budgeting, vendor coordination, timelines, and seamless oversight across every moving part.",
    ],
  },
  {
    title: "Destination Curation",
    points: [
      "Venue scouting and destination selection shaped around mood, logistics, and guest experience.",
      "Travel-sensitive planning that balances atmosphere with practical ease.",
    ],
  },
  {
    title: "Design And Decor Direction",
    points: [
      "Concept development, event styling, and layered decor tailored to your story rather than a template.",
      "Bespoke environments built with texture, tone, floral composition, and production detail.",
    ],
  },
  {
    title: "Production And Logistics",
    points: [
      "Schedules, permissions, movement plans, backstage coordination, and event-day management under one roof.",
      "A polished experience for both hosts and guests, even across multi-day formats.",
    ],
  },
  {
    title: "Celebration Management",
    points: [
      "Support for birthdays, anniversaries, private parties, store launches, and intimate social events.",
      "The same refined planning language applied beyond weddings.",
    ],
  },
];

export const signatureNotes = [
  "Destination weddings with end-to-end planning and event management.",
];

export const aboutMoments = [
  "Ishaara Events believes every celebration should feel deeply personal, visually memorable, and effortless to experience.",
  "The studio was built around the idea that planning can be calm, design can be intentional, and execution can still feel warm and human.",
  "Whether a wedding spans several days or a smaller gathering marks one meaningful milestone, the work begins by understanding what the occasion should feel like.",
];

export const seo = {
  home: {
    title: "Ishaara Events | Elegant Wedding Planning & Destination Celebrations",
    description:
      "Ishaara Events creates elegant weddings, destination celebrations, and bespoke event experiences with refined planning, decor direction, and seamless execution.",
  },
  projects: {
    title: "Projects | Ishaara Events Wedding Portfolio",
    description:
      "Browse curated wedding and celebration concepts by Ishaara Events, from destination weddings and mehendi functions to intimate milestone gatherings.",
  },
  services: {
    title: "Services | Wedding Planning, Decor & Event Management",
    description:
      "Explore Ishaara Events services including wedding planning, destination curation, decor direction, production logistics, and celebration management.",
  },
  about: {
    title: "About | Ishaara Events",
    description:
      "Learn about Ishaara Events, a design-led event studio creating warm, elegant, and meaningful weddings and celebrations.",
  },
  contact: {
    title: "Contact | Plan Your Celebration With Ishaara Events",
    description:
      "Get in touch with Ishaara Events to begin planning your wedding, destination celebration, or bespoke private event.",
  },
};
