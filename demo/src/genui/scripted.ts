/**
 * Canned answers, streamed at a believable pace.
 *
 * Used when there is no API key, and forceable with ?mode=script. This is not
 * a mock in the testing sense. It is the version of the demo that runs when
 * the conference wifi is a captive portal, and it exists because "let me just
 * restart the dev server" in front of two hundred people is worse than any
 * caveat you could put on a slide.
 *
 * The pacing matters. Instant is a lie about what the room will experience
 * when they build this; 60ms a line is roughly what a real stream feels like,
 * and it lets the skeletons and the layout animation actually be seen.
 */

export type ScriptedReply = { text: string; source: "scripted" };

const FILM_SINGLE = (title: string) =>
  [
    `f = Query("search_films", {query: "${title}", limit: 1}, {items: []})`,
    "root = Screen([card])",
    "card = FilmCard(f.items.0)",
  ].join("\n");

const FILM_LIST = (query: string, label: string) =>
  [
    `f = Query("search_films", {query: "${query}", limit: 5}, {items: []})`,
    "root = Screen([list])",
    `list = FilmList(f.items, "${label}")`,
  ].join("\n");

const WEATHER = (place: string) =>
  [
    `w = Query("get_weather", {place: "${place}"}, {})`,
    "root = Screen([now, hours, week])",
    "now = WeatherNow(w)",
    "hours = WeatherHours(w.hourly)",
    "week = WeatherWeek(w.days)",
  ].join("\n");

const RAINY_NIGHT_IN = [
  'w = Query("get_weather", {place: "Kigali"}, {})',
  'f = Query("search_films", {genre: "Drama", minRating: 7.5, limit: 4}, {items: []})',
  "root = Screen([weather, picks])",
  'weather = Section("Tonight in Kigali", [now])',
  "now = WeatherNow(w)",
  'picks = Section("Worth staying in for", [list])',
  "list = FilmList(f.items)",
].join("\n");

const FALLBACK = [
  "root = Screen([t])",
  't = Text("Ask about a film or the weather somewhere. This one is running from the script, so it only knows the handful of answers it was given.", "muted")',
].join("\n");

/** Matched in order. First hit wins, so put the specific cases first. */
const ANSWERS: Array<{ match: RegExp; reply: string }> = [
  { match: /rain|tonight|stay in|watch.*(rain|tonight)/i, reply: RAINY_NIGHT_IN },
  { match: /weather|forecast|temperature|hot|cold/i, reply: WEATHER("Kigali") },
  { match: /villeneuve|dune|arrival|blade runner/i, reply: FILM_LIST("Denis Villeneuve", "Denis Villeneuve") },
  { match: /peele|get out|nope/i, reply: FILM_LIST("Jordan Peele", "Jordan Peele") },
  { match: /animation|animated|miyazaki|spirited/i, reply: FILM_LIST("Animation", "Animation") },
  { match: /parasite/i, reply: FILM_SINGLE("Parasite") },
  { match: /interstellar/i, reply: FILM_SINGLE("Interstellar") },
  { match: /whiplash/i, reply: FILM_SINGLE("Whiplash") },
  { match: /film|movie|watch|recommend/i, reply: FILM_LIST("", "Highest rated") },
];

export function scriptedAnswer(prompt: string): string {
  return ANSWERS.find((entry) => entry.match.test(prompt))?.reply ?? FALLBACK;
}

const DASHBOARD_PATCHES: Array<{ match: RegExp; reply: string }> = [
  {
    match: /table.*(top|first|above|up)|move.*table|(above|before).*chart/i,
    reply: [
      "Moved the documents table above the chart.",
      "```openui-lang",
      "root = Dashboard([kpis, table, chart])",
      "```",
    ].join("\n"),
  },
  {
    match: /hide.*(chart|graph)|without.*chart|remove.*chart/i,
    reply: [
      "Hid the chart.",
      "```openui-lang",
      "root = Dashboard([kpis, table])",
      "```",
    ].join("\n"),
  },
  {
    match: /hide.*(card|metric|kpi)|remove.*(card|metric|kpi)/i,
    reply: [
      "Hid the metric cards.",
      "```openui-lang",
      "root = Dashboard([chart, table])",
      "```",
    ].join("\n"),
  },
  {
    match: /7 ?d|seven day|last week|this week/i,
    reply: [
      "Narrowed the chart to the last seven days.",
      "```openui-lang",
      'chart = ChartPanel("7d")',
      "```",
    ].join("\n"),
  },
  {
    match: /30 ?d|thirty day|last month/i,
    reply: [
      "Set the chart to the last thirty days.",
      "```openui-lang",
      'chart = ChartPanel("30d")',
      "```",
    ].join("\n"),
  },
  {
    match: /in.?process|unfinished|outstanding|not done/i,
    reply: [
      "Filtered the table down to what is still in process.",
      "```openui-lang",
      'table = TablePanel("in-process")',
      "```",
    ].join("\n"),
  },
  {
    match: /done|finished|complete/i,
    reply: [
      "Filtered the table to the finished documents.",
      "```openui-lang",
      'table = TablePanel("done")',
      "```",
    ].join("\n"),
  },
  {
    match: /growth.*first|growth.*top|reorder.*(card|metric)|growth/i,
    reply: [
      "Put growth and revenue at the front of the metric row.",
      "```openui-lang",
      'kpis = KpiRow(["growth", "revenue", "customers", "accounts"])',
      "```",
    ].join("\n"),
  },
  {
    match: /reset|start over|default|back to normal/i,
    reply: [
      "Back to the layout it started with.",
      "```openui-lang",
      "root = Dashboard([kpis, chart, table])",
      "kpis = KpiRow()",
      'chart = ChartPanel("90d")',
      'table = TablePanel("all")',
      "```",
    ].join("\n"),
  },
];

export function scriptedDashboardPatch(prompt: string): string {
  return (
    DASHBOARD_PATCHES.find((entry) => entry.match.test(prompt))?.reply ??
    "Running from the script, so I only know a handful of moves: reorder the panels, hide the chart or the cards, change the chart range, or filter the table."
  );
}

/**
 * Line at a time rather than token at a time.
 *
 * OpenUI Lang is line oriented, so a line is the unit at which the screen
 * actually changes. Streaming characters would look busier and show the room
 * nothing extra.
 */
export async function* pace(text: string, delayMs = 60): AsyncGenerator<string> {
  const lines = text.split("\n");
  for (const [index, line] of lines.entries()) {
    await new Promise((resolve) => setTimeout(resolve, delayMs));
    yield index === lines.length - 1 ? line : `${line}\n`;
  }
}
