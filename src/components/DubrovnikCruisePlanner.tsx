"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { jsPDF } from "jspdf";
import {
  generateDubrovnikPlan,
  INTEREST_OPTIONS,
  type PlannerInput,
  type PlannerResult,
} from "@/data/planner";
import { getScheduleEntries } from "@/data/schedules";
import { getEntriesForDate } from "@/lib/schedule-utils";
import type { ScheduleEntry } from "@/data/types";

function Section({ title, links }: { title: string; links: PlannerLink[] }) {
  if (!links.length) return null;
  return (
    <section>
      <h3 className="section-title text-xl mb-4">{title}</h3>
      <div className="grid gap-3">
        {links.map((l) => (
          <Link key={l.href + l.label} href={l.href} className="card-editorial group block p-5">
            <p className="font-display text-base font-bold text-gray-900 group-hover:text-coastal-800">{l.label}</p>
            <p className="mt-1 text-sm text-gray-600">{l.why}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

type PlannerLink = PlannerResult["excursions"][number];

const CONFIDENCE_LABELS = {
  high: { text: "High return-to-ship confidence", className: "bg-coastal-100 text-coastal-800" },
  medium: { text: "Moderate — watch your timing", className: "bg-autumn-300/30 text-coastal-900" },
  low: { text: "Tight timing — consider a shorter option", className: "bg-maple-500/10 text-maple-600" },
};

function realTime(value: string | undefined): string {
  const v = (value || "").trim();
  if (!v || v === "00:00" || v === "0:00") return "";
  return v;
}

export function DubrovnikCruisePlanner() {
  const schedule = useMemo(() => getScheduleEntries("dubrovnik"), []);
  const dates = useMemo(() => [...new Set(schedule.map((e) => e.date))].sort(), [schedule]);

  const [callDate, setCallDate] = useState("");
  const [shipName, setShipName] = useState("");
  const [manualTimes, setManualTimes] = useState(false);
  const [arrivalTime, setArrivalTime] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [interests, setInterests] = useState<string[]>(["walls", "views"]);
  const [mobility, setMobility] = useState<PlannerInput["mobility"]>("full");
  const [budget, setBudget] = useState<PlannerInput["budget"]>("mid");
  const [style, setStyle] = useState<PlannerInput["style"]>("mix");
  const [plan, setPlan] = useState<PlannerResult | null>(null);

  const shipsOnDate: ScheduleEntry[] = useMemo(() => {
    if (!callDate) return [];
    return getEntriesForDate(schedule, callDate);
  }, [schedule, callDate]);

  function applyShipSelection(date: string, ship: string) {
    setCallDate(date);
    setShipName(ship);
    const matches = getEntriesForDate(schedule, date).filter((e) => e.ship === ship);
    if (matches.length === 1) {
      const a = realTime(matches[0].arrival);
      const d = realTime(matches[0].departure);
      setArrivalTime(a);
      setDepartureTime(d);
      setManualTimes(!(a && d));
    } else if (matches.length > 1) {
      setArrivalTime("");
      setDepartureTime("");
      setManualTimes(true);
    } else {
      setArrivalTime("");
      setDepartureTime("");
      setManualTimes(true);
    }
  }

  function onDateChange(date: string) {
    setCallDate(date);
    setShipName("");
    setArrivalTime("");
    setDepartureTime("");
    setPlan(null);
    const matches = date ? getEntriesForDate(schedule, date) : [];
    if (matches.length === 1) {
      applyShipSelection(date, matches[0].ship);
    } else if (matches.length === 0) {
      setManualTimes(true);
    } else {
      setManualTimes(false);
    }
  }

  function onShipChange(ship: string) {
    if (!callDate) return;
    if (!ship) {
      setShipName("");
      setArrivalTime("");
      setDepartureTime("");
      setManualTimes(true);
      return;
    }
    applyShipSelection(callDate, ship);
  }

  function toggleInterest(id: string) {
    setInterests((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  function generate() {
    setPlan(
      generateDubrovnikPlan({
        arrivalTime: realTime(arrivalTime) || "08:00",
        departureTime: realTime(departureTime) || "17:00",
        adults: Number(adults) || 1,
        children: Number(children) || 0,
        interests,
        mobility,
        budget,
        style,
      }),
    );
  }

  const noMatch = Boolean(callDate) && shipsOnDate.length === 0;

  function downloadPdf() {
    if (!plan) return;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(plan.headline, 20, 20);
    doc.setFontSize(10);
    let y = 30;
    const write = (text: string, indent = 20) => {
      const lines = doc.splitTextToSize(text, 200 - indent);
      doc.text(lines, indent, y);
      y += lines.length * 5 + 2;
      if (y > 275) {
        doc.addPage();
        y = 20;
      }
    };
    write(plan.summary);
    if (plan.note) {
      y += 1;
      write(plan.note);
    }
    y += 2;
    const block = (title: string, items: PlannerLink[]) => {
      if (!items.length) return;
      doc.setFont("helvetica", "bold");
      write(title);
      doc.setFont("helvetica", "normal");
      items.forEach((i) => write(`- ${i.label}: ${i.why}`, 24));
      y += 2;
    };
    block("Shore excursions", plan.excursions);
    block("Guides", plan.guides);
    block("Logistics", plan.logistics);
    doc.setFont("helvetica", "bold");
    write("Your day plan");
    doc.setFont("helvetica", "normal");
    plan.dayPlan.forEach((s) => write(`${s.time}: ${s.text}`, 24));
    doc.save("dubrovnik-cruise-plan.pdf");
  }

  return (
    <div className="card-feature">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Port call date</label>
          <input
            type="date"
            value={callDate}
            onChange={(e) => onDateChange(e.target.value)}
            list="dubrovnik-call-dates"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
          <datalist id="dubrovnik-call-dates">
            {dates.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Ship</label>
          <select
            value={shipName}
            onChange={(e) => onShipChange(e.target.value)}
            disabled={!callDate || shipsOnDate.length === 0}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm disabled:bg-gray-50"
          >
            <option value="">
              {!callDate
                ? "Choose a date first"
                : shipsOnDate.length === 0
                  ? "No published match — enter times manually"
                  : shipsOnDate.length === 1
                    ? shipsOnDate[0].ship
                    : "Choose your ship"}
            </option>
            {shipsOnDate.map((e) => (
              <option key={`${e.date}-${e.ship}`} value={e.ship}>
                {e.ship} ({e.cruiseLine})
              </option>
            ))}
          </select>
        </div>

        {(manualTimes || noMatch || !callDate) && (
          <div className="rounded-lg border border-amber-100 bg-amber-50/80 px-3 py-2 text-xs text-amber-950 sm:col-span-2">
            {noMatch
              ? "No published ship for that date — enter arrival and departure manually."
              : manualTimes && shipName
                ? "Published times are incomplete for this call — enter times manually or confirm with your cruise line."
                : "Select your date and ship to pre-fill published times, or enter times manually."}
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Arrival time (local)</label>
          <input
            type="time"
            value={arrivalTime}
            onChange={(e) => {
              setArrivalTime(e.target.value);
              setManualTimes(true);
            }}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Departure / all-aboard time</label>
          <input
            type="time"
            value={departureTime}
            onChange={(e) => {
              setDepartureTime(e.target.value);
              setManualTimes(true);
            }}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Adults</label>
          <input type="number" min={1} max={20} value={adults} onChange={(e) => setAdults(e.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Children</label>
          <input type="number" min={0} max={20} value={children} onChange={(e) => setChildren(e.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium text-gray-700 mb-2">Interests</legend>
        <div className="flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => toggleInterest(opt.id)}
              className={`rounded-full px-3 py-1.5 text-sm border transition-colors ${
                interests.includes(opt.id)
                  ? "bg-coastal-800 text-white border-coastal-800"
                  : "bg-white text-gray-700 border-gray-300 hover:border-coastal-400"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Mobility</label>
          <select value={mobility} onChange={(e) => setMobility(e.target.value as PlannerInput["mobility"])} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
            <option value="full">Full mobility</option>
            <option value="some">Some limitations</option>
            <option value="limited">Limited mobility</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Budget</label>
          <select value={budget} onChange={(e) => setBudget(e.target.value as PlannerInput["budget"])} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
            <option value="budget">Budget-conscious</option>
            <option value="mid">Mid-range</option>
            <option value="premium">Premium</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Travel style</label>
          <select value={style} onChange={(e) => setStyle(e.target.value as PlannerInput["style"])} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
            <option value="guided">Guided tours</option>
            <option value="mix">Mix of guided & DIY</option>
            <option value="diy">Mostly independent</option>
          </select>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={generate} className="btn-primary">
          Build my Dubrovnik plan
        </button>
        {plan && (
          <button type="button" onClick={downloadPdf} className="btn-secondary">
            Download PDF
          </button>
        )}
      </div>

      {plan && (
        <div className="mt-10 space-y-8 border-t border-coastal-100 pt-8">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="section-title text-2xl">{plan.headline}</h2>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${CONFIDENCE_LABELS[plan.returnConfidence].className}`}>
                {CONFIDENCE_LABELS[plan.returnConfidence].text}
              </span>
            </div>
            <p className="mt-3 text-gray-700">{plan.summary}</p>
            {plan.note && <p className="mt-2 text-sm text-gray-500">{plan.note}</p>}
          </div>
          <Section title="Shore excursions" links={plan.excursions} />
          <Section title="Guides" links={plan.guides} />
          <Section title="Logistics" links={plan.logistics} />
          <section>
            <h3 className="section-title text-xl mb-4">Your day plan</h3>
            <ol className="space-y-3">
              {plan.dayPlan.map((step) => (
                <li key={step.time + step.text} className="flex gap-4 text-sm">
                  <span className="w-24 shrink-0 font-semibold text-coastal-800">{step.time}</span>
                  <span className="text-gray-700">{step.text}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </div>
  );
}
