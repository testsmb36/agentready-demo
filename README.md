# AgentReady Demo

A tiny, free, agent-ready demo site: plain-HTML content, llms.txt, robots/sitemap,
JSON-LD, WebMCP tools in the page, a remote MCP server at `/mcp`, a public REST
API with OpenAPI at `/openapi.json`, and OAuth 2.1 discovery/endpoints.

Deploy free on Vercel (Hobby): the site gets a `*.vercel.app` subdomain, no
domain purchase needed. Static files live in `public/`; `api/index.js` is the
serverless handler for `/api/*`, `/mcp` and `/oauth/*` (see `vercel.json`).

After deploy: score it at https://ora.ai/score/<your-subdomain>.vercel.app and
with `npx is-agentic <your-subdomain>.vercel.app`, then iterate.
