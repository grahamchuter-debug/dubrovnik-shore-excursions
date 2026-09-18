import type { FAQ, VisitorType } from "./types";

export const homepageHero = {
  title: "Dubrovnik Shore Excursions & Your Complete Cruise Planning Guide",
  subtitle: "Dubrovnik is one of Europe's most spectacular cruise destinations — a UNESCO-listed walled city above the Adriatic, with medieval ramparts, island escapes and the real King's Landing. Plan your port day before you sail.",
  description: "The definitive Dubrovnik cruise planning guide — shore excursions from Gruž port, UNESCO Old Town, city walls, Mount Srđ cable car, Lokrum Island, Game of Thrones locations, ship schedules and a personalised cruise planner.",
};

export const visitorTypes: VisitorType[] = [
  {
    id: "first-time",
    label: "First-time visitors",
    shortLabel: "First visit",
    description: "Walls, Old Town and Mount Srđ highlights timed from Gruž.",
    href: "/guides/dubrovnik-for-first-time-visitors",
    cta: "First-timer guide",
  },
  {
    id: "families",
    label: "Families",
    shortLabel: "Families",
    description: "Paced walls, cable car and Lokrum options that respect all-aboard.",
    href: "/guides/dubrovnik-for-families",
    cta: "Family guide",
  },
  {
    id: "history",
    label: "History lovers",
    shortLabel: "History",
    description: "Ragusa Republic heritage, walls and Fort Lovrijenac.",
    href: "/guides/dubrovnik-for-history-lovers",
    cta: "History guide",
  },
  {
    id: "independent",
    label: "Independent explorers",
    shortLabel: "Independent",
    description: "DIY walks from Gruž with realistic return buffers.",
    href: "/shore-excursions/independent-walking-guide",
    cta: "Independent options",
  },
];


export const coreSections = [
  {
    slug: "shore-excursions",
    number: "01",
    title: "Shore Excursions",
    description: "Walls, Old Town, Mount Srđ, Lokrum and boat trips timed from Gruž.",
    href: "/shore-excursions",
    cta: "Browse excursions",
  },
  {
    slug: "guides",
    number: "02",
    title: "Planning Guides",
    description: "UNESCO Old Town, walls, cable car and passenger-type advice.",
    href: "/guides",
    cta: "Read guides",
  },
  {
    slug: "cruise-port-guide",
    number: "03",
    title: "Cruise Port Guide",
    description: "Gruž terminal logistics, taxis to Pile Gate and return buffers.",
    href: "/cruise-port-guide",
    cta: "Port guide",
  },
  {
    slug: "cruise-planner",
    number: "04",
    title: "Cruise Planner",
    description: "Build a day plan around your ship times and interests.",
    href: "/cruise-planner",
    cta: "Start planner",
  },
];

export function getHomepageFaqs(): FAQ[] {
  return [
    {
      question: "How far is Dubrovnik Old Town from the cruise port?",
      answer:
        "About 2.5 km from Gruž terminal — 10–15 minutes by taxi or 25–35 minutes walking along the waterfront to Pile Gate.",
    },
    {
      question: "Can I walk the city walls on a Dubrovnik port day?",
      answer:
        "Yes on calls of 7+ usable hours. Allow 1.5–2.5 hours for the circuit plus transfer, with a 60–90 minute return buffer. Buy tickets online in peak season.",
    },
    {
      question: "Should I book a shore excursion or explore independently?",
      answer:
        "Old Town is excellent for independent walks. City walls, cable car and Lokrum benefit from pre-booked tickets or tours — see our DIY vs guided comparison.",
    },
    {
      question: "What is the best Dubrovnik excursion for first-timers?",
      answer:
        "Dubrovnik Highlights combining walls, Old Town and cable car on 8+ hour calls — or a focused Old Town walk on shorter calls. See our first-timer guide.",
    },
    {
      question: "Where do cruise ships dock in Dubrovnik?",
      answer:
        "At Gruž (Gruz) commercial cruise terminal, east of the Old Town. Confirm your cruise app for berth assignment — most ships dock directly at the terminal.",
    }
  ];
}
