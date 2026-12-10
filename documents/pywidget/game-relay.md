---
layout: "default"
title: "Game rooms on the Mac mini relay (T-7923, server half)"
section: "documents"
description: "an Investor #325 c7561790958 (12-09): multiplayer and server connections &quot;should all use the Mac Mini&#x27;s server, and this should be built into the Builder&quot;. This page is the server half: the game endpoint in the relay\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/game-relay.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 49 · Wed Dec 9</span><span><code>pywidget/docs/design/game-relay.md</code></span></div><h1>Game rooms on the Mac mini relay (T-7923, server half)</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
an Investor #325 c7561790958 (12-09): multiplayer and server connections "should all use the Mac Mini's server, and
this should be built into the Builder". This page is the server half: the game endpoint in the relay and the
contract the Builder's data source and Button will call. The Builder and compiler halves come later
(`pywidget/ios/App/Builder`, `pywidget/python/pywidget_builder`). Pernille, 12-09 10:54 PM.

## Where it runs

The game rooms are part of the existing relay, `pywidget/relay/subway_relay.py`, with the rules in
`pywidget/relay/game_room.py`. They share its address, port, TLS and its checks:

- It listens on the loopback address or a private address on the Mac mini's own Wi-Fi (`--host`); `0.0.0.0` and
  public addresses are refused at start, and a request from outside loopback and the private ranges gets 403.
  Nothing is opened to the internet, and no firewall or system setting is changed.
- `--games-only` runs the rooms with no feed (`/arrivals` then answers 503). With `--feed-file` or `--mta-bd`, the
  rooms run beside the MTA route; `--mta-bd`'s test window still stops the whole server.
- Standard library only. The rules are the premades' own (`pywidget/widgets/premade/tictactoe.py`, `checkers.py`,
  `chess.py`, imported from the same checkout), so the server accepts exactly the moves the widget allows.
- Every game is in memory only; a restart forgets them all.

## Safety <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span>


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Safety caps, scrolls sideways" style="--tw:802px" markdown="1">

