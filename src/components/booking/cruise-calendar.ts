/** Month grid used by the booking date step. Monday is the first column. */

export function monthCells(year: number, month: number): Array<string | null> {
  const first = new Date(Date.UTC(year, month, 1));
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const start = (first.getUTCDay() + 6) % 7;
  const cells: Array<string | null> = [];
  for (let index = 0; index < start; index += 1) cells.push(null);
  for (let day = 1; day <= days; day += 1) {
    cells.push(`${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`);
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function shiftMonth(year: number, month: number, delta: number): { year: number; month: number } {
  const next = new Date(Date.UTC(year, month + delta, 1));
  return { year: next.getUTCFullYear(), month: next.getUTCMonth() };
}

export function shiftIsoDate(iso: string, days: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return next.toISOString().slice(0, 10);
}

export function shipForDate(ships: readonly string[], preferred = ""): string {
  const wanted = preferred.trim().toLowerCase();
  const match = ships.find((ship) => ship.toLowerCase() === wanted);
  if (match) return match;
  return ships.length === 1 ? ships[0] : "";
}
