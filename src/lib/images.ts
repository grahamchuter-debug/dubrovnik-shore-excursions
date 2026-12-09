export interface SiteImage {
  src: string;
  alt: string;
}

const B = "/images";

export const siteImages = {
  hero: {
    src: `${B}/hero-home.jpg`,
    alt: "Dubrovnik Old Town walls and Adriatic coastline from the cruise approach",
  },
  ogDefault: {
    src: `${B}/og-default.jpg`,
    alt: "Dubrovnik cruise planning — Old Town, city walls and Gruž port",
  },
  logo: {
    src: `${B}/logo-mark.svg`,
    alt: "Dubrovnik Shore Excursions",
  },
  port: {
    src: `${B}/cruise-port.jpg`,
    alt: "Cruise ships at Gruž commercial cruise terminal, Dubrovnik",
  },
} as const;

export const subjectImages: Record<string, SiteImage> = {
  "old-town": { src: `${B}/old-town.jpg`, alt: "Dubrovnik Old Town and Lokrum Island from above the walls" },
  walls: { src: `${B}/city-walls.jpg`, alt: "A sentry post on the Dubrovnik city walls" },
  "cable-car": { src: `${B}/cable-car.jpg`, alt: "The Dubrovnik cable car at the Mount Srđ station" },
  lokrum: { src: `${B}/lokrum.jpg`, alt: "Lokrum Island across the bay from Dubrovnik Old Town" },
  boat: { src: `${B}/boat.jpg`, alt: "Boat trip along the Dubrovnik coastline" },
  got: { src: `${B}/got.jpg`, alt: "Game of Thrones filming locations in Dubrovnik Old Town" },
  fortress: { src: `${B}/fortress.jpg`, alt: "Fort Lovrijenac overlooking Dubrovnik harbour" },
  food: { src: `${B}/food.jpg`, alt: "Dalmatian food and wine near Dubrovnik cruise port" },
  family: { src: `${B}/family.jpg`, alt: "Family-friendly Dubrovnik Old Town exploration" },
  beach: { src: `${B}/beach.jpg`, alt: "Beaches near Dubrovnik Old Town and Lapad" },
  coast: { src: `${B}/coast.jpg`, alt: "Adriatic coastline near Dubrovnik" },
  history: { src: `${B}/history.jpg`, alt: "Historic Dubrovnik landmarks for cruise visitors" },
  highlights: { src: `${B}/dubrovnik-panorama.jpg`, alt: "Panorama of Dubrovnik Old Town and the Adriatic from above the city walls" },
  "pile-gate": { src: `${B}/pile-gate.jpg`, alt: "Pile Gate, the western entrance to Dubrovnik Old Town" },
  stradun: { src: `${B}/stradun.jpg`, alt: "Stradun, the main street of Dubrovnik Old Town" },
  luxury: { src: `${B}/luxury.jpg`, alt: "Private Dubrovnik shore excursion experience" },
  photography: { src: `${B}/photography.jpg`, alt: "Photography viewpoints over Dubrovnik" },
  port: siteImages.port,
  planner: { src: `${B}/old-town.jpg`, alt: "Planning a Dubrovnik cruise day from Gruž" },
};

function pick(key: string): SiteImage {
  return subjectImages[key] ?? siteImages.ogDefault;
}

const excursionImageKeys: Record<string, string> = {
  "dubrovnik-highlights": "highlights",
  "city-walls-walking-tour": "walls",
  "old-town-walking-tour": "old-town",
  "cable-car-panorama": "cable-car",
  "lokrum-island-excursion": "lokrum",
  "game-of-thrones-tour": "got",
  "boat-trip-elafiti": "boat",
  "family-dubrovnik": "family",
  "food-wine-tour": "food",
  "independent-walking-guide": "old-town",
  "private-dubrovnik": "luxury",
  "sunset-coastal-cruise": "coast",
};

export function getExcursionImage(slug: string): SiteImage {
  return pick(excursionImageKeys[slug] ?? "old-town");
}

export const excursionsHubImage = pick("highlights");

const guideImageKeys: Record<string, string> = {
  "dubrovnik-old-town-guide": "old-town",
  "walking-city-walls": "walls",
  "mount-srd-cable-car-guide": "cable-car",
  "lokrum-island-guide": "lokrum",
  "dubrovnik-game-of-thrones-guide": "got",
  "fort-lovrijenac": "fortress",
  "dubrovnik-food-guide": "food",
  "dubrovnik-beaches": "beach",
  "dubrovnik-boat-trips": "boat",
  "dubrovnik-for-families": "family",
  "dubrovnik-for-photography": "photography",
  "dubrovnik-for-history-lovers": "history",
  "one-day-in-dubrovnik": "highlights",
  "best-dubrovnik-viewpoints": "cable-car",
  "stradun-walking-guide": "old-town",
};

export function getGuideImage(slug: string): SiteImage {
  return pick(guideImageKeys[slug] ?? "old-town");
}

export function getComparisonImage(slug: string): SiteImage {
  if (slug.includes("walls") || slug.includes("cable")) return pick("walls");
  if (slug.includes("lokrum")) return pick("lokrum");
  if (slug.includes("boat")) return pick("boat");
  if (slug.includes("thrones")) return pick("got");
  return pick("old-town");
}
