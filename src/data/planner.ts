import { excursions } from "./excursions";

export interface PlannerInput {
  arrivalTime: string;
  departureTime: string;
  adults: number;
  children: number;
  interests: string[];
  mobility: "full" | "some" | "limited";
  budget: "budget" | "mid" | "premium";
  style: "guided" | "mix" | "diy";
}

export interface PlannerLink {
  label: string;
  href: string;
  why: string;
}

export interface PlannerResult {
  headline: string;
  summary: string;
  excursions: PlannerLink[];
  guides: PlannerLink[];
  logistics: PlannerLink[];
  dayPlan: { time: string; text: string }[];
  returnConfidence: "high" | "medium" | "low";
  note?: string;
}

export const INTEREST_OPTIONS = [
  { id: "walls", label: "City walls & Old Town" },
  { id: "views", label: "Cable car & viewpoints" },
  { id: "islands", label: "Lokrum & Elafiti" },
  { id: "got", label: "Game of Thrones" },
  { id: "food", label: "Food & wine" },
  { id: "families", label: "Family-friendly" },
  { id: "private", label: "Private / luxury" },
  { id: "independent", label: "Independent walking" },
];

const INTEREST_TO_EXCURSION: Record<string, string[]> = {
  walls: ["dubrovnik-highlights", "city-walls-walking-tour", "old-town-walking-tour"],
  views: ["cable-car-panorama", "dubrovnik-highlights", "sunset-coastal-cruise"],
  islands: ["lokrum-island-excursion", "boat-trip-elafiti", "sunset-coastal-cruise"],
  got: ["game-of-thrones-tour", "old-town-walking-tour", "dubrovnik-highlights"],
  food: ["food-wine-tour", "old-town-walking-tour", "private-dubrovnik"],
  families: ["family-dubrovnik", "cable-car-panorama", "lokrum-island-excursion"],
  private: ["private-dubrovnik", "dubrovnik-highlights", "food-wine-tour"],
  independent: ["independent-walking-guide", "old-town-walking-tour", "city-walls-walking-tour"],
};

function parseTime(t: string): number {
  if (!t) return 0;
  const [h, m] = t.split(":").map(Number);
  return h * 60 + (m || 0);
}

function hoursAshore(arrival: string, departure: string): number {
  const diff = parseTime(departure) - parseTime(arrival);
  return Math.max(0, diff / 60);
}

function excursionLink(slug: string, why: string): PlannerLink | null {
  const e = excursions.find((x) => x.slug === slug);
  if (!e) return null;
  const prefix = e.editorsChoice ? "Editor's Choice — " : "";
  return { label: `${prefix}${e.title}`, href: `/shore-excursions/${slug}`, why };
}

export function generateDubrovnikPlan(input: PlannerInput): PlannerResult {
  const { arrivalTime, departureTime, adults, children, interests, mobility, budget, style } = input;
  const hasKids = children > 0;
  const hours = hoursAshore(arrivalTime || "08:00", departureTime || "17:00");
  const shortDay = hours > 0 && hours < 6;
  const longDay = hours >= 9;

  const excSlugs: string[] = [];
  const pushSlug = (s: string) => {
    if (s && !excSlugs.includes(s)) excSlugs.push(s);
  };

  for (const interest of interests) {
    for (const s of INTEREST_TO_EXCURSION[interest] || []) pushSlug(s);
  }
  if (!excSlugs.length) {
    pushSlug("dubrovnik-highlights");
    pushSlug("old-town-walking-tour");
  }
  if (shortDay) {
    pushSlug("old-town-walking-tour");
    pushSlug("independent-walking-guide");
  }
  if (hasKids) pushSlug("family-dubrovnik");
  if (mobility === "limited") {
    pushSlug("cable-car-panorama");
    pushSlug("private-dubrovnik");
  }
  if (budget === "premium") pushSlug("private-dubrovnik");
  if (style === "diy") pushSlug("independent-walking-guide");

  const excLinks = excSlugs
    .map((s, i) =>
      excursionLink(
        s,
        i === 0
          ? "Best match for your hours ashore and interests from Gruž"
          : "Strong alternative depending on pace and buffers",
      ),
    )
    .filter(Boolean) as PlannerLink[];

  const guides: PlannerLink[] = [
    {
      label: "One day in Dubrovnik",
      href: "/guides/one-day-in-dubrovnik",
      why: "Realistic sequencing from Gruž for a single port day",
    },
    {
      label: "Dubrovnik for first-time visitors",
      href: "/guides/dubrovnik-for-first-time-visitors",
      why: "Where to start inside the walls",
    },
    {
      label: "DIY vs guided",
      href: "/compare/diy-vs-guided",
      why: "Honest trade-offs on return-to-ship confidence",
    },
  ];

  const logistics: PlannerLink[] = [
    {
      label: "Dubrovnik cruise port guide",
      href: "/cruise-port-guide",
      why: "Gruž terminal, taxis to Pile Gate and tender notes",
    },
    {
      label: "Ship schedules",
      href: "/ship-schedules/dubrovnik",
      why: "Check published calls before you lock excursions",
    },
  ];

  let returnConfidence: PlannerResult["returnConfidence"] = "high";
  if (shortDay || hours < 7) returnConfidence = "medium";
  if (hours > 0 && hours < 5) returnConfidence = "low";

  const dayPlan = [
    { time: arrivalTime || "Arrival", text: "Disembark at Gruž and confirm all-aboard on your cruise app." },
    {
      time: "Morning",
      text: shortDay
        ? "Taxi to Pile Gate and focus on Old Town — skip full walls if time is tight."
        : "Head to Pile Gate for walls or Old Town before midday queues peak.",
    },
    {
      time: "Afternoon",
      text: longDay
        ? "Add cable car, Lokrum or a boat trip if buffers still look healthy."
        : "Keep one secondary stop only — protect your return buffer.",
    },
    {
      time: departureTime || "Return",
      text: "Allow 10–15 minutes taxi to Gruž plus a 60–90 minute buffer before all-aboard.",
    },
  ];

  const party = `${adults} adult${adults === 1 ? "" : "s"}${hasKids ? ` and ${children} child${children === 1 ? "" : "ren"}` : ""}`;
  return {
    headline: "Your Dubrovnik cruise plan",
    summary: `Plan for ${party} with about ${hours ? hours.toFixed(1) : "your"} hours ashore from Gruž — focused on ${interests.join(", ") || "Old Town highlights"}.`,
    excursions: excLinks.slice(0, 4),
    guides,
    logistics,
    dayPlan,
    returnConfidence,
    note: "Times are guidance only — confirm berth assignment and all-aboard with your cruise line.",
  };
}

