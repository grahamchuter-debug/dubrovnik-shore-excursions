import type { ScheduleEntry, ShipSchedulePort } from "./types";
import {
  filterEntriesByMonth,
  filterEntriesByYear,
  getMonthsWithEntries,
  type ScheduleYear,
} from "@/lib/schedule-utils";
import dubrovnikSchedule from "./imported-schedules/dubrovnik.json";

const SCHEDULE_FAQS = [
  {
    question: "How accurate are Dubrovnik cruise ship schedules?",
    answer:
      "Schedules are compiled from published timetables and updated periodically. Times and berths can change — confirm with your cruise line before booking excursions.",
  },
  {
    question: "How far is the Old Town from Gruž cruise terminal?",
    answer:
      "About 2.5 km — typically 10–15 minutes by taxi to Pile Gate, or 25–35 minutes on foot along the waterfront.",
  },
  {
    question: "When is Dubrovnik cruise season?",
    answer:
      "Most calls run April through October, with heaviest Adriatic traffic from June to September.",
  },
];

const SCHEDULE_TIPS = [
  "Check how many ships share your port day before booking walls or cable car tickets",
  "Confirm tender vs berth assignment the evening before — tendering adds 30–45 minutes",
  "Book wall tickets and highlights tours early on multi-ship days",
  "Allow a 60–90 minute buffer from Pile Gate back to Gruž before all-aboard",
];

export const schedulePorts: ShipSchedulePort[] = [
  {
    slug: "dubrovnik",
    name: "Dubrovnik",
    country: "Croatia",
    seoTitle: "Dubrovnik Cruise Ship Schedule 2026 & 2027",
    metaDescription:
      "Dubrovnik cruise ship schedule hub for Gruž terminal. See which ships are in port and plan Old Town, city walls and Mount Srđ excursions around published arrival and departure times.",
    intro:
      "Dubrovnik's cruise gateway is Gruž terminal. Check which vessels are scheduled before you book walls, cable car or Lokrum days.",
    description:
      "Adriatic cruise port — Gruž commercial terminal about 2.5 km from Pile Gate and the UNESCO Old Town.",
    scheduleOverview:
      "Dubrovnik sees seasonal cruise traffic from April through October, with Adriatic, Greek Isles and Eastern Mediterranean itineraries.",
    planningTips: SCHEDULE_TIPS,
    faqs: SCHEDULE_FAQS,
  },
];

const scheduleData: Record<string, ScheduleEntry[]> = {
  dubrovnik: dubrovnikSchedule as ScheduleEntry[],
};

export function getSchedulePortBySlug(slug: string): ShipSchedulePort | undefined {
  return schedulePorts.find((p) => p.slug === slug);
}

export function getAllSchedulePortSlugs(): string[] {
  return schedulePorts.map((p) => p.slug);
}

export function getScheduleEntries(slug: string): ScheduleEntry[] {
  return scheduleData[slug] ?? [];
}

export function getScheduleEntryCount(slug: string): number {
  return getScheduleEntries(slug).length;
}

export function getScheduleEntriesForYear(slug: string, year: ScheduleYear): ScheduleEntry[] {
  return filterEntriesByYear(getScheduleEntries(slug), year);
}

export function getScheduleEntriesForMonth(slug: string, monthKey: string): ScheduleEntry[] {
  return filterEntriesByMonth(getScheduleEntries(slug), monthKey);
}

export function getVerifiedMonthKeys(slug: string): string[] {
  return getMonthsWithEntries(getScheduleEntries(slug));
}

export function searchSchedulesByShip(query: string): { portSlug: string; entries: ScheduleEntry[] }[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const results: { portSlug: string; entries: ScheduleEntry[] }[] = [];
  for (const port of schedulePorts) {
    const matches = getScheduleEntries(port.slug).filter(
      (e) => e.ship.toLowerCase().includes(q) || e.cruiseLine.toLowerCase().includes(q),
    );
    if (matches.length) results.push({ portSlug: port.slug, entries: matches });
  }
  return results;
}

export function getTodayTomorrowEntries(slug: string): { today: ScheduleEntry[]; tomorrow: ScheduleEntry[] } {
  const entries = getScheduleEntries(slug);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return {
    today: entries.filter((e) => e.date === fmt(today)),
    tomorrow: entries.filter((e) => e.date === fmt(tomorrow)),
  };
}
