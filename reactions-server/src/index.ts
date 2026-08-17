import { DurableObject } from 'cloudflare:workers'

export interface Env {
  REACTION_ROOM: DurableObjectNamespace<ReactionRoom>
}

/**
 * Server-side allowlist. The audience page is an unauthenticated public URL, so
 * anything accepted here ends up rendered on the projected screen. Only these
 * six strings ever do. Never widen this to "any short string".
 */
const ALLOWED = ['\u{1F525}', '\u{1F44F}', '\u{1F602}', '\u{1F92F}', '\u{2764}\u{FE0F}', '\u{1F914}']

/**
 * How long the room buffers taps before pushing one frame to the deck. Short,
 * because this sits directly in the delay between a tap and the screen. It only
 * needs to be long enough to coalesce genuinely simultaneous taps into one send.
 */
const FLUSH_MS = 50

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'POST, OPTIONS',
  'access-control-allow-headers': 'content-type',
  // Only reached by clients that send a JSON body. The audience page does not,
  // precisely so it never pays for a preflight. Cache it for the stragglers.
  'access-control-max-age': '86400',
}

export class ReactionRoom extends DurableObject<Env> {
  /** Emoji counts accumulated since the last flush. */
  #pending = new Map<string, number>()
  #flushScheduled = false

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env)

    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS totals (
          emoji TEXT PRIMARY KEY,
          count INTEGER NOT NULL DEFAULT 0
        )
      `)
    })

    // Keepalive handled by the runtime, so a heartbeat never wakes the object.
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'))
  }

  /** Deck viewers connect here. The audience never opens a socket, it just POSTs. */
  async fetch(_request: Request): Promise<Response> {
    const pair = new WebSocketPair()
    const [client, server] = Object.values(pair)

    this.ctx.acceptWebSocket(server)
    server.send(JSON.stringify({ type: 'hello', totals: this.#totals() }))

    return new Response(null, { status: 101, webSocket: client })
  }

  /**
   * Called by the Worker for each audience tap. There is deliberately no rate
   * limit: the room is a dozen people who know each other. The only guards are
   * the emoji allowlist here and the particle cap on the deck.
   */
  react(emoji: string): { ok: boolean } {
    if (!ALLOWED.includes(emoji)) return { ok: false }

    this.#pending.set(emoji, (this.#pending.get(emoji) ?? 0) + 1)

    // Persist before the in-memory frame goes out, so a mid-talk eviction cannot
    // lose the running total the deck shows on reconnect.
    this.ctx.storage.sql.exec(
      `INSERT INTO totals (emoji, count) VALUES (?, 1)
       ON CONFLICT(emoji) DO UPDATE SET count = count + 1`,
      emoji,
    )

    this.#scheduleFlush()
    return { ok: true }
  }

  #totals(): Record<string, number> {
    const rows = this.ctx.storage.sql
      .exec<{ emoji: string; count: number }>('SELECT emoji, count FROM totals')
      .toArray()
    return Object.fromEntries(rows.map((r) => [r.emoji, r.count]))
  }

  #scheduleFlush() {
    if (this.#flushScheduled) return
    this.#flushScheduled = true
    setTimeout(() => {
      this.#flushScheduled = false
      this.#flush()
    }, FLUSH_MS)
  }

  #flush() {
    if (this.#pending.size === 0) return

    const frame = JSON.stringify({ type: 'burst', counts: Object.fromEntries(this.#pending) })
    this.#pending.clear()

    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.send(frame)
      } catch {
        // Socket died between getWebSockets() and send(). webSocketClose cleans up.
      }
    }
  }

  async webSocketClose(ws: WebSocket, code: number, reason: string) {
    // 1005 means "no status received" and is not a legal close code to send back.
    ws.close(code === 1005 ? 1000 : code, reason)
  }

  async webSocketError(ws: WebSocket) {
    try {
      ws.close(1011, 'error')
    } catch {
      // Already gone.
    }
  }
}

function roomFrom(url: URL): string {
  // Room names are namespaced per talk so two decks never share a stream.
  const raw = url.searchParams.get('room') ?? 'default'
  return raw.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 48) || 'default'
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS })
    }

    // Deck subscribes.
    if (url.pathname === '/ws') {
      if (request.headers.get('Upgrade') !== 'websocket') {
        return new Response('Expected Upgrade: websocket', { status: 426 })
      }
      return env.REACTION_ROOM.getByName(roomFrom(url)).fetch(request)
    }

    // Audience taps. Fire and forget, so a phone on bad wifi just retries the
    // next tap instead of nursing a broken socket.
    if (url.pathname === '/react' && request.method === 'POST') {
      // Emoji in the query string keeps this a CORS "simple request": no custom
      // headers, so the browser never sends a preflight. That is a whole extra
      // round trip removed from every tap, which is the single largest thing
      // standing between a tap and the screen. The JSON body path stays for
      // curl and anything scripted.
      let emoji = url.searchParams.get('emoji') ?? ''

      if (!emoji) {
        try {
          const body = (await request.json()) as { emoji?: unknown }
          if (typeof body.emoji === 'string') emoji = body.emoji
        } catch {
          return Response.json({ ok: false }, { status: 400, headers: CORS })
        }
      }

      if (!emoji) {
        return Response.json({ ok: false }, { status: 400, headers: CORS })
      }

      const result = await env.REACTION_ROOM.getByName(roomFrom(url)).react(emoji)
      return Response.json(result, { headers: CORS })
    }

    return new Response('reactions: GET /ws?room=slug, POST /react?room=slug', { status: 404 })
  },
}
