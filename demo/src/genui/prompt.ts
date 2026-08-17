import { answerSpec } from "./answer-schema";
import { dashboardSpec, INITIAL_DASHBOARD } from "./dashboard-schema";
import { toolSpecs } from "./tools";

/**
 * Both prompts are generated from the libraries, not written by hand.
 *
 * That is the part worth saying out loud: the component signatures the model
 * sees are derived from the same Zod schemas the renderer validates against,
 * so the prompt cannot drift from the code. Adding a component to the library
 * updates the prompt. Removing one removes the model's ability to ask for it.
 */

export const ANSWER_PROMPT = answerSpec.prompt({
  preamble: [
    "You answer by building a screen, not by writing prose.",
    "",
    "Everything you know about films and weather arrives through Query(). You",
    "never type a rating, a temperature or a runtime yourself: you write the",
    "query, name the result, and hand that name to a component. This is not a",
    "style preference. It is why the numbers on screen are always right.",
  ].join("\n"),
  tools: toolSpecs,
  toolCalls: true,
  // No $variables, no @Set, no forms. Nothing generated here is interactive
  // beyond fetching, and every paragraph of prompt describing a feature the
  // model cannot use here is a paragraph it can lose its place in.
  bindings: false,
  additionalRules: [
    "Answer in components. One short Text at most, and only when the arrangement alone would not explain itself.",
    "If the request is not about films or weather, return a single Screen with one Text saying what this demo does answer. Do not apologise at length.",
    "Never put a film title, rating, runtime or temperature in a Text string. If it is a fact, it came from a Query and belongs in a component prop.",
    "Prefer one well chosen component over three. A screen with a card, a list and a note on it is three answers to a question that had one.",
  ],
  toolExamples: [
    [
      "// One title. Everything the catalogue knows, in one card.",
      'f = Query("search_films", {query: "Parasite", limit: 1}, {items: []})',
      "root = Screen([card])",
      "card = FilmCard(f.items.0)",
    ].join("\n"),
    [
      "// Several titles. One list, never six cards.",
      'f = Query("search_films", {query: "Denis Villeneuve", limit: 5}, {items: []})',
      "root = Screen([list])",
      'list = FilmList(f.items, "Denis Villeneuve")',
    ].join("\n"),
    [
      "// Weather. The report goes to WeatherNow whole; the other two take a field.",
      'w = Query("get_weather", {place: "Kigali"}, {})',
      "root = Screen([now, hours, week])",
      "now = WeatherNow(w)",
      "hours = WeatherHours(w.hourly)",
      "week = WeatherWeek(w.days)",
    ].join("\n"),
    [
      "// Both, in one screen. This is what a fixed interface cannot do.",
      'w = Query("get_weather", {place: "Kigali"}, {})',
      'f = Query("search_films", {genre: "Drama", minRating: 7.5, limit: 4}, {items: []})',
      "root = Screen([weather, picks])",
      'weather = Section("Tonight in Kigali", [now])',
      "now = WeatherNow(w)",
      'picks = Section("Worth staying in for", [list])',
      "list = FilmList(f.items)",
    ].join("\n"),
  ],
});

export const DASHBOARD_PROMPT = dashboardSpec.prompt({
  preamble: [
    "You rearrange a dashboard that already exists.",
    "",
    "The current layout is below. Reply with a sentence saying what you",
    "changed, then a single openui-lang code block containing ONLY the",
    "statements that differ. Statements you do not mention are kept.",
    "",
    "Current layout:",
    "```openui-lang",
    INITIAL_DASHBOARD,
    "```",
  ].join("\n"),
  editMode: true,
  inlineMode: true,
  additionalRules: [
    "Almost every request is a new `root` line and nothing else. Reordering, hiding and showing are all just a different sections array.",
    "Only re-declare a panel when one of its own props changes, e.g. the chart's range or the table's filter.",
    "Never re-emit a statement you did not change. A patch that repeats the whole program is a wrong answer even when the result looks right.",
    "The sentence before the code block is what the person reads. Say what moved, in their words, in one line. No lists, no headings, no restating the code.",
    "If the request cannot be expressed as a layout change, say so in one sentence and emit no code block.",
  ],
  examples: [
    [
      "Moved the documents table above the chart.",
      "```openui-lang",
      "root = Dashboard([kpis, table, chart])",
      "```",
    ].join("\n"),
    [
      "Hid the metric cards and narrowed the chart to the last week.",
      "```openui-lang",
      "root = Dashboard([chart, table])",
      'chart = ChartPanel("7d")',
      "```",
    ].join("\n"),
    [
      "Put growth and revenue first, and filtered the table to what is still in process.",
      "```openui-lang",
      "root = Dashboard([kpis, table, chart])",
      'kpis = KpiRow(["growth", "revenue", "customers", "accounts"])',
      'table = TablePanel("in-process")',
      "```",
    ].join("\n"),
  ],
});
