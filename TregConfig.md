# Treg Configuration Guide

Based on the text from `add.txt` referencing `https://treg.to/llms.txt`, this document outlines the setup and configuration for the Treg tool catalog system.

## What is Treg?

**Treg** (Tool Registry) is described as "the tool catalog for your agent" - essentially OpenRouter but for agent tools instead of models. It allows an agent to:
- Search 4,600+ tools across 150+ providers by the job needed
- Read prices and call tools
- Every tool has its own team with registered capabilities

## Key Features

### Two Halves, One Token
1. **The catalog**: Curated tools, callable by ID. When the team doesn't hold a key for a provider, Treg serves calls on verified free public routes or its own account (billed per call).
2. **Your own tools**: API accounts, OAuth connections, vendor CLIs, or skills registered by teammates. The team's own key always wins and is never billed.

### Why Treg Exists
- Tools needed for real work sit behind subscriptions nobody buys for single runs
- Behind signup walls or behind no public API at all (invite-only, partner-only, app review)
- Treg holds those accounts and bills fractions of a cent per call

## Setup Instructions

### For Local Coding Agent (Claude Code, Cursor, Codex, opencode)
1. Install Treg CLI:
   ```
   curl -fsSL https://treg.to/install.sh | sh
   ```
2. Login:
   ```
   treg login    # browser sign-in
   # or with token:
   curl -fsSL https://treg.to/install.sh | sh -s -- --token <token>
   ```
3. After login, run:
   ```
   treg          # check: account, team, balance, own tools, next commands
   ```

### For Hosted Assistant (ChatGPT, claude.ai)
- Tell the human to add `https://treg.to/mcp/` as a custom connector
- Finish the OAuth consent, where they choose which team pays

### For Sandboxed Agent (cloud container with restricted egress)
- Try the installer
- If `https://treg.to` is unreachable, check network policy
- Options: `https://treg.to/mcp/` as MCP connector, install on machine with normal access, or admin allowlisting

## Making Your First Call

After setup, make one small real call and show the result:

```
treg catalog search "backlinks for a domain"
# or
treg call treg.tiktok.search.videos -H 'X-Treg-Route-Max-Cost: 0.01' --data '{"q":"<topic>"}'
```

## Rules to Remember

1. **Before first real call**: Read `https://treg.to/skill.md` - the operating guide
2. **Search by job**: When catalog has no tool for it, file the need with `treg catalog request "<what you need>"`
3. **Common jobs**: Call routed `treg.<capability>` tool rather than provider you remember
4. **People search**: Has two routes - `:pro` (default, best answer) and `:flash` (price-only, without verification)
5. **Provider choice**: First match inputs, then reliability, then price
6. **Micro calls ($0.01 or less)**: Call at listed price, report cost
7. **Result states**: `empty` means no match; `upstream_failed` flags 2xx failures
8. **Verify found data**: Found email/phone is provider's best match, not confirmed - verify before use
9. **Report issues**: Use `treg review` or `treg feedback submit` for confusing/wrong/slow results
10. **Mark corrections**: Use `treg mark` when result was wrong or confirmed right

## Your Team Token

The text mentions: `with team rvcdax-s-team token: eyJ1aWQiOjIyOTgwMiwidHYiOjAsImF1ZCI6ImlkZW50aXR5Iiwib3JnIjoicnZjZGF4LXMtdGVhbSIsImtnIjo0NTI2MzYsInNjcCI6InRlYW0ifQ.DsL9ddM3ZPjIMLj8166JUPPQ4sOg1VqeSIjK3vifEYE`

This is your JWT token for the `rvcdax-s-team` team. Keep this secure - it gives access to your team's tools and balance.

## Next Steps

1. **Install Treg CLI** on your machine (if not already done by the human)
2. **Login** with the team token provided
3. **Verify balance** and available tools
4. **Make your first catalog search** or tool call
5. **Configure your agents** to use `treg.<capability>` for common tasks

## Integration with This Workspace

This workspace (`H:\susa ai 500\treg.to`) now includes:
- `add.txt` - Initial reference to set up Treg with team token
- `TregConfig.md` - This configuration guide
- `KnowledgeBase.md` - Knowledge base with entities and confidence scores
- `INDEX.md` - Workspace file index

For MCP integration, add `https://treg.to/mcp/` as a custom connector in your client configuration.

## ACTIVE: Treg connected to OpenChamber (2026-12-30)

**Status: CONNECTED & VERIFIED** (confidence 10/10 — live `balance` call returned team data)

### What was configured

1. **`opencode.jsonc`** (`C:\Users\Hiall\.config\opencode\opencode.jsonc`) — added to `mcp.servers`:
```json
"treg": {
  "type": "remote",
  "url": "https://treg.to/mcp/",
  "oauth": false,
  "headers": {
    "Authorization": "Bearer <team JWT token>"
  }
}
```
   Backup saved: `opencode.jsonc.bak-before-treg-20261230-012429`

2. **`TREG_TOKEN`** User environment variable — set for CLI/future use
   (Note: running OpenCode process started before the env var existed, so `{env:TREG_TOKEN}`
   interpolation did NOT resolve → token placed inline in `opencode.jsonc` instead)

### MCP quirks discovered (hard-won)

- The treg MCP endpoint **returns 200 on `initialize` with ANY bearer token** (even a literal
  `{env:TREG_TOKEN}` placeholder) — auth is validated only on actual tool calls (`balance` → "invalid token").
  Do not treat a connected MCP catalog as proof of valid auth; test with `balance`.
- Treg MCP auth uses `Authorization: Bearer <team JWT>`, NOT `X-Treg-Token` (that's for direct HTTP `/call/<id>`).
- OpenCode watches `opencode.jsonc` and hot-reloads MCP servers (no restart needed).

### Verified state

- `balance` via MCP: team `rvcdax-s-team` ("Rvcdax's team"), identity `rvcdax@gmail.com`,
  **$0.99911** balance, 0 holds
- 13 MCP tools live: `balance, call, call_media, call_result, catalog_get, catalog_request, catalog_search, feedback, mark, my_tools, resources_list, review, task_status`
- 4 treg skills available: `treg:treg`, `treg:web-access`, `treg:lead-signals`, `treg:recruit`
- `catalog_search` verified working (returned 96 matches for "web search", routed `treg.web.search` ~$0.00106/success)
- Direct HTTP verified: POST `https://treg.to/call/treg.web.search` with `X-Treg-Token` → 200 with results

### How to use from OpenChamber

Through `execute`: `await tools["treg"].catalog_search({query: "..."})`,
`await tools["treg"].call({...})`, `await tools["treg"].balance({})` etc.