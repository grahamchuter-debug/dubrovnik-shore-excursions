import type { ExcursionPage } from "./types";

const PORT_LOGISTICS =
  "Ships dock at Gruž (Gruz) commercial cruise terminal, 2.5 km from Pile Gate. Allow 10–15 minutes by taxi to the Old Town walls or 25–35 minutes on foot along the waterfront. Confirm your all-aboard time and keep a 60–90 minute buffer — summer queues at the city walls ticket office and Mount Srđ cable car can add 20–30 minutes to your return.";

export const excursions: ExcursionPage[] = [
  {
    slug: "dubrovnik-highlights",
    title: "Small Group Highlights of Dubrovnik",
    seoTitle: "Small Group Highlights of Dubrovnik Shore Excursion",
    metaDescription: "A four-hour small-group tour of Dubrovnik: the bridge panorama, Pile Gate, Stradun and the historic Old Town. €142 per person. Free cancellation more than 14 days before departure.",
    category: "Small group",
    tagline: "Four hours with a guide in the Old Town, then the rest of your port day is your own.",
    duration: "4 hours",
    priceLabel: "€142 per person",
    pace: "Easy",
    bestFor: "Cruise passengers who want a guided introduction to the Old Town",
    overview: "A four-hour small-group sightseeing tour with a guide, from the harbour view at the Dubrovnik bridge to Pile Gate, Stradun and the historic churches of the Old Town.",
    body: [
      "Your guide drives you to the Dubrovnik bridge for the harbour view, then walks with you from Pile Gate along Stradun. You hear the story of the city, the Cathedral of St. Blaise, the Church of St. Francis and the statue of Orlando.",
      "The group is small, so the guide can stay with you rather than speaking to a coach party. The tour lasts four hours. It does not include city walls admission or a cable car ticket.",
      "The meeting point is about a 12-minute taxi ride from the cruise port at Gruž. The taxi is not included, and the fare is about €10 each way. You also need a taxi back towards the ship after the tour."
    ],
    highlights: [
      "Four-hour guided sightseeing",
      "Small-group format, with personal attention from the guide",
      "Panoramic views from the Dubrovnik bridge",
      "Pile Gate and the historic Old Town",
      "Stradun and the historic architecture",
      "Local history, including the Cathedral of St. Blaise, the Church of St. Francis and the statue of Orlando"
    ],
    included: [
      "Small-group guiding for the four-hour tour"
    ],
    notIncluded: [
      "Taxi from the cruise port to the meeting point, and back, about 12 minutes and about €10 each way",
      "Food and drinks",
      "City walls admission",
      "Cable car tickets"
    ],
    portLogistics: "Ships dock at Gruž. Allow about 12 minutes by taxi to the meeting point. The taxi is not included. Guests must be able to step in and out of the vehicle and walk on old cobblestone streets. This excursion is not wheelchair accessible. Keep about 60 minutes in hand before your ship leaves, after the taxi back.",
    tips: [
      "Wear shoes you can walk in on cobblestones",
      "Bring water. Food and drinks are not included",
      "Free cancellation more than 14 days before the excursion. From 14 days before, the payment is not refunded. If we cannot provide the excursion, the payment is refunded in full"
    ],
    faqs: [
      {
        question: "How do I get to the meeting point?",
        answer: "The meeting point is about a 12-minute taxi ride from the cruise port. The taxi is not included. Allow about €10 each way, and the same for the return towards the ship.",
      },
      {
        question: "Is the tour wheelchair accessible?",
        answer: "No. Guests must step in and out of the vehicle and walk on cobblestone streets.",
      },
      {
        question: "Are the city walls or the cable car included?",
        answer: "No. This is a four-hour guided visit to the bridge, Pile Gate, Stradun and the historic Old Town. Walls admission and cable car tickets are not included.",
      }
    ],
    relatedExcursionSlugs: ["old-town-walking-tour", "city-walls-walking-tour", "cable-car-panorama"],
    relatedGuideSlugs: [],
    featured: true,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "city-walls-walking-tour",
    title: "City Walls Walking Tour",
    seoTitle: "Dubrovnik City Walls Shore Excursion from Gruž Cruise Port",
    metaDescription: "Walk Dubrovnik's medieval city walls from Gruž cruise port — skip-the-line entry, historian guide and cruise-timed return.",
    category: "Historic walking",
    tagline: "Two kilometres of ramparts — the definitive Dubrovnik experience with expert context.",
    duration: "3–4 hours",
    pace: "Active",
    bestFor: "Active travellers and first-timers who want the wall walk as their anchor",
    overview: "Two kilometres of ramparts — the definitive Dubrovnik experience with expert context.",
    body: [
      "Two kilometres of ramparts — the definitive Dubrovnik experience with expert context."
    ],
    highlights: [
      "Skip-the-line wall entry where available",
      "Minčeta Tower and Fort Bokar views",
      "Historian guide on Ragusa history",
      "Post-wall Old Town orientation"
    ],
    included: [
      "City walls ticket",
      "Licensed walking guide",
      "Transfer from Gruž on most tours"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Morning tours beat midday heat",
      "Bring water — no vendors on ramparts",
      "Hat and sunscreen mandatory in summer",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "How much walking is involved?",
        answer:
          "2 km on walls plus 1–2 km in Old Town — allow 8,000–10,000 steps.",
      },
      {
        question: "Suitable for fear of heights?",
        answer:
          "Wall path is wide but exposed — discuss with operator if anxious.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "old-town-walking-tour", "cable-car-panorama"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "old-town-walking-tour",
    title: "Old Town Walking Tour",
    seoTitle: "Dubrovnik Old Town Shore Excursion from Gruž Cruise Port",
    metaDescription: "Walk Dubrovnik's UNESCO Old Town from Gruž — Stradun, Rector's Palace, churches and side lanes with expert guide and return timing.",
    category: "Historic walking",
    tagline: "Marble Stradun, baroque facades and hidden lanes — the walled city on foot.",
    duration: "3–4 hours",
    pace: "Moderate",
    bestFor: "Culture lovers, short port calls and passengers who skip the wall circuit",
    overview: "Marble Stradun, baroque facades and hidden lanes — the walled city on foot.",
    body: [
      "Marble Stradun, baroque facades and hidden lanes — the walled city on foot."
    ],
    highlights: [
      "Stradun and Luža Square",
      "Rector's Palace and Sponza",
      "Side lanes and local courtyards",
      "St Blaise Church and Franciscan Monastery"
    ],
    included: [
      "Licensed walking guide",
      "Taxi to Pile on most tours",
      "Palace entry where stated"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Start early before multi-ship crowds",
      "Dress modestly for church visits",
      "Save shopping for post-tour free time",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Can I walk from the ship without a tour?",
        answer:
          "Yes — this tour adds context, palace entry and crowd navigation.",
      },
      {
        question: "Old Town without walls on a first visit?",
        answer:
          "Acceptable on short calls — but walls remain the top sight if hours allow.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "cable-car-panorama"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "cable-car-panorama",
    title: "Mount Srđ Cable Car Panorama",
    seoTitle: "Mount Srđ Cable Car Shore Excursion from Dubrovnik Cruise Port",
    metaDescription: "Ride the Dubrovnik cable car from Gruž cruise port — summit views, Imperial Fortress and Old Town walk with cruise-timed returns.",
    category: "Viewpoints",
    tagline: "Four minutes to the summit — Dubrovnik's most dramatic panorama above the walls.",
    duration: "3–4 hours",
    pace: "Relaxed",
    bestFor: "Photographers, limited-mobility passengers and panoramic view seekers",
    overview: "Four minutes to the summit — Dubrovnik's most dramatic panorama above the walls.",
    body: [
      "Four minutes to the summit — Dubrovnik's most dramatic panorama above the walls."
    ],
    highlights: [
      "Summit panorama over Old Town",
      "Imperial Fortress exterior",
      "Timed cable car tickets",
      "Optional Old Town walk"
    ],
    included: [
      "Cable car return ticket",
      "Guide and transport",
      "Return to Gruž"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Bring a layer — summit is breezy",
      "Check wind closures morning of",
      "Late afternoon suits photography on late sailings",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Cable car or walls?",
        answer:
          "Walls for medieval immersion; cable car for scale and photos. See our comparison guide.",
      },
      {
        question: "Worth it on a short call?",
        answer:
          "Yes — faster impact than walls if queues are managed.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "lokrum-island-excursion",
    title: "Lokrum Island Excursion",
    seoTitle: "Lokrum Island Shore Excursion from Dubrovnik Cruise Port",
    metaDescription: "Visit Lokrum Island from Gruž cruise port — boat transfer, swimming, peacocks and Benedictine ruins with cruise-timed returns.",
    category: "Islands",
    tagline: "Ten minutes by boat — peacocks, swimming and fortress views offshore.",
    duration: "4–5 hours",
    pace: "Relaxed",
    bestFor: "Nature lovers, swimmers and families wanting Adriatic water without long drives",
    overview: "Ten minutes by boat — peacocks, swimming and fortress views offshore.",
    body: [
      "Ten minutes by boat — peacocks, swimming and fortress views offshore."
    ],
    highlights: [
      "Lokrum ferry from Old Town harbour",
      "Swimming and botanical garden",
      "Fort Royal Dubrovnik viewpoint",
      "Peacocks and monastery ruins"
    ],
    included: [
      "Boat tickets",
      "Guide and harbour transfers",
      "Return to Gruž"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Water shoes for rocky swim entries",
      "Bring cash for island café",
      "First boat maximises island time",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Lokrum or Elafiti on a port day?",
        answer:
          "Lokrum fits standard calls; Elafiti needs longer hours.",
      },
      {
        question: "Can non-swimmers enjoy Lokrum?",
        answer:
          "Yes — peacocks, gardens and fortress views reward walkers.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "game-of-thrones-tour",
    title: "Game of Thrones Walking Tour",
    seoTitle: "Game of Thrones Dubrovnik Shore Excursion — King's Landing from Cruise Port",
    metaDescription: "Walk Game of Thrones filming locations in Dubrovnik from Gruž — Fort Lovrijenac, Jesuit Stairs and King's Landing with cruise-timed returns.",
    category: "Film & history",
    tagline: "Walk King's Landing — Fort Lovrijenac, Jesuit Stairs and harbour scenes with a fan guide.",
    duration: "3–4 hours",
    pace: "Moderate",
    bestFor: "Game of Thrones fans and pop-culture travellers",
    overview: "Walk King's Landing — Fort Lovrijenac, Jesuit Stairs and harbour scenes with a fan guide.",
    body: [
      "Walk King's Landing — Fort Lovrijenac, Jesuit Stairs and harbour scenes with a fan guide."
    ],
    highlights: [
      "Fort Lovrijenac — Red Keep",
      "Jesuit Stairs filming spot",
      "Harbour — Blackwater Bay angles",
      "Pile Gate and Stradun scenes"
    ],
    included: [
      "Licensed guide",
      "Lovrijenac entry where stated",
      "Transfer from Gruž on most tours"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Book early in peak season — popular tour",
      "Bring camera — guides know best angles",
      "Read historic siege context too",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Need to have seen every episode?",
        answer:
          "No — guides explain scenes in context for all viewers.",
      },
      {
        question: "GoT or historic tour?",
        answer:
          "GoT for fandom; historic for Ragusa heritage. See our comparison page.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "boat-trip-elafiti",
    title: "Elafiti Islands Boat Trip",
    seoTitle: "Elafiti Islands Boat Trip from Dubrovnik Cruise Port",
    metaDescription: "Cruise the Elafiti Islands from Gruž — Koločep, Lopud and Šipan swim stops with cruise-timed returns from Dubrovnik port.",
    category: "Boat trips",
    tagline: "Three islands, hidden coves — Adriatic island-hopping on a half-day cruise.",
    duration: "5–6 hours",
    pace: "Relaxed",
    bestFor: "Boat lovers, swimmers and passengers wanting water over wall walking",
    overview: "Three islands, hidden coves — Adriatic island-hopping on a half-day cruise.",
    body: [
      "Three islands, hidden coves — Adriatic island-hopping on a half-day cruise."
    ],
    highlights: [
      "Three-island Elafiti circuit",
      "Swim stops in sheltered coves",
      "Village walks on Lopud and Šipan",
      "Coastal views of Dubrovnik walls from sea"
    ],
    included: [
      "Boat trip ticket",
      "Guide on most packages",
      "Transfer to departure point"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Morning departures for calmer seas",
      "Bring swimwear and dry bag",
      "Have Old Town backup if weather cancels",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Elafiti or Lokrum?",
        answer:
          "Elafiti for island-hopping; Lokrum for a shorter offshore escape.",
      },
      {
        question: "Suitable for non-swimmers?",
        answer:
          "Yes — village walks and deck views still reward.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "family-dubrovnik",
    title: "Family Dubrovnik Excursion",
    seoTitle: "Family Dubrovnik Shore Excursion from Gruž Cruise Port",
    metaDescription: "Family-friendly Dubrovnik from Gruž — Lokrum peacocks, cable car, paced Old Town and beach stop with child-aware guides.",
    category: "Families",
    tagline: "Peacocks, cable car and short walks — Dubrovnik paced for mixed-age families.",
    duration: "5–6 hours",
    pace: "Relaxed",
    bestFor: "Families with children aged 5–14 and multi-generational groups",
    overview: "Peacocks, cable car and short walks — Dubrovnik paced for mixed-age families.",
    body: [
      "Peacocks, cable car and short walks — Dubrovnik paced for mixed-age families."
    ],
    highlights: [
      "Cable car summit visit",
      "Lokrum or Lapad beach option",
      "Paced Stradun walk for children",
      "Explicit return timing to Gruž"
    ],
    included: [
      "Family-specialist guide",
      "Transport from terminal",
      "Cable car or boat tickets where stated"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Pack snacks and sun hats",
      "Skip full wall circuit with under-eights",
      "Book private if group has mixed ages",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Minimum age for city walls?",
        answer:
          "No official minimum but full circuit is gruelling for under-eights — we route families differently.",
      },
      {
        question: "Stroller-friendly?",
        answer:
          "Old Town cobbles are difficult — Lapad and cable car better for strollers.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "food-wine-tour",
    title: "Dubrovnik Food & Wine Tour",
    seoTitle: "Dubrovnik Food & Wine Shore Excursion from Gruž Cruise Port",
    metaDescription: "Taste Dubrovnik on a food and wine shore excursion — Adriatic seafood, peka, Pelješac wines and konoba lunch timed to your ship.",
    category: "Food & wine",
    tagline: "Black risotto, peka and Pelješac wine — Dalmatian flavours in the walled city.",
    duration: "4–5 hours",
    pace: "Relaxed",
    bestFor: "Food lovers and couples wanting culinary depth on a port day",
    overview: "Black risotto, peka and Pelješac wine — Dalmatian flavours in the walled city.",
    body: [
      "Black risotto, peka and Pelješac wine — Dalmatian flavours in the walled city."
    ],
    highlights: [
      "Market and produce introduction",
      "Konoba lunch with Adriatic seafood",
      "Pelješac wine tastings",
      "Old Town side-lane restaurants"
    ],
    included: [
      "Food and wine tastings",
      "Licensed guide",
      "Lunch where stated",
      "Return to Gruž"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Flag dietary needs at booking",
      "Eat a light breakfast before multi-course tastings",
      "Cash tip appreciated in konobas",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Realistic on an 8-hour call?",
        answer:
          "Yes — this tour is designed as your primary activity.",
      },
      {
        question: "Vegetarian options?",
        answer:
          "Grilled vegetables, pasta and cheese plates available — notify when booking.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "independent-walking-guide",
    title: "Independent Old Town Walking Guide",
    seoTitle: "Independent Dubrovnik Old Town Guide from Gruž Cruise Port",
    metaDescription: "Self-guided Dubrovnik Old Town walk from Gruž — Pile Gate route, timings, taxi tips and return-to-ship planning for independent cruise passengers.",
    category: "Independent",
    tagline: "Taxi to Pile, walk Stradun, manage your own return — DIY Dubrovnik done right.",
    duration: "3–5 hours self-paced",
    pace: "Moderate",
    bestFor: "Confident independent walkers who want flexibility and lower cost",
    overview: "Taxi to Pile, walk Stradun, manage your own return — DIY Dubrovnik done right.",
    body: [
      "Taxi to Pile, walk Stradun, manage your own return — DIY Dubrovnik done right."
    ],
    highlights: [
      "Self-paced Stradun and side lanes",
      "Taxi logistics from Gruž explained",
      "Optional wall and cable car add-ons",
      "Return buffer checklist"
    ],
    included: [
      "Route map and timing guide",
      "Optional meet-and-walk guide on some packages",
      "Taxi booking assistance where stated"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Pre-book afternoon taxi back to Gruž",
      "Download offline Old Town map",
      "Carry euros for konobas and tickets",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Is DIY safe for cruise passengers?",
        answer:
          "Yes — Old Town is compact and tourist-friendly. Watch pickpockets in Stradun crowds.",
      },
      {
        question: "DIY walls in peak season?",
        answer:
          "Only with pre-booked timed tickets — otherwise join a wall tour.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "private-dubrovnik",
    title: "Private Dubrovnik Tour",
    seoTitle: "Private Dubrovnik Shore Excursion from Gruž Cruise Port",
    metaDescription: "Private Dubrovnik tour from Gruž — custom walls, cable car, Lokrum and Old Town routing with premium vehicle and flexible pacing.",
    category: "Private",
    tagline: "Your pace, your priorities — private vehicle and historian guide from the terminal.",
    duration: "Flexible — typically 6–8 hours",
    pace: "Relaxed",
    bestFor: "Families, limited mobility, premium travellers and mixed-interest groups",
    overview: "Your pace, your priorities — private vehicle and historian guide from the terminal.",
    body: [
      "Your pace, your priorities — private vehicle and historian guide from the terminal."
    ],
    highlights: [
      "Private vehicle from Gruž",
      "Custom itinerary sequencing",
      "Historian or specialist guide",
      "Timed attraction entries"
    ],
    included: [
      "Private guide",
      "Private vehicle",
      "Tickets where stated",
      "Ship-aware return scheduling"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Share mobility needs at booking",
      "Book two weeks ahead in August",
      "Confirm wall ticket availability early",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Worth the cost over group tours?",
        answer:
          "Yes for mixed ages, mobility limits or specific photo timing requests.",
      },
      {
        question: "Can private tours combine walls and Lokrum?",
        answer:
          "On 9+ hour calls — your guide will advise honestly.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  },
  {
    slug: "sunset-coastal-cruise",
    title: "Sunset Coastal Cruise",
    seoTitle: "Dubrovnik Sunset Coastal Cruise from Gruž Cruise Port",
    metaDescription: "Sunset cruise along Dubrovnik's walls from Gruž — golden-hour photography and Adriatic views for late-departure cruise ships.",
    category: "Boat trips",
    tagline: "Golden light on limestone walls — Dubrovnik from the Adriatic at dusk.",
    duration: "2–3 hours",
    pace: "Relaxed",
    bestFor: "Photographers and passengers on ships departing 18:00 or later",
    overview: "Golden light on limestone walls — Dubrovnik from the Adriatic at dusk.",
    body: [
      "Golden light on limestone walls — Dubrovnik from the Adriatic at dusk."
    ],
    highlights: [
      "Golden-hour wall photography from sea",
      "Fort Lovrijenac silhouette",
      "Adriatic sunset views",
      "Minimal walking required"
    ],
    included: [
      "Boat cruise ticket",
      "Transfer to departure point",
      "Drinks on premium packages"
    ],
    portLogistics: PORT_LOGISTICS,
    tips: [
      "Confirm ship departure before booking",
      "Bring a light jacket — breeze after sunset",
      "Wide-angle lens for wall panoramas",
      "Build my cruise planEnquire about this excursion"
    ],
    faqs: [
      {
        question: "Can I do walls and sunset cruise same day?",
        answer:
          "Yes on late departures — walls morning, cruise late afternoon.",
      },
      {
        question: "Which ships suit this tour?",
        answer:
          "Departure 18:00 or later with all-aboard 17:00+ — verify your schedule.",
      }
    ],
    relatedExcursionSlugs: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
    relatedGuideSlugs: [],
    featured: false,
    editorsChoice: false,
    availability: "available",
  }
];

export function getExcursionBySlug(slug: string) {
  return excursions.find((e) => e.slug === slug);
}

export function getAllExcursionSlugs() {
  return excursions.map((e) => e.slug);
}

export function getFeaturedExcursions() {
  return excursions.filter((e) => e.featured);
}

export function getEditorsChoiceExcursion() {
  return excursions.find((e) => e.editorsChoice);
}

export function getFutureExcursions() {
  return excursions.filter((e) => e.availability === "coming-soon");
}
