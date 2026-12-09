"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CruiseDateCalendar } from "@/components/booking/CruiseDateCalendar";
import { shipForDate } from "@/components/booking/cruise-calendar";
import { DUBROVNIK_HIGHLIGHTS_CALLS } from "@/data/booking/highlights-calls";

const BOOKINGS_API = "https://bookings.cadizshoreexcursions.com/api/bookings/checkout";
const PRICE = 142;

function shipSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "ship";
}

export function HighlightsBookingJourney() {
  const calls = useMemo(() => DUBROVNIK_HIGHLIGHTS_CALLS, []);
  const [date, setDate] = useState("");
  const [ship, setShip] = useState("");
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const sessionId = useRef("");

  useEffect(() => {
    sessionId.current = crypto.randomUUID();
    const params = new URLSearchParams(window.location.search);
    const linkDate = params.get("date") ?? "";
    const shipName = (params.get("ship") ?? "").replace(/^=\s*\d+\s+/, "").replace(/\s+/g, " ").trim();
    if (linkDate && calls.some((call) => call.date === linkDate)) {
      setDate(linkDate);
      const dayShips = calls.filter((call) => call.date === linkDate).map((call) => call.ship);
      setShip(shipForDate(dayShips, shipName));
    }
  }, [calls]);

  const dates = [...new Set(calls.map((call) => call.date))];
  const ships = calls.filter((call) => call.date === date).map((call) => call.ship);
  const compatible = calls.some((call) => call.date === date && call.ship.toLowerCase() === ship.trim().toLowerCase());
  const total = guests * PRICE;

  return (
    <form
      className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
      onSubmit={async (event) => {
        event.preventDefault();
        if (submitting) return;
        if (!compatible) {
          setError("Choose a green date and your ship.");
          return;
        }
        if (!agreed) {
          setError("Please confirm the booking conditions.");
          return;
        }
        setSubmitting(true);
        setError(null);
        try {
          const response = await fetch(BOOKINGS_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              productId: "dubrovnik-highlights",
              bookingSessionId: sessionId.current,
              guests: { adults: guests, children: 0, infants: 0 },
              customer: { name, email, phone },
              cruise: {
                date,
                shipName: ship,
                shipSlug: shipSlug(ship),
                cruiseLine: "",
                isCustomShip: false,
                scheduleMatched: true,
              },
              confirmationAcknowledged: true,
              clientDisplayedTotalCents: total * 100,
            }),
          });
          const data = (await response.json().catch(() => null)) as { ok?: boolean; checkoutUrl?: string; url?: string; message?: string } | null;
          const checkoutUrl = data?.checkoutUrl || data?.url;
          if (response.ok && data?.ok && checkoutUrl) {
            window.location.assign(checkoutUrl);
            return;
          }
          setError(data?.message ?? "Payment could not be started. No payment was taken.");
          setSubmitting(false);
        } catch {
          setError("Payment could not be started. No payment was taken.");
          setSubmitting(false);
        }
      }}
    >
      <div className="flex gap-4">
        <img src="/images/dubrovnik-panorama.jpg" alt="" width={72} height={72} className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-xl object-cover" />
        <div>
          <p className="text-sm font-semibold text-gray-500">Dubrovnik Shore Excursions</p>
          <h1 className="font-display text-2xl font-semibold text-gray-900">Small Group Highlights of Dubrovnik</h1>
          <p className="text-lg font-semibold text-gray-900">€142 per person</p>
          <p className="text-lg font-semibold text-gray-900">4 hours</p>
        </div>
      </div>
      <ul className="mt-4 space-y-2 text-sm leading-6 text-gray-700">
        <li>Small-group guided sightseeing. Panoramic sightseeing from the Dubrovnik bridge, then Pile Gate and Stradun.</li>
        <li>The meeting point is about a 12-minute taxi from the cruise port. The taxi is not included.</li>
        <li>Cobblestone walking. Guests must step in and out of the vehicle. Not wheelchair accessible. Food and drinks are not included.</li>
        <li>Free cancellation more than 14 days before the excursion.</li>
        <li>From 14 days before the excursion, the payment is non-refundable.</li>
        <li>If we cannot provide the excursion, the amount paid is refunded in full.</li>
      </ul>
      <div className="mt-5 border-t border-gray-200 pt-5">
        <CruiseDateCalendar
          openDates={dates}
          value={date}
          onChange={(iso) => {
            const dayShips = calls.filter((call) => call.date === iso).map((call) => call.ship);
            setDate(iso);
            setShip(shipForDate(dayShips, ship));
          }}
        />
        {date ? (
          ships.length === 1 ? (
            <p className="mt-3 text-sm text-gray-700">Your ship: {ships[0]}</p>
          ) : (
            <label className="mt-3 block text-sm text-gray-600">
              Your cruise ship
              <select required value={ship} onChange={(event) => setShip(event.target.value)} className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3">
                <option value="">Select your ship</option>
                {ships.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          )
        ) : null}
      </div>
      {compatible ? (
        <div className="mt-5 border-t border-gray-200 pt-5">
          <label className="block text-sm text-gray-600">
            Passengers
            <select value={guests} onChange={(event) => setGuests(Number(event.target.value))} className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3">
              {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>{count} {count === 1 ? "passenger" : "passengers"}</option>
              ))}
            </select>
          </label>
          <p className="mt-2 text-sm text-gray-500">€142 per person. Up to 8 passengers can be booked online.</p>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-xl font-semibold">€{total}</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block text-sm text-gray-600 sm:col-span-2">
              Lead passenger
              <input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3" />
            </label>
            <label className="block text-sm text-gray-600">
              Email
              <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3" />
            </label>
            <label className="block text-sm text-gray-600">
              Mobile
              <input required type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" className="mt-1.5 w-full rounded-xl border border-gray-200 px-4 py-3" />
            </label>
          </div>
          <label className="mt-4 flex items-start gap-3 text-sm text-gray-600">
            <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} className="mt-1" />
            <span>I agree to the booking conditions shown above.</span>
          </label>
          {error ? <p role="alert" className="mt-3 text-sm text-red-700">{error}</p> : null}
          <button type="submit" className="btn-primary mt-4 w-full" disabled={submitting}>
            {submitting ? "Opening secure payment…" : "Continue to booking"}
          </button>
        </div>
      ) : null}
    </form>
  );
}
