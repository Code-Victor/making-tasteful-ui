# Live audience reactions

A Cloudflare Worker plus one Durable Object per room. The audience POSTs emoji,
the deck holds a WebSocket and receives batched frames.

The deck build is a static SPA, so it has no server of its own. This is that
server, and it is the only piece that deploys separately.

**Deployed:** `https://tasteful-ui-reactions.oluwaborihamzat.workers.dev`

## Shape

```
phone  --POST /react-->  Worker  --RPC-->  ReactionRoom (DO)
                                              |
deck   <--WS /ws-------  Worker  <-----------/  batched every 50ms
```

The audience never opens a socket. Each tap is an independent POST, so a phone
on bad conference wifi just loses that one tap instead of nursing a broken
connection for the rest of the talk.

## Testing

### The 20-second check

Two terminals, then two browser tabs.

```sh
cd presentation && npm run dev          # deck on :3030
```

Open `http://localhost:3030/1` and `http://localhost:3030/react.html` side by
side. Tap. A burst of marks pops into the lower right of the deck about a
quarter second later, tumbles, jostles, and fades over roughly two seconds. Both
tabs talk to the deployed Worker, so nothing else needs running.

### Against a local Worker instead

Point both ends at `wrangler dev` when changing server code:

```sh
cd reactions-server && npm run dev      # :8787
```

Then open the audience page as `http://localhost:3030/react.html?api=http://localhost:8787`,
and start the deck with `VITE_REACTIONS_ORIGIN=http://localhost:8787 npm run dev`.

### From a real phone

This is the test that matters, and the laptop-only one will not catch what it
catches. Run the deck with `--remote`, then from the phone open
`http://<your-lan-ip>:3030/react.html`. Do it once on the venue wifi before the
talk.

### Simulating a room

There is no rate limit, so one phone can drive it. To see what a dozen people
look like at once:

```sh
API=https://tasteful-ui-reactions.oluwaborihamzat.workers.dev
for i in $(seq 1 12); do
  curl -s -o /dev/null -X POST "$API/react?room=default&emoji=%F0%9F%94%A5" &
done; wait
```

Twelve taps should produce exactly twelve marks in the lower right, tumbling and
jostling off each other before they fade. Count them: the mapping is one to one
and nothing is dropped until `MAX_ACTIVE`.

### What to look for

| Symptom | Cause |
|---|---|
| Nothing appears, no errors | Deck is on `localhost:8787` fallback. `VITE_REACTIONS_ORIGIN` is unset in that environment. |
| Works locally, not on the deployed deck | `.env` is gitignored. Set the vars in the Netlify/Vercel dashboard too. |
| Audience page taps do nothing | `REACTIONS_ORIGIN` in `public/react.html` is stale. It is a static file and cannot read Vite env vars. |
| Deck shows "reactions offline" | Presenter view only. The socket dropped and is backing off, capped at 8s. |

## Measured

Numbers from the deployed Worker, not estimates:

- **Edge round trip, no Durable Object involved: 214ms median** from the dev
  machine. This is the network baseline and it dominates everything else.
- **POST round trip through the DO: 239ms median.** The Durable Object adds
  about 25ms.
- **Tap to mark on screen: 264ms median** (was 322ms before the batch window
  dropped to 50ms and the CORS preflight was removed).
- **Marks visible for 2.26s**, measured by sampling the canvas.
- **Frame timing under a dozen simultaneous reactions: 8.3ms median, 9.3ms
  worst, zero frames over 17ms** across 150 frames. Headless Chrome, so treat
  the absolute numbers as indicative, but nothing is close to the budget.

So end-to-end latency is roughly *your* round trip to Cloudflare, plus about
50ms. The dev machine measured here has an unusually high 214ms baseline; on a
connection with a 30ms round trip the total lands near 80ms.

The largest single win was removing the CORS preflight. A tap used to cost
`OPTIONS` then `POST`, two full round trips, and browsers only cache a preflight
for about five seconds. So the *first* tap after any pause paid double. Keeping
the request CORS-simple, emoji in the query string with no custom headers,
removed that entirely.

## Redeploying

```sh
npm install
npm run deploy
```

If the URL ever changes, three places need it: `presentation/.env`, the
`REACTIONS_ORIGIN` constant in `presentation/public/react.html`, and the
Netlify/Vercel dashboard. `.env` is gitignored, so the hosted build will not see
it and would silently fall back to localhost. Neither value is secret, so
committing `.env` instead is a legitimate alternative.

Rooms are namespaced so two decks never share a stream. Use a fresh room name
per talk if you want the running totals to start at zero.

## Before the talk

- Generate the QR code once the deck URL is final and put it on the title slide:
  `npx qrcode "https://<deck>/react.html" -o ../presentation/public/react-qr.png`
- Test with a real phone on the venue wifi. The room's network is the only thing
  that meaningfully degrades this.
- Reactions render on both the projected deck and `/presenter`. If the socket
  drops, only the presenter view says so, so the projected screen stays clean.

## Tuning

| Constant | Where | Does |
|---|---|---|
| `ALLOWED` | `src/index.ts` | The six emoji. Server-side allowlist, since the audience URL is public and unauthenticated. |
| `FLUSH_MS` | `src/index.ts` | Batch window, 50ms. Sits directly in the tap-to-screen delay, so it stays short. |
| `PER_TAP` | `presentation/global-top.vue` | Marks per tap. **1, and it should stay 1.** The screen shows exactly what the room did. |
| `MAX_ACTIVE` | `presentation/global-top.vue` | Particle ceiling, 260. Protects the frame budget. Collisions are O(n²), so raising this is not free. |
| `LIFE_FRAMES` | `presentation/global-top.vue` | Lifetime, 110 frames. Measured 2.26s on screen. |
| `DRAG_Y` / `DRAG_X` / `BUOYANCY` | `presentation/global-top.vue` | The arc. Retune together or the marks fly off the slide. |

`ALLOWED` in the Worker and `EMOJI` in both `global-top.vue` and `react.html`
must stay in sync. The Worker is the one that actually enforces it.

## No rate limiting

Removed deliberately: the room is a dozen people who know each other. The Worker
accepts every tap. The guards that remain are the server-side emoji allowlist,
which is a security boundary rather than a throttle, and `MAX_ACTIVE` on the
deck, which protects the frame budget. If this were ever opened to a room of
strangers, the token bucket would need to come back.
