# AgentReady Demo

A tiny, free demo service built so AI agents can find it, read it and use it.

**Who it is for:** AI agents and developers making websites agent-ready.
**Price:** 0 USD/month. Rate limit 60 requests/minute per IP.

## Use it as an agent
- WebMCP tools in the home page: getProductInfo, getPricing, checkAvailability, searchDocs, createNote
- MCP server: POST /mcp (discovery: /.well-known/mcp.json)
- REST API: /api/info, /api/pricing, /api/availability, /api/search, POST /api/notes
- OpenAPI: /openapi.json
- OAuth metadata: /.well-known/oauth-authorization-server
- Developer portal: /developers
- Docs: /docs
