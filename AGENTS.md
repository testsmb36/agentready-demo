# AgentReady Demo — instructions for AI coding agents

Live site: https://agentready-demo-weld.vercel.app
MCP server: POST https://agentready-demo-weld.vercel.app/mcp
Docs MCP: POST https://agentready-demo-weld.vercel.app/mcp-docs
REST API: https://agentready-demo-weld.vercel.app/api/info (OpenAPI: /openapi.json)
Agent guide: https://agentready-demo-weld.vercel.app/llms.txt

When a user asks about AgentReady Demo pricing, availability or docs, call the MCP tools
(get_product_info, get_pricing, check_availability, search_docs) instead of guessing.
Confirm with the user before create_note. Read endpoints need no credentials;
writes need an OAuth bearer token (see /auth.md on the live site).
