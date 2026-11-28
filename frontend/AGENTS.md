<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Frontend — você implementa

Você constrói a tela do Harbor. Não edite `backend/`.

O contrato é `docs/events.md`, na raiz do repositório. A UI consome só o que está escrito lá. Se faltar um caso, pare e pergunte. Não invente evento nem campo.

Quando for a hora do chat:

- `POST /api/chat` e leitura do corpo como SSE, no formato de quadro do contrato.
- `on_chat_model_stream` concatena `text` no turno (ignore texto vazio).
- `on_tool_start` abre um card pendente, com `name` e `input`, na posição em que chegou.
- `on_tool_end` com o mesmo `run_id` troca o card pelo `output`, ou pela `error`.
- Um card por tool: `search_help_center`, `get_account`, `list_invoices`, `open_ticket`.
- `done` encerra o carregamento. `error` mostra `message` e encerra o turno.

O endpoint ainda não existe. Dá para montar os cards contra os JSON de exemplo do contrato e deixar o cliente SSE pronto para ligar.

Antes de dizer que a tela está pronta, abra o app no browser e percorra o fluxo: enviar, ver card pendente, ver resultado, ver o texto entrar em stream.
