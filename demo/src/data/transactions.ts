export const CATEGORIES = [
  "Food",
  "Transport",
  "Airtime",
  "Rent",
  "Transfer",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Transaction = {
  id: string;
  merchant: string;
  /** Signed minor-unit-free RWF. Negative is money out. */
  amount: number;
  /** ISO date, no time. Stable across reloads on purpose. */
  date: string;
  category: Category;
  note?: string;
};

/** The month the seed data belongs to. Rendered in the header. */
export const SEED_MONTH = "July 2026";

/** Opening balance the seeded month runs against. */
export const OPENING_BALANCE = 1_284_500;

/**
 * 24 transactions across three days, clustered the way a real week looks:
 * a rent hit and a payday transfer anchoring one day, a long tail of moto
 * rides and coffee on the others.
 */
export const transactions: Transaction[] = [
  // ── Mon 27 Jul ──────────────────────────────────────────────────────────
  {
    id: "t-24",
    merchant: "Bourbon Coffee",
    amount: -4_200,
    date: "2026-07-27",
    category: "Food",
    note: "Kigali Heights, morning",
  },
  {
    id: "t-23",
    merchant: "YEGO Moto",
    amount: -1_500,
    date: "2026-07-27",
    category: "Transport",
  },
  {
    id: "t-22",
    merchant: "MTN MoMo",
    amount: -2_000,
    date: "2026-07-27",
    category: "Airtime",
    note: "Bundle, 5GB",
  },
  {
    id: "t-21",
    merchant: "Simba Supermarket",
    amount: -38_400,
    date: "2026-07-27",
    category: "Food",
    note: "Groceries for the week",
  },
  {
    id: "t-20",
    merchant: "Kigali Heights Parking",
    amount: -1_000,
    date: "2026-07-27",
    category: "Transport",
  },
  {
    id: "t-19",
    merchant: "Meze Fresh",
    amount: -9_800,
    date: "2026-07-27",
    category: "Food",
    note: "Lunch with Aline",
  },
  {
    id: "t-18",
    merchant: "MTN MoMo",
    amount: 120_000,
    date: "2026-07-27",
    category: "Transfer",
    note: "From Eric — split rent",
  },
  {
    id: "t-17",
    merchant: "YEGO Cab",
    amount: -6_500,
    date: "2026-07-27",
    category: "Transport",
    note: "Airport run",
  },
  {
    id: "t-16",
    merchant: "Question Coffee",
    amount: -3_500,
    date: "2026-07-27",
    category: "Food",
  },

  // ── Sun 26 Jul ──────────────────────────────────────────────────────────
  {
    id: "t-15",
    merchant: "Kacyiru Apartment",
    amount: -350_000,
    date: "2026-07-26",
    category: "Rent",
    note: "August, paid early",
  },
  {
    id: "t-14",
    merchant: "MTN MoMo",
    amount: -45_000,
    date: "2026-07-26",
    category: "Transfer",
    note: "To Mama",
  },
  {
    id: "t-13",
    merchant: "Simba Supermarket",
    amount: -12_750,
    date: "2026-07-26",
    category: "Food",
  },
  {
    id: "t-12",
    merchant: "YEGO Moto",
    amount: -2_000,
    date: "2026-07-26",
    category: "Transport",
    note: "Nyamirambo and back",
  },
  {
    id: "t-11",
    merchant: "Airtel Money",
    amount: -1_000,
    date: "2026-07-26",
    category: "Airtime",
  },
  {
    id: "t-10",
    merchant: "Repub Lounge",
    amount: -28_500,
    date: "2026-07-26",
    category: "Food",
    note: "Dinner, four of us",
  },
  {
    id: "t-9",
    merchant: "YEGO Moto",
    amount: -1_200,
    date: "2026-07-26",
    category: "Transport",
  },
  {
    id: "t-8",
    merchant: "Bourbon Coffee",
    amount: -5_400,
    date: "2026-07-26",
    category: "Food",
    note: "Two flat whites",
  },

  // ── Sat 25 Jul ──────────────────────────────────────────────────────────
  {
    id: "t-7",
    merchant: "MTN MoMo",
    amount: 480_000,
    date: "2026-07-25",
    category: "Transfer",
    note: "Invoice #114 settled",
  },
  {
    id: "t-6",
    merchant: "MTN MoMo",
    amount: -5_000,
    date: "2026-07-25",
    category: "Airtime",
    note: "Bundle, 20GB",
  },
  {
    id: "t-5",
    merchant: "La Galette",
    amount: -7_600,
    date: "2026-07-25",
    category: "Food",
  },
  {
    id: "t-4",
    merchant: "YEGO Cab",
    amount: -4_800,
    date: "2026-07-25",
    category: "Transport",
    note: "Rain, no motos",
  },
  {
    id: "t-3",
    merchant: "Kigali Heights Parking",
    amount: -1_000,
    date: "2026-07-25",
    category: "Transport",
  },
  {
    id: "t-2",
    merchant: "Simba Supermarket",
    amount: -18_950,
    date: "2026-07-25",
    category: "Food",
  },
  {
    id: "t-1",
    merchant: "MTN MoMo",
    amount: -30_000,
    date: "2026-07-25",
    category: "Transfer",
    note: "To Claudine — sacco",
  },
];

/** Net movement across the seeded month. */
export const netChange: number = transactions.reduce(
  (sum, tx) => sum + tx.amount,
  0,
);

export const currentBalance: number = OPENING_BALANCE + netChange;

/** Descending by date, insertion order preserved inside a day. */
export function groupByDate(
  items: Transaction[],
): { date: string; items: Transaction[] }[] {
  const groups = new Map<string, Transaction[]>();
  for (const tx of items) {
    const bucket = groups.get(tx.date);
    if (bucket) bucket.push(tx);
    else groups.set(tx.date, [tx]);
  }
  return [...groups.entries()].map(([date, items]) => ({ date, items }));
}
