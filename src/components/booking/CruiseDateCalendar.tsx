"use client";

import { useEffect, useMemo, useState } from "react";
import { monthCells, shiftIsoDate, shiftMonth } from "./cruise-calendar";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;

function formatLong(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function CruiseDateCalendar({
  openDates,
  value,
  onChange,
}: {
  openDates: readonly string[];
  value: string;
  onChange: (iso: string) => void;
}) {
  const open = useMemo(() => new Set(openDates), [openDates]);
  const sorted = useMemo(() => [...open].sort(), [open]);
  const years = useMemo(() => [...new Set(sorted.map((iso) => iso.slice(0, 4)))], [sorted]);
  const [view, setView] = useState(() => {
    const seed = value || sorted[0] || new Date().toISOString().slice(0, 10);
    const [year, month] = seed.split("-").map(Number);
    return { year, month: month - 1 };
  });
  const [focusDate, setFocusDate] = useState(value || sorted[0] || "");

  useEffect(() => {
    if (!value || !open.has(value)) return;
    const [year, month] = value.split("-").map(Number);
    setView({ year, month: month - 1 });
    setFocusDate(value);
  }, [value, open]);

  const cells = monthCells(view.year, view.month);
  const monthLabel = new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(view.year, view.month, 1)));
  const firstOpen = sorted[0];
  const lastOpen = sorted[sorted.length - 1];
  const viewKey = view.year * 12 + view.month;
  const canGoPrev = Boolean(firstOpen) && viewKey > Number(firstOpen.slice(0, 4)) * 12 + Number(firstOpen.slice(5, 7)) - 1;
  const canGoNext = Boolean(lastOpen) && viewKey < Number(lastOpen.slice(0, 4)) * 12 + Number(lastOpen.slice(5, 7)) - 1;

  function moveFocus(from: string, days: number) {
    const next = shiftIsoDate(from, days);
    const [year, month] = next.split("-").map(Number);
    setView({ year, month: month - 1 });
    setFocusDate(next);
    requestAnimationFrame(() => {
      document.getElementById(`cruise-day-${next}`)?.focus();
    });
  }

  return (
    <div>
      <p className="text-sm font-medium text-inherit" id="cruise-date-label">
        Select your cruise date
      </p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          className="rounded-full px-3 py-2 text-sm font-semibold disabled:opacity-30"
          aria-label="Previous month"
          disabled={!canGoPrev}
          onClick={() => setView((current) => shiftMonth(current.year, current.month, -1))}
        >
          ←
        </button>
        <p className="text-lg font-semibold" aria-live="polite">
          {monthLabel}
        </p>
        <button
          type="button"
          className="rounded-full px-3 py-2 text-sm font-semibold disabled:opacity-30"
          aria-label="Next month"
          disabled={!canGoNext}
          onClick={() => setView((current) => shiftMonth(current.year, current.month, 1))}
        >
          →
        </button>
      </div>
      {years.length > 1 ? (
        <div className="mt-2 flex flex-wrap justify-center gap-2" role="group" aria-label="Year">
          {years.map((year) => (
            <button
              key={year}
              type="button"
              aria-pressed={String(view.year) === year}
              className={`rounded-full px-3 py-1 text-sm ${String(view.year) === year ? "bg-[#146c43] text-white" : "text-[#146c43]"}`}
              onClick={() => {
                const first = sorted.find((iso) => iso.startsWith(year));
                if (!first) return;
                const month = Number(first.slice(5, 7)) - 1;
                setView({ year: Number(year), month });
              }}
            >
              {year}
            </button>
          ))}
        </div>
      ) : null}
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] font-medium uppercase tracking-wide text-gray-500">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1" role="grid" aria-labelledby="cruise-date-label">
        {cells.map((iso, index) => {
          if (!iso) return <span key={`empty-${index}`} />;
          const bookable = open.has(iso);
          const selected = value === iso;
          return (
            <button
              key={iso}
              id={`cruise-day-${iso}`}
              type="button"
              role="gridcell"
              aria-disabled={!bookable}
              aria-pressed={selected}
              aria-label={`${formatLong(iso)}${bookable ? ", open to reserve" : ", not available"}`}
              tabIndex={iso === (focusDate || value) ? 0 : -1}
              className={`aspect-square rounded-xl text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#146c43] ${
                selected
                  ? "bg-[#0f5a38] text-white"
                  : bookable
                    ? "bg-[#e5f4ea] text-[#145c32] ring-1 ring-[#1f7a45]/40"
                    : "cursor-default text-gray-300"
              }`}
              onClick={() => {
                if (!bookable) return;
                onChange(iso);
              }}
              onKeyDown={(event) => {
                const step =
                  event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" ? -7 : event.key === "ArrowDown" ? 7 : 0;
                if (step !== 0) {
                  event.preventDefault();
                  moveFocus(iso, step);
                }
              }}
            >
              {Number(iso.slice(8, 10))}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs leading-5 text-gray-500">Green dates can be reserved. We confirm your place by email.</p>
      <p className="mt-1 text-sm font-medium">
        {value && open.has(value) ? `Selected cruise date ${formatLong(value)}` : "Select a green date"}
      </p>
    </div>
  );
}
