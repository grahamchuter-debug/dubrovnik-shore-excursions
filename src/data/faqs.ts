import type { FAQ } from "./types";
import { getHomepageFaqs } from "./homepage";

export const extraFaqs: FAQ[] = [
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
  },
  {
    question: "Where do cruise ships dock in Dubrovnik?",
    answer:
      "At Gruž (Gruz) commercial cruise terminal, about 2.5 km from Pile Gate. Some vessels tender in peak season — check your cruise app.",
  },
  {
    question: "How long does the city walls walk take?",
    answer:
      "The full circuit is roughly 2 km and takes 60–90 minutes at a moderate pace. Add 20–30 minutes for ticket queues in July and August without pre-booking.",
  },
  {
    question: "Can I visit Dubrovnik Old Town without a shore excursion?",
    answer:
      "Yes — taxi to Pile Gate or walk 25–35 minutes from Gruž. Pre-book wall tickets online if adding the rampart circuit.",
  }
];

export function getAllFaqs(): FAQ[] {
  return [...getHomepageFaqs(), ...extraFaqs];
}
