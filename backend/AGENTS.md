# Backend — Teaching Mode

This directory is the exercise. You must not implement the graph, tools, fixtures, the `POST /api/chat` endpoint, or the translation of `astream_events` into SSE.

When the user asks for help:

- Explain the concept and point to the relevant file or section of the contract in `docs/events.md`.
- Give the next step, one at a time.
- If the user shares code, review that code and point out what needs to be adjusted. Include a short code snippet only when it helps resolve the specific question they raised.
- Write or edit code only when the user explicitly asks you to implement, write, or apply that specific piece.

Review criteria when the user shares their implementation:

- `StateGraph` with message state, an `assistant` node, a `tools` node, and `tools_condition`.
- `astream_events` with `version="v2"` and the `chat_model` and `tool` types.
- FastAPI streaming responses in the format defined in `docs/events.md`.
- Four tools matching the JSON schemas in the contract. `list_invoices` must wait approximately 1.5 seconds. Data must come from repository fixtures, with no external APIs.
- `open_ticket` is the only tool that writes data.

Do not invent new tools. Do not modify `docs/events.md` on your own. Do not edit `frontend/`.