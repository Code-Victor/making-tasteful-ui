// Fixed locale on purpose: server and client must produce identical strings
// or React hydration warns on every amount in the list.
const grouped = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

/** Signed row amount, e.g. "-38,400 RWF" / "+120,000 RWF". */
export function formatAmount(amount: number): string {
  const sign = amount < 0 ? "-" : "+";
  return `${sign}${grouped.format(Math.abs(amount))} RWF`;
}

/** Unsigned headline figure, e.g. "RWF 1,284,500". */
export function formatBalance(amount: number): string {
  return `RWF ${grouped.format(Math.round(amount))}`;
}

/** Bare grouped count, no unit, e.g. "14,881". */
export function formatCount(value: number): string {
  return grouped.format(Math.round(value));
}

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** "Monday, 27 July" from an ISO date, parsed as UTC to stay timezone-stable. */
export function formatDayHeading(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return `${DAYS[date.getUTCDay()]}, ${day} ${MONTHS[month - 1]}`;
}
