export const STRANDS = [
  "Documentary",
  "Fiction",
  "Shorts",
  "Animation",
] as const;

export type Strand = (typeof STRANDS)[number];

export type Film = {
  id: string;
  title: string;
  director: string;
  country: string;
  minutes: number;
  strand: Strand;
  venue: string;
};

/**
 * A festival programme. Invented titles and directors, real places: this is a
 * mock schedule, not a claim about anyone's filmography.
 *
 * Filtering by strand is the point. Rows have to survive being reordered.
 */
export const films: Film[] = [
  { id: "f-01", title: "The Long Dry", director: "Amara Nkusi", country: "Rwanda", minutes: 94, strand: "Documentary", venue: "Cinema 1" },
  { id: "f-02", title: "Salt in the Wound", director: "Thabo Mokoena", country: "South Africa", minutes: 108, strand: "Fiction", venue: "Cinema 1" },
  { id: "f-03", title: "Nightbus", director: "Chantal Uwase", country: "Rwanda", minutes: 12, strand: "Shorts", venue: "Studio" },
  { id: "f-04", title: "Paper Boats", director: "Yuki Tanaka", country: "Japan", minutes: 8, strand: "Animation", venue: "Studio" },
  { id: "f-05", title: "What the River Kept", director: "Ifeoma Adeyemi", country: "Nigeria", minutes: 87, strand: "Documentary", venue: "Cinema 2" },
  { id: "f-06", title: "Seven Hills", director: "Jean-Paul Habimana", country: "Rwanda", minutes: 116, strand: "Fiction", venue: "Cinema 1" },
  { id: "f-07", title: "Copper Wire", director: "Lena Vasquez", country: "Chile", minutes: 15, strand: "Shorts", venue: "Studio" },
  { id: "f-08", title: "The Cartographer's Dog", director: "Milos Petrovic", country: "Serbia", minutes: 11, strand: "Animation", venue: "Studio" },
  { id: "f-09", title: "Season of Small Rains", director: "Grace Achieng", country: "Kenya", minutes: 101, strand: "Documentary", venue: "Cinema 2" },
  { id: "f-10", title: "Borrowed Light", director: "Samir Haddad", country: "Morocco", minutes: 92, strand: "Fiction", venue: "Cinema 2" },
  { id: "f-11", title: "Two Minutes to Kicheko", director: "Eric Mugisha", country: "Rwanda", minutes: 9, strand: "Shorts", venue: "Studio" },
  { id: "f-12", title: "A Very Slow Bird", director: "Ingrid Sollberg", country: "Norway", minutes: 14, strand: "Animation", venue: "Studio" },
  { id: "f-13", title: "Everything We Could Carry", director: "Fatou Diallo", country: "Senegal", minutes: 78, strand: "Documentary", venue: "Cinema 2" },
  { id: "f-14", title: "The Understudy", director: "Priya Raman", country: "India", minutes: 124, strand: "Fiction", venue: "Cinema 1" },
];

export type StrandFilter = Strand | "All";

export const STRAND_FILTERS: StrandFilter[] = ["All", ...STRANDS];

export function filterFilms(strand: StrandFilter): Film[] {
  return strand === "All" ? films : films.filter((f) => f.strand === strand);
}
