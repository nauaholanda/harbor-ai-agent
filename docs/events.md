# Harbor SSE Contract

The frontend consumes only this file. The backend emits these events from `astream_events` (LangGraph, `version="v2"`), with `include_types` set to `chat_model` and `tool`. The event name on the network is the LangGraph event name, with two additional events defined here: `done` and `error`.

## Request

`POST /api/chat`

`Content-Type: application/json`

`Accept: text/event-stream`

```json
{
  "messages": [
    { "role": "user", "content": "What is the plan for ana@harbor.dev?" }
  ]
}
```

`messages` is the conversation history, ordered from oldest to newest. Each item has a `role` (`user` or `assistant`) and `content` (string). The response is the SSE body. No JSON response is returned.

## Frame

Each event is a frame, with a newline after the event type, another after the data, and a blank line at the end:

```
event: on_tool_start
data: {"run_id":"9a1b","name":"get_account","input":{"email":"ana@harbor.dev"}}

```

`data` is a single-line JSON object. The client separates frames using the blank line.

Response headers: `Content-Type: text/event-stream`, `Cache-Control: no-cache`.

## Events

| Event | When | `data` |
|---|---|---|
| `on_chat_model_start` | The model starts a step | `{ "run_id": string }` |
| `on_chat_model_stream` | A chunk of text arrives | `{ "run_id": string, "text": string }` |
| `on_chat_model_end` | The model step finishes | `{ "run_id": string }` |
| `on_tool_start` | A tool starts | `{ "run_id": string, "name": string, "input": object }` |
| `on_tool_end` | A tool finishes | `{ "run_id": string, "name": string, "output": object \| null, "error": string \| null }` |
| `done` | The graph has finished and no more frames will be sent | `{}` |
| `error` | Server failure; ends the turn | `{ "message": string }` |

`text` may be empty while the model is preparing a tool call. The UI ignores empty text.

In `on_tool_end`, a successful execution includes a populated `output` and `error: null`. A failed tool execution includes `output: null` and `error` containing a short message. Both fields are always present.

A turn may contain multiple model steps and multiple tool calls. Frames are sent in the order in which they occur.

## How the UI handles events

Each user message generates one assistant turn.

- Text from `on_chat_model_stream` is appended to the turn in order.
- `on_tool_start` opens a pending card with `name` and `input`, positioned where the event was received (between text that has already appeared and text that will arrive later).
- `on_tool_end` with the same `run_id` replaces that card with the result.
- `done` clears the loading state.
- `error` displays `message` and ends the turn.

## Tools

The UI renders one card per `name`. Successful `output` payloads follow the formats below.

### `search_help_center`

Input: `{ "query": string }`

```json
{
  "articles": [
    { "slug": "cancelar-plano", "title": "How to cancel your plan", "excerpt": "Cancellation takes effect at the end of the billing cycle." }
  ]
}
```

### `get_account`

Input: `{ "email": string }`

```json
{
  "id": "acc_ana",
  "name": "Ana Lima",
  "email": "ana@harbor.dev",
  "plan": "pro",
  "status": "active"
}
```

`plan`: `free`, `pro`, or `team`. `status`: `active`, `past_due`, or `canceled`.

### `list_invoices`

Input: `{ "account_id": string }`

This tool waits approximately 1.5 seconds before responding so the pending card remains visible.

```json
{
  "invoices": [
    {
      "id": "inv_1042",
      "amount_cents": 4900,
      "currency": "BRL",
      "status": "open",
      "due_date": "2026-12-05"
    }
  ]
}
```

`status`: `open`, `paid`, or `void`. `amount_cents` is an integer. `due_date` follows the `YYYY-MM-DD` format.

### `open_ticket`

Input: `{ "account_id": string, "summary": string }`

```json
{
  "ticket_id": "tkt_18",
  "status": "open",
  "summary": "Outstanding invoice on the pro plan"
}
```

The `status` in this tool's result is always `open`.

## Example

Question: "What is the plan for ana@harbor.dev?"

```
event: on_chat_model_start
data: {"run_id":"m1"}

event: on_chat_model_end
data: {"run_id":"m1"}

event: on_tool_start
data: {"run_id":"t1","name":"get_account","input":{"email":"ana@harbor.dev"}}

event: on_tool_end
data: {"run_id":"t1","name":"get_account","output":{"id":"acc_ana","name":"Ana Lima","email":"ana@harbor.dev","plan":"pro","status":"active"},"error":null}

event: on_chat_model_start
data: {"run_id":"m2"}

event: on_chat_model_stream
data: {"run_id":"m2","text":"Ana is on the "}

event: on_chat_model_stream
data: {"run_id":"m2","text":"pro plan, which is active."}

event: on_chat_model_end
data: {"run_id":"m2"}

event: done
data: {}

```