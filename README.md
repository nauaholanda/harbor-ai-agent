# Harbor

Support agent for a fictional SaaS subscription platform. Users ask questions about plans, invoices, and the help center. The agent calls tools, displays their results, and streams its response.

The frontend uses Next.js. The API uses FastAPI with LangGraph. They communicate over SSE, following the contract defined in [`docs/events.md`](docs/events.md).

| Directory | Description |
|---|---|
| `frontend/` | The UI. The chat interface has not been implemented yet. |
| `backend/` | The API. Currently, it only has `GET /health`. Building the graph is the exercise. |
| `docs/events.md` | The events that the UI must render. |

Planned tools: `search_help_center`, `get_account`, `list_invoices`, `open_ticket`.

## Running the project

API terminal:

```bash
cd backend
cp .env.example .env
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

Frontend terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend is available at [http://localhost:3000](http://localhost:3000). `GET http://localhost:8000/health` returns `{"status":"ok"}`.