export const EVENT_CATEGORIES = [
  {
    id: "weddings",
    heritageLabel: "SHUBH VIVAH",
    title: "Weddings & Pre-Wedding Celebrations",
    shortDesc:
      "Architectural mandaps, marigold & mogra floral artistry, sangeet stages, and coordinated hospitality for every wedding milestone.",
    accent: "#F4B942",
    motif: "mandap",
    events: [
      "Engagement Ceremony",
      "Ring Ceremony",
      "Haldi Ceremony",
      "Mehendi Ceremony",
      "Sangeet Night",
      "Wedding Ceremony",
      "Wedding Reception",
      "Pre-Wedding Celebration",
      "Post-Wedding Party",
      "Destination Wedding",
      "Bridal Shower",
    ],
  },
  {
    id: "family-traditions",
    heritageLabel: "PARAMPARA",
    title: "Family & Sacred Traditions",
    shortDesc:
      "Warmth-filled home and banquet styling honoring sacred family blessings, milestones, and cultural rituals.",
    accent: "#FF8A1E",
    motif: "kalash",
    events: [
      "Bachelor Party",
      "Bachelorette Party",
      "Family Get-Together",
      "Wedding Anniversary Function",
      "Baby Shower",
      "Godh Bharai",
      "Naming Ceremony",
      "Mundan Ceremony",
      "Housewarming Ceremony",
      "Griha Pravesh",
    ],
  },
  {
    id: "anniversaries",
    heritageLabel: "MILAN & PREM",
    title: "Anniversaries & Romantic Experiences",
    shortDesc:
      "Intimate candlelight dinners, thoughtful proposal setups, and Silver & Golden Jubilee milestone celebrations.",
    accent: "#D92658",
    motif: "candlelight",
    events: [
      "Wedding Anniversary",
      "First Anniversary",
      "Silver Jubilee Anniversary",
      "Golden Jubilee Anniversary",
      "Romantic Dinner Setup",
      "Surprise Date Planning",
      "Marriage Proposal",
      "Engagement Anniversary",
      "Couple Photoshoot Event",
      "Valentine's Day Celebration",
      "Private Candlelight Dinner",
    ],
  },
  {
    id: "birthdays",
    heritageLabel: "JASHN & UTSAV",
    title: "Birthdays & Social Milestones",
    shortDesc:
      "Custom balloon installations, poolside & rooftop setups, milestone birthdays, retirement tributes, and reunions.",
    accent: "#38BDF8",
    motif: "rooftop",
    events: [
      "Child's Birthday Party",
      "Adults' Birthday Party",
      "Surprise Birthday Party",
      "Theme Birthday Party",
      "Luxury Birthday Party",
      "Pool Birthday Party",
      "Rooftop Birthday Party",
      "Half Birthday Celebration",
      "Sweet 16 & 17 Birthday Party",
      "18 to 50 Birthday Party",
      "Retirement Party",
      "Farewell Party",
      "Welcome Party",
      "Reunion Party",
    ],
  },
];

export const ALL_EVENTS = EVENT_CATEGORIES.flatMap((cat) => cat.events);

export const CRAFTSMANSHIP_HIGHLIGHTS = [
  {
    id: "floral",
    title: "Genda & Mogra Floral Art",
    description: "Hand-strung marigold torans, fragrant jasmine drapes, and traditional brass urli styling.",
  },
  {
    id: "jharokha",
    title: "Royal Jharokha Mandaps",
    description: "Mughal-inspired arched frames paired with warm chandelier, lantern, and diya lighting.",
  },
  {
    id: "scale",
    title: "Intimate to Destination Celebrations",
    description: "Thoughtful spatial design scaled for living rooms, terraces, clubhouses, and destination venues.",
  },
  {
    id: "styling",
    title: "Thoughtful Event Styling",
    description: "Cohesive colour palettes, tablescapes, and photo backdrops tailored to your occasion.",
  },
];

