import type { ToolSpec } from "@openuidev/react-lang";

/**
 * The tools the generated program is allowed to call.
 *
 * These run at render time, not generation time. The model writes
 * `Query("search_films", {...})` into the program and the Renderer calls it
 * once the statement arrives, which has two consequences worth saying out
 * loud on stage:
 *
 * 1. The model never sees the data, so it cannot get a rating wrong. It
 *    decides the shape of the answer; the app supplies the facts.
 * 2. One round trip. The model is not waiting on a tool result before it can
 *    write the next line, so the screen starts building immediately.
 */

const FILM_ITEM = {
  type: "object",
  properties: {
    id: { type: "string" },
    title: { type: "string" },
    year: { type: "number" },
    rating: { type: "number" },
    minutes: { type: "number" },
    certificate: { type: "string" },
    genres: { type: "array", items: { type: "string" } },
    director: { type: "string" },
    cast: { type: "array", items: { type: "string" } },
    plot: { type: "string" },
  },
} as const;

export const toolSpecs: ToolSpec[] = [
  {
    name: "search_films",
    description:
      "Search the film catalogue by title, director, cast or genre. Returns {items}. Everything the catalogue knows comes back on each item, so pass items straight into FilmList or an item into FilmCard.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Title, director, actor or free text. Omit to browse.",
        },
        genre: {
          type: "string",
          description:
            "One of: Action, Adventure, Animation, Biography, Comedy, Crime, Drama, Fantasy, History, Horror, Music, Mystery, Romance, Sci-Fi, Thriller, War.",
        },
        minRating: { type: "number", description: "Lowest rating to include." },
        limit: { type: "number", description: "Default 6." },
      },
    },
    outputSchema: {
      type: "object",
      properties: { items: { type: "array", items: FILM_ITEM } },
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_weather",
    description:
      "Live current conditions and a seven day outlook for one place. Returns the whole report: pass it to WeatherNow, its .days to WeatherWeek, its .hourly to WeatherHours.",
    inputSchema: {
      type: "object",
      properties: {
        place: { type: "string", description: "City name, e.g. Kigali." },
      },
      required: ["place"],
    },
    outputSchema: {
      type: "object",
      properties: {
        place: { type: "string" },
        country: { type: "string" },
        tempC: { type: "number" },
        feelsLike: { type: "number" },
        condition: { type: "string" },
        code: { type: "number" },
        humidity: { type: "number" },
        windKph: { type: "number" },
        high: { type: "number" },
        low: { type: "number" },
        hourly: { type: "array", items: { type: "number" } },
        days: {
          type: "array",
          items: {
            type: "object",
            properties: {
              day: { type: "string" },
              code: { type: "number" },
              condition: { type: "string" },
              high: { type: "number" },
              low: { type: "number" },
            },
          },
        },
      },
    },
    annotations: { readOnlyHint: true },
  },
];

/**
 * The browser side of the same contract. One endpoint, name in the body, so
 * adding a tool is one entry here and one case on the server rather than a
 * new route file each time.
 */
export const toolProvider: Record<
  string,
  (args: Record<string, unknown>) => Promise<unknown>
> = {
  get_weather: (args) => callTool("get_weather", args),
  search_films: (args) => callTool("search_films", args),
};

async function callTool(
  tool: string,
  args: Record<string, unknown>,
): Promise<unknown> {
  const response = await fetch("/api/tools", {
    body: JSON.stringify({ args, tool }),
    headers: { "content-type": "application/json" },
    method: "POST",
  });
  if (!response.ok) {
    throw new Error(`${tool} failed: ${response.status}`);
  }
  return response.json();
}
