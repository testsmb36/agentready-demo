#!/usr/bin/env node
// AgentReady Demo CLI: node cli.js info|pricing|availability IL|search oauth
const base = process.env.AGENTREADY_BASE || "https://agentready-demo-weld.vercel.app";
const [cmd, arg] = process.argv.slice(2);
const paths = { info: "/api/info", pricing: "/api/pricing", availability: "/api/availability?country=" + (arg || "IL"), search: "/api/search?q=" + encodeURIComponent(arg || "") };
if (!paths[cmd]) { console.error("Usage: agentready info|pricing|availability <CC>|search <query>"); process.exit(1); }
fetch(base + paths[cmd]).then(r => r.json()).then(j => console.log(JSON.stringify(j, null, 2)));