export const AESTHETIC_INSPIRATIONS = [
  {
    id: "stage",
    title: "Royal Wedding Stage",
    category: "Wedding Concept",
    caption: "Layered ivory drapes, crystal chandeliers, and antique gold jharokha arches.",
    aspect: "tall",
    palette: ["#182B66", "#C89A45", "#FFF8EC"],
    motif: "stage",
  },
  {
    id: "haldi",
    title: "Sunlit Haldi & Mehendi Courtyard",
    category: "Pre-Wedding Concept",
    caption: "Cascading saffron marigold garlands, brass urlis, and hand-painted cushions.",
    aspect: "wide",
    palette: ["#451A03", "#FF8A1E", "#F4B942"],
    motif: "haldi",
  },
  {
    id: "mandap",
    title: "Floral Mandap Architecture",
    category: "Ceremony Concept",
    caption: "Fresh mogra strings and sculptural floral pillars framing sacred vows.",
    aspect: "square",
    palette: ["#1E1B4B", "#F4B942", "#FFF8EC"],
    motif: "mandap",
  },
  {
    id: "candlelight",
    title: "Private Candlelight Dinner",
    category: "Romantic Concept",
    caption: "Warm pillar candles, blush roses, and intimate terrace tablescapes at twilight.",
    aspect: "tall",
    palette: ["#3B0722", "#D92658", "#F8E3A3"],
    motif: "candlelight",
  },
  {
    id: "proposal",
    title: "Signature Marriage Proposal",
    category: "Proposal Concept",
    caption: "Illuminated floral aisle, soft fairy lights, and a bespoke keepsake backdrop.",
    aspect: "square",
    palette: ["#2E1065", "#D92658", "#F4B942"],
    motif: "proposal",
  },
  {
    id: "birthday",
    title: "Rooftop Birthday Installation",
    category: "Social Milestone",
    caption: "Organic metallic & indigo balloon artistry with warm lounge lighting.",
    aspect: "wide",
    palette: ["#0C4A6E", "#38BDF8", "#F4B942"],
    motif: "birthday",
  },
  {
    id: "anniversary",
    title: "Golden Jubilee Celebration",
    category: "Milestone Anniversary",
    caption: "Heirloom floral framing and warm celebratory lighting for 25th & 50th anniversaries.",
    aspect: "square",
    palette: ["#31102F", "#C89A45", "#FFF8EC"],
    motif: "anniversary",
  },
  {
    id: "reception",
    title: "Grand Reception Tablescape",
    category: "Evening Reception",
    caption: "Candlelit dining, layered brass accents, and refined floral centerpieces.",
    aspect: "wide",
    palette: ["#0A1334", "#C89A45", "#CBD5F0"],
    motif: "reception",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Understand the client's vision, occasion, preferences, and expectations.",
  },
  {
    number: "02",
    title: "Design",
    description: "Create the event concept, theme, decoration direction, and experience.",
  },
  {
    number: "03",
    title: "Coordinate",
    description: "Manage the planning, vendors, venue coordination, and execution details.",
  },
  {
    number: "04",
    title: "Celebrate",
    description: "Deliver a memorable celebration while the client enjoys the occasion.",
  },
];

export const WHY_PILLARS = [
  {
    title: "Personalized Celebration Planning",
    description: "Every occasion is shaped around your family traditions, story, and preferred style.",
  },
  {
    title: "Thoughtful Creative Styling",
    description: "Curated palettes, floral textures, and lighting that elevate your venue naturally.",
  },
  {
    title: "Attention to Detail",
    description: "From welcome signage and torans to table accents, every element is carefully finished.",
  },
  {
    title: "Flexible Event Concepts",
    description: "Adaptable setups crafted for intimate home gatherings, rooftops, banquets, and resorts.",
  },
  {
    title: "Dedicated Coordination",
    description: "Clear communication and structured timelines so planning feels calm and transparent.",
  },
  {
    title: "Memorable Guest Experiences",
    description: "Warm hospitality and photo-ready spaces designed for guests of every generation.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "What types of events does EVENT.9TEEN organize?",
    a: "EVENT.9TEEN organizes 46+ celebration formats across Weddings & Pre-Wedding ceremonies (Engagement, Ring, Haldi, Mehendi, Sangeet, Wedding, Reception, Destination Wedding, Bridal Shower), Family & Sacred Traditions (Bachelor/Bachelorette, Family Get-Together, Baby Shower, Godh Bharai, Naming, Mundan, Housewarming, Griha Pravesh), Anniversaries & Romantic Experiences (First, Silver & Golden Jubilee, Candlelight Dinners, Marriage Proposals), and Birthdays & Social Milestones (Kids, Adults, Pool, Rooftop, Sweet 16, Retirement, Farewell, Welcome, and Reunion parties).",
  },
  {
    q: "Can I customize the decoration and theme according to my preferences?",
    a: "Yes. Every event concept—including floral choices, colour palettes, stage or mandap architecture, and lighting—is tailored to your occasion, venue layout, and personal preferences.",
  },
  {
    q: "Do you handle intimate celebrations as well as large-scale events?",
    a: "Yes. We style both intimate home celebrations (such as Griha Pravesh, Godh Bharai, surprise proposals, and private candlelight dinners) and larger multi-function weddings, receptions, and milestone galas.",
  },
  {
    q: "How can I discuss my event requirements and receive a quotation?",
    a: "You can submit your celebration brief in the form above or message us directly on WhatsApp at +91 9054432257. Our team will review your event type, date, venue, and preferences to discuss concepts and availability.",
  },
];
