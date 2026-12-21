# AgentReady Demo authentication for agents

AgentReady Demo read tools need no credentials. Write and private endpoints use OAuth bearer tokens. This document follows the auth.md pattern for agent_auth discovery.

## Discover
Fetch https://agentready-demo-weld.vercel.app/.well-known/oauth-protected-resource and https://agentready-demo-weld.vercel.app/.well-known/oauth-authorization-server. The authorization server metadata carries an agent_auth block with identity_endpoint, claim_endpoint and events_endpoint.

## Pick a method
Supported identity types: anonymous, identity_assertion and service_auth. Anonymous is enough for the demo. identity_assertion accepts an ID-JAG assertion (urn:ietf:params:oauth:token-type:id-jag).

## Register
POST https://agentready-demo-weld.vercel.app/oauth/identity with {"identity_type":"anonymous"} to register an agent identity.

## Claim
POST https://agentready-demo-weld.vercel.app/oauth/claim to claim the identity for a user when one is involved.

## Exchange
POST https://agentready-demo-weld.vercel.app/oauth/token with grant_type=client_credentials to exchange the identity for an access_token.

## Use the access_token
Send Authorization: Bearer <access_token>. A 401 response carries WWW-Authenticate with resource_metadata pointing back to the protected-resource document.

## Errors
Errors are JSON: {"error":{"code":"...","message":"..."}} with a stable code.

## Revocation
POST https://agentready-demo-weld.vercel.app/oauth/revoke to revoke a token. Events are accepted at https://agentready-demo-weld.vercel.app/oauth/events.
