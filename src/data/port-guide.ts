import type { FAQ } from "./types";

export interface Terminal {
  name: string;
  quay: string;
  usedBy: string;
  cityAccess: string;
}

export const terminals: Terminal[] = [
  {
    name: "Gruž (Gruz) Cruise Terminal",
    quay: "Main commercial cruise berth",
    usedBy: "Most large ships — MSC, Celebrity, Royal Caribbean, Norwegian, Viking and others",
    cityAccess: "Taxi 10–15 min to Pile Gate; port shuttles and Line 1A/1B buses in season",
  },
  {
    name: "Tender operations",
    quay: "Anchorage in Gruž Bay",
    usedBy: "Occasional overflow when berths are full",
    cityAccess: "Tender to Gruž area then taxi or shuttle to Old Town — add 30–45 minutes",
  },
  {
    name: "Old Town harbour",
    quay: "Small-boat pier — not a cruise berth",
    usedBy: "Lokrum ferries and excursion boats",
    cityAccess: "10–15 min taxi from Gruž terminal to Old Town harbour",
  },
];

export interface PortGuideSection {
  heading: string;
  paragraphs: string[];
}

export const portGuideSections: PortGuideSection[] = [
  {
    heading: "Where cruise ships dock in Dubrovnik",
    paragraphs: [
      "Where ships dock, how to reach Old Town, shuttle buses and return-to-ship timing — everything for arrival day at Gruž.",
      "Gruž (Gruz) Cruise TerminalMain commercial cruise berthMost large ships — MSC, Celebrity, Royal Caribbean, Norwegian, Viking and othersTaxi 10–15 min to Pile Gate; port shuttles and Line 1A/1B buses in season; excursion coaches at terminal exit"
    ],
  },
  {
    heading: "Getting from Gruž to Old Town",
    paragraphs: [
      "Tender operationsAnchorage in Gruž BayOccasional overflow when berths are full or for very large vesselsTender to Gruž area then taxi or shuttle to Old Town — add 30–45 minutes to your planning",
      "Old Town harbourSmall-boat pier — not cruise berthLokrum ferries and excursion boats — passengers reach via taxi from Gruž10–15 min taxi from terminal to Old Town harbour for Lokrum and coastal departures"
    ],
  },
  {
    heading: "Return-to-ship timing",
    paragraphs: [
      "Check your cruise app the night before — summer traffic on the road to Pile Gate can add 15–20 minutes to returns.",
      "Dubrovnik cruise ships dock at the Gruž (Gruz) commercial cruise terminal on the city's western harbour, about 2.5 km from Pile Gate — the main western entrance to the walled Old Town."
    ],
  }
];

export const portGuideFaqs: FAQ[] = [
  {
    question: "How far is Dubrovnik Old Town from the cruise port?",
    answer:
      "About 2.5 km — 10–15 minutes by taxi or 25–35 minutes walking along the waterfront to Pile Gate.",
  },
  {
    question: "Can I walk from the cruise ship to Dubrovnik Old Town?",
    answer:
      "Yes — follow the waterfront promenade toward Lapad and Pile Gate. Comfortable shoes recommended; taxis are faster in summer heat.",
  },
  {
    question: "Do cruise ships tender in Dubrovnik?",
    answer:
      "Occasionally when berths are full. Tendering adds 30–45 minutes — confirm on your cruise app the evening before.",
  },
  {
    question: "How much time do I need to return from the city walls?",
    answer:
      "Allow 10–15 minutes taxi from Pile Gate to Gruž plus a 60–90 minute buffer before all-aboard. Peak-season queues at the walls exit can add 15–20 minutes.",
  }
];

export const portGuideContent = {
  title: "Dubrovnik Cruise Port Guide",
  subtitle: "The complete Dubrovnik cruise port guide — Gruž terminal, taxis to Old Town, shuttle buses, facilities and return-to-ship timing for cruise passengers.",
  terminals,
  sections: portGuideSections,
  faqs: portGuideFaqs,
};
