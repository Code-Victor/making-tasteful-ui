import { searchFilms } from "@/data/films";
import { getWeather } from "@/lib/weather";

/**
 * The tools the generated program calls at render time.
 *
 * Note who is calling: the browser, not the model. The model wrote
 * `Query("get_weather", {place: "Kigali"})` into the program and the renderer
 * executes it once that line arrives. The model never sees the response, so
 * there is no opportunity for it to round a temperature or misremember a
 * rating on the way through.
 */

type Body = { tool?: string; args?: Record<string, unknown> };

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return Response.json({ error: "Malformed body" }, { status: 400 });
  }

  const args = body.args ?? {};

  switch (body.tool) {
    case "search_films":
      return Response.json({
        items: searchFilms({
          genre: typeof args.genre === "string" ? args.genre : undefined,
          limit: typeof args.limit === "number" ? args.limit : undefined,
          minRating:
            typeof args.minRating === "number" ? args.minRating : undefined,
          query: typeof args.query === "string" ? args.query : undefined,
        }),
      });

    case "get_weather": {
      const place = typeof args.place === "string" ? args.place : "Kigali";
      return Response.json(await getWeather(place));
    }

    default:
      // Named rather than generic. A model that invents a tool should see the
      // name it invented come back, because that is the one line of feedback
      // that makes the mistake obvious in the console.
      return Response.json(
        { error: `Unknown tool: ${String(body.tool)}` },
        { status: 404 },
      );
  }
}
