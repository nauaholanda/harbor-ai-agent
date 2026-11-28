# Harbor — API

FastAPI. Currently, it only responds to `GET /health`. The chat endpoint (`POST /api/chat`) and the LangGraph graph are yours to implement. The response format is defined in [`docs/events.md`](../docs/events.md).

```bash
cp .env.example .env
uv sync
uv run uvicorn app.main:app --reload --port 8000
```

`GET /health` returns `{"status":"ok"}`. CORS is already configured to allow `http://localhost:3000`.

Once the graph is implemented, add your API key to the `.env` file under `OPENAI_API_KEY`. This file is excluded from Git.