# Harbor

Monorepo for the Harbor support agent, a fictional SaaS subscription platform.

- `docs/events.md` is the contract. Both the frontend and backend must comply with it. Changing an event is the user's decision, not the agent's.
- `frontend/` is where the coding agent implements the UI.
- `backend/` is where the agent answers questions and performs code reviews. The graph, tools, and `POST /api/chat` endpoint belong to the user.

The four tools are `search_help_center`, `get_account`, `list_invoices`, and `open_ticket`. Their payload formats are defined in the contract.