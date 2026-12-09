import type { Metadata } from "next";
import { HighlightsBookingJourney } from "@/components/booking/HighlightsBookingJourney";

export const metadata: Metadata = {
  title: "Book Small Group Highlights of Dubrovnik",
  description: "Book the four-hour small-group Dubrovnik tour. €142 per person. Free cancellation more than 14 days before the excursion.",
  robots: { index: false, follow: false },
};

export default function BookHighlightsPage() {
  return (
    <section className="section-padding">
      <HighlightsBookingJourney />
    </section>
  );
}