| Cap | Value | What happens |
|---|---|---|
| Request body | 2,048 bytes, with a Content-Length | 413 (larger), 411 (no length, or chunked); the body is not read |
| Requests per client address | 120 a minute | 429 with `Retry-After` |
| New games per client address | 20 a minute | 429 with `Retry-After` |
| Rate table | 4,096 addresses | the oldest windows are dropped first |
| Games held | 256 | 503 on create; an old game is never dropped to make room |
| Idle game | 24 hours with no join and no move | forgotten; a read does not keep a game alive |
| Connection | 30 s idle, 10 s TLS handshake | closed (the relay's existing limits) |

</div>


No personal data: a game is a code, a board and two random seat tokens. No name, account, device id or address is
asked or kept with a game (the rate table holds a client address for at most a minute's window and never with a game).

## The contract

Plain JSON, UTF-8, `Cache-Control: no-store`. Every answer has `"v": 1`; every refusal is
`{"v": 1, "error": "<words for the person>"}` with the status below.

### Calls


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: Calls, scrolls sideways" style="--tw:816px" markdown="1">

| Call | Body | Success |
|---|---|---|
| `POST /games` | `{"game": "tictactoe" \| "checkers" \| "chess"}` | 201, the game with `seat: 1` and `token` |
| `POST /games/<code>/join` | `{}` | 200, the game with `seat: 2` and `token` |
| `GET /games/<code>` (and `HEAD`) | none | 200, the game (never a token) |
| `POST /games/<code>/move` | `{"token": "...", "seq": n, "move": {...}}` | 200, the game after the move |

</div>


A code is 6 characters from `23456789ABCDEFGHJKMNPQRSTUVWXYZ` (no 0, O, 1, I or L). A token is 22 URL-safe
characters; the phone keeps its own and never shows it. A read takes no query string.

### The game

```json
{"v": 1, "code": "K7QXH2", "game": "chess", "seq": 3, "players": 2,
 "status": "playing", "turn": 2, "winner": null, "end": null,
 "state": {"board": "...", "turn": "b", "...": "the premade's own state"}, "expires_in": 86394}
```

- `status`: `"waiting"` (one player so far; no move is taken), `"playing"` or `"over"`.
- `turn`: the seat to move while playing, else `null`. Seat 1 is X, Discs or White and moves first; seat 2 is O,
  Rings or Black.
- `winner`: the seat that won, or `null` (a draw, or not over). `end`: `null` while playing; `"win"` or `"draw"` for
  Tic-tac-toe and Checkers; `"mate"`, `"stalemate"`, `"fifty"` or `"material"` for Chess.
- `state`: exactly the premade's widget state (its docstring describes it), so the same drawing code shows it.
- `seq`: the number of moves made. A move must carry the `seq` it was made on, so a tap sent twice, or a tap on a
  board the other player has since changed, is refused (409) instead of played.
- `expires_in`: seconds until the game is forgotten if no one moves.

### Moves


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Moves, scrolls sideways" style="--tw:627px" markdown="1">

| Game | `move` | Notes |
|---|---|---|
| tictactoe | `{"cell": 0..8}` | row by row from the top left |
| checkers | `{"path": [s0, s1, ...]}` | dark squares 0..31 row by row from the top (the state's own numbering); the whole move at once, every landing of a run of jumps; a capture must be taken |
| chess | `{"from": 0..63, "to": 0..63}` | a8 is 0, h1 is 63 (the state's board order); a pawn on the last rank becomes a queen |

</div>


### Statuses


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Statuses, scrolls sideways" style="--tw:404px" markdown="1">

| Status | When |
|---|---|
| 400 | not JSON, not an object, `NaN`/`Infinity`, unknown or missing keys, a move of the wrong shape, an unknown game, a token not shaped like one |
| 403 | a client outside loopback and private Wi-Fi; a token that is not a seat in this game |
| 404 | no such route; no game with that code (never made, or forgotten) |
| 405 | another method |
| 409 | joining a full game; moving while waiting, after the game is over, on an old `seq`, or out of turn |
| 411, 413 | no Content-Length or chunked; a body over 2,048 bytes |
| 422 | well-formed but against the rules (a taken square, a piece that cannot go there, a capture not taken) |
| 429 | the address's rate caps; `Retry-After` gives the seconds |
| 503 | the server holds 256 games |

</div>


## The phone's side (for the Builder half)

The phone reaches the relay only on the Mac mini's Wi-Fi (or the Simulator on the Mac itself). Off that Wi-Fi the
private address does not answer, so every call has hard limits and ends in a plain state, never a hang:

- **Timeouts:** connect 3 s; the whole request, from start to last byte, 5 s. No retry inside a widget run; in the
  app, at most one retry after 1 s for a read, never for a move (the `seq` makes a repeated move safe to refuse, but
  the person should see what happened).
- **Not reachable:** a refused or timed-out connection, a DNS or TLS failure, or a 5xx is shown as
  "Server not reachable" (DRAFT for Maren) with the last board read greyed out, if any. A 429 shows
  "Too many requests; try again shortly" and waits `Retry-After`. A 404 on a kept code shows that the game has ended
  on the server and offers a new game.
- **Reading:** a widget reads the game once per run (its timeline reload); the app polls every 2 s while it is the
  other seat's turn and the game is on screen, and stops when `status` is `"over"` or the screen closes. That stays
  under the 120 a minute cap for two players on one address.
- **Moving:** the Button sends one move with the `seq` of the board it was drawn from; on 200 it draws the answer;
  on 409 it reads the game again; on 422 it keeps the board and says the move is not allowed.
- **Day Phases (the MTA widget)** keeps reading `GET /arrivals` on the same server; it sends nothing.

What the Builder half still has to settle (not built here):

1. The relay's address on the phone: a Builder setting for the Mac mini's private address and port, with the
   Simulator's default `127.0.0.1:8787`.
2. HTTPS: the runtime's `feed.get` asks only `https://`, so the relay runs with `--cert`/`--key` the phone trusts,
   or the data source gets a narrow local-network exception. Either way, iOS's local-network permission
   (`NSLocalNetworkUsageDescription`) is needed on a real phone, and whether the widget extension may reach a
   private address directly, or the app must relay for it, is to be checked on the iPhone 17e Simulator and a device.
3. Where the seat token is kept (the widget's own state, never shared or shown) and how a person enters a code to join.
4. A data source block (read: code -> game) and a Button action (move: code, token, seq, move -> game), with the
   "Server not reachable" state as a value the canvas can show.

## Tests

`pywidget/tests/relay/test_game_room.py`, in the relay suite (`python3 pywidget/tests/run_host.py --both relay`).
Each test starts its own server on 127.0.0.1 at a free port and stops it: create, join, read, legal and illegal
moves and out-of-turn moves in all three games, a mate and a win, expiry, the game, request, create, body and
rate-table caps, a missing length and chunked bodies, bad JSON, the 403 for an outside address, and that a game keeps
no address.
{% endraw %}

</div>
