import { createLibrary, defineComponent } from "@openuidev/lang-core";
import { z } from "zod/v4";

/**
 * The library, minus the React.
 *
 * This split is not tidiness. The route handler builds the system prompt from
 * the same component definitions the browser renders with, and a route handler
 * that transitively imports a `"use client"` module evaluates it on the server,
 * where `createContext` does not exist. Splitting at the renderer keeps one
 * source of truth for the schemas and keeps React out of the server bundle.
 *
 * `@openuidev/lang-core` is the same code as `react-lang` with the React
 * adapter removed, which is why the prompt this file generates is identical to
 * the one the full library would.
 */

const filmSchema = z.object({
  id: z.string().optional(),
  title: z.string(),
  year: z.number().optional(),
  rating: z.number().optional(),
  minutes: z.number().optional(),
  certificate: z.string().optional(),
  genres: z.array(z.string()).optional(),
  director: z.string().optional(),
  cast: z.array(z.string()).optional(),
  plot: z.string().optional(),
  palette: z.array(z.string()).optional(),
});

const weatherDaySchema = z.object({
  day: z.string(),
  code: z.number().optional(),
  condition: z.string().optional(),
  high: z.number(),
  low: z.number(),
});

const weatherSchema = z.object({
  place: z.string(),
  country: z.string().optional(),
  tempC: z.number(),
  feelsLike: z.number().optional(),
  condition: z.string().optional(),
  code: z.number().optional(),
  humidity: z.number().optional(),
  windKph: z.number().optional(),
  high: z.number().optional(),
  low: z.number().optional(),
  hourly: z.array(z.number()).optional(),
  days: z.array(weatherDaySchema).optional(),
  live: z.boolean().optional(),
});

/** No renderer here on purpose. The .tsx module supplies it. */
const NO_VIEW = null;

const textProps = z.object({
  text: z.string(),
  tone: z.enum(["body", "lead", "muted"]).optional(),
});

export const TextDef = defineComponent({
  component: NO_VIEW,
  description:
    "One short paragraph of prose. Use for a sentence of framing, never for data that a component below already shows.",
  name: "Text",
  props: textProps,
});

const noteProps = z.object({
  text: z.string(),
  variant: z.enum(["info", "success", "warning"]).optional(),
});

export const NoteDef = defineComponent({
  component: NO_VIEW,
  description:
    "A single tinted line for a caveat or a correction, e.g. that a title was not in the catalogue.",
  name: "Note",
  props: noteProps,
});

const filmCardProps = z.object({
  film: filmSchema,
  note: z.string().optional(),
});

export const FilmCardDef = defineComponent({
  component: NO_VIEW,
  description:
    "Full detail card for ONE film: poster, rating, genres, plot, cast. Use when the answer is about a specific title.",
  name: "FilmCard",
  props: filmCardProps,
});

const filmListProps = z.object({
  films: z.array(filmSchema),
  title: z.string().optional(),
});

export const FilmListDef = defineComponent({
  component: NO_VIEW,
  description:
    "Compact ranked rows for several films. Use for results, recommendations, or anything with more than two titles.",
  name: "FilmList",
  props: filmListProps,
});

const weatherNowProps = z.object({ report: weatherSchema });

export const WeatherNowDef = defineComponent({
  component: NO_VIEW,
  description:
    "Current conditions for one place: temperature, condition, high and low, humidity and wind.",
  name: "WeatherNow",
  props: weatherNowProps,
});

const weatherWeekProps = z.object({ days: z.array(weatherDaySchema) });

export const WeatherWeekDef = defineComponent({
  component: NO_VIEW,
  description:
    "Seven day outlook as range bars on a shared scale. Pass the report's days array.",
  name: "WeatherWeek",
  props: weatherWeekProps,
});

const weatherHoursProps = z.object({
  temps: z.array(z.number()),
  label: z.string().optional(),
});

export const WeatherHoursDef = defineComponent({
  component: NO_VIEW,
  description:
    "Sparkline of the next 24 hourly temperatures. Pass the report's hourly array.",
  name: "WeatherHours",
  props: weatherHoursProps,
});

const CONTENT = [
  TextDef.ref,
  NoteDef.ref,
  FilmCardDef.ref,
  FilmListDef.ref,
  WeatherNowDef.ref,
  WeatherWeekDef.ref,
  WeatherHoursDef.ref,
] as const;

const rowProps = z.object({ children: z.array(z.union([...CONTENT])) });

export const RowDef = defineComponent({
  component: NO_VIEW,
  description:
    "Side by side. Children wrap and share the width evenly. Two or three children only.",
  name: "Row",
  props: rowProps,
});

const sectionProps = z.object({
  title: z.string(),
  children: z.array(z.union([...CONTENT, RowDef.ref])),
  subtitle: z.string().optional(),
});

export const SectionDef = defineComponent({
  component: NO_VIEW,
  description:
    "A titled group. Use when one answer has two distinct parts, e.g. weather and then what to watch.",
  name: "Section",
  props: sectionProps,
});

const screenProps = z.object({
  children: z.array(z.union([...CONTENT, RowDef.ref, SectionDef.ref])),
});

export const ScreenDef = defineComponent({
  component: NO_VIEW,
  description: "The root. One column. Every answer starts here.",
  name: "Screen",
  props: screenProps,
});

export const ANSWER_DEFS = [
  ScreenDef,
  RowDef,
  SectionDef,
  TextDef,
  NoteDef,
  FilmCardDef,
  FilmListDef,
  WeatherNowDef,
  WeatherWeekDef,
  WeatherHoursDef,
];

export const ANSWER_GROUPS = [
  {
    name: "Layout",
    components: ["Screen", "Row", "Section"],
    notes: [
      "- Screen is always the first statement: root = Screen([...]).",
      "- Row only when two things genuinely compare. One thing in a Row is a bug.",
    ],
  },
  {
    name: "Prose",
    components: ["Text", "Note"],
    notes: [
      "- At most one Text per answer, and never one that restates the card under it.",
    ],
  },
  {
    name: "Film",
    components: ["FilmCard", "FilmList"],
    notes: [
      "- One or two titles: FilmCard each. Three or more: a single FilmList.",
      "- Never invent a film. Only pass objects that came out of search_films.",
    ],
  },
  {
    name: "Weather",
    components: ["WeatherNow", "WeatherWeek", "WeatherHours"],
    notes: [
      "- WeatherNow takes the whole report. WeatherWeek takes report.days. WeatherHours takes report.hourly.",
      "- Show WeatherNow before either of the other two.",
    ],
  },
];

/** Prompt generation only. Never rendered; every component here has no view. */
export const answerSpec = createLibrary({
  componentGroups: ANSWER_GROUPS,
  components: ANSWER_DEFS,
  root: "Screen",
});

export type TextProps = z.infer<typeof textProps>;
export type NoteProps = z.infer<typeof noteProps>;
export type FilmCardProps = z.infer<typeof filmCardProps>;
export type FilmListProps = z.infer<typeof filmListProps>;
export type WeatherNowProps = z.infer<typeof weatherNowProps>;
export type WeatherWeekProps = z.infer<typeof weatherWeekProps>;
export type WeatherHoursProps = z.infer<typeof weatherHoursProps>;
export type RowProps = z.infer<typeof rowProps>;
export type SectionProps = z.infer<typeof sectionProps>;
export type ScreenProps = z.infer<typeof screenProps>;
