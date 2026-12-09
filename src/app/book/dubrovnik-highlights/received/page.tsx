"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const SESSION_API = "https://bookings.cadizshoreexcursions.com/api/bookings/session";

export default function HighlightsReceivedPage() {
  const [confirmed, setConfirmed] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const query = new URLSearchParams();
    const sessionId = params.get("session_id");
    const ref = params.get("ref");
    if (sessionId) query.set("session_id", sessionId);
    if (ref) query.set("ref", ref);
    if (ref) setReference(ref);
    if (!query.toString()) return;
    fetch(`${SESSION_API}?${query.toString()}`)
      .then((response) => response.json())
      .then((data: { status?: string; reference?: string }) => {
        if (data.reference) setReference(data.reference);
        setConfirmed(data.status === "confirmed");
      })
      .catch(() => undefined);
  }, []);

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">Dubrovnik Shore Excursions</p>
        <h1 className="mt-2 font-display text-4xl text-gray-900">{confirmed ? "Your place is confirmed" : "Reservation received"}</h1>
        <p className="mt-4 text-base leading-7 text-gray-700">
          {confirmed
            ? "Your Small Group Highlights of Dubrovnik tour is confirmed. You can cancel for a full refund more than 14 days before the excursion."
            : "We've received your payment. We'll email you when your place is confirmed. You can cancel for a full refund more than 14 days before the excursion. If we cannot provide the excursion, the payment is refunded in full."}
        </p>
        {reference ? <p className="mt-4 text-sm text-gray-700">Reference {reference}</p> : null}
        <p className="mt-4 text-sm text-gray-600">4 hours · €142 per person · Small group</p>
        <Link href="/shore-excursions/dubrovnik-highlights/" className="mt-8 inline-flex font-semibold text-coastal-700">Back to the excursion</Link>
      </div>
    </section>
  );
}
