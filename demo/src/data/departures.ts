export const STATUSES = [
  "On time",
  "Boarding",
  "Final call",
  "Delayed",
  "Departed",
] as const;

export type Status = (typeof STATUSES)[number];

export type Departure = {
  id: string;
  /** Carrier code plus number, e.g. "WB 462". */
  code: string;
  carrier: string;
  city: string;
  iata: string;
  /** 24h local, so the column stays the same width. */
  time: string;
  gate: string;
  status: Status;
};

export const BOARD_ORIGIN = "Kigali International";
export const BOARD_IATA = "KGL";

/**
 * A full day of departures off one board. 24 rows on purpose: the stagger cap
 * only earns its keep once the list is long enough to become a slideshow
 * without it.
 */
export const departures: Departure[] = [
  { id: "d-01", code: "WB 300", carrier: "RwandAir", city: "Entebbe", iata: "EBB", time: "06:15", gate: "A2", status: "Departed" },
  { id: "d-02", code: "KQ 476", carrier: "Kenya Airways", city: "Nairobi", iata: "NBO", time: "06:50", gate: "A4", status: "Departed" },
  { id: "d-03", code: "WB 100", carrier: "RwandAir", city: "Bujumbura", iata: "BJM", time: "07:20", gate: "B1", status: "Departed" },
  { id: "d-04", code: "ET 816", carrier: "Ethiopian Airlines", city: "Addis Ababa", iata: "ADD", time: "08:05", gate: "A1", status: "Final call" },
  { id: "d-05", code: "WB 462", carrier: "RwandAir", city: "Nairobi", iata: "NBO", time: "08:40", gate: "B4", status: "Boarding" },
  { id: "d-06", code: "WB 208", carrier: "RwandAir", city: "Dar es Salaam", iata: "DAR", time: "09:10", gate: "A3", status: "Boarding" },
  { id: "d-07", code: "SN 465", carrier: "Brussels Airlines", city: "Brussels", iata: "BRU", time: "09:55", gate: "B2", status: "On time" },
  { id: "d-08", code: "WB 480", carrier: "RwandAir", city: "Johannesburg", iata: "JNB", time: "10:30", gate: "A5", status: "On time" },
  { id: "d-09", code: "WB 302", carrier: "RwandAir", city: "Entebbe", iata: "EBB", time: "11:00", gate: "B1", status: "On time" },
  { id: "d-10", code: "UR 432", carrier: "Uganda Airlines", city: "Entebbe", iata: "EBB", time: "11:35", gate: "A2", status: "Delayed" },
  { id: "d-11", code: "WB 210", carrier: "RwandAir", city: "Kilimanjaro", iata: "JRO", time: "12:05", gate: "B3", status: "On time" },
  { id: "d-12", code: "TK 726", carrier: "Turkish Airlines", city: "Istanbul", iata: "IST", time: "12:40", gate: "A1", status: "On time" },
  { id: "d-13", code: "QR 1373", carrier: "Qatar Airways", city: "Doha", iata: "DOH", time: "13:15", gate: "B2", status: "On time" },
  { id: "d-14", code: "WB 464", carrier: "RwandAir", city: "Nairobi", iata: "NBO", time: "13:50", gate: "A4", status: "On time" },
  { id: "d-15", code: "WB 120", carrier: "RwandAir", city: "Lagos", iata: "LOS", time: "14:25", gate: "B5", status: "On time" },
  { id: "d-16", code: "WB 250", carrier: "RwandAir", city: "Harare", iata: "HRE", time: "15:05", gate: "A3", status: "On time" },
  { id: "d-17", code: "SA 178", carrier: "South African Airways", city: "Johannesburg", iata: "JNB", time: "15:40", gate: "B2", status: "Delayed" },
  { id: "d-18", code: "WB 110", carrier: "RwandAir", city: "Douala", iata: "DLA", time: "16:10", gate: "A1", status: "On time" },
  { id: "d-19", code: "WB 460", carrier: "RwandAir", city: "Mombasa", iata: "MBA", time: "16:45", gate: "B4", status: "On time" },
  { id: "d-20", code: "WB 700", carrier: "RwandAir", city: "Dubai", iata: "DXB", time: "17:20", gate: "A5", status: "On time" },
  { id: "d-21", code: "WB 304", carrier: "RwandAir", city: "Entebbe", iata: "EBB", time: "17:55", gate: "B1", status: "On time" },
  { id: "d-22", code: "ET 818", carrier: "Ethiopian Airlines", city: "Addis Ababa", iata: "ADD", time: "18:30", gate: "A2", status: "On time" },
  { id: "d-23", code: "WB 202", carrier: "RwandAir", city: "Zanzibar", iata: "ZNZ", time: "19:05", gate: "B3", status: "On time" },
  { id: "d-24", code: "WB 800", carrier: "RwandAir", city: "London Heathrow", iata: "LHR", time: "20:40", gate: "A1", status: "On time" },
];
