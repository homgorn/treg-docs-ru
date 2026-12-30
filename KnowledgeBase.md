# Knowledge Base for treg Workspace

## Entities and Relationships

### Core Entities
- **treg** - Tool catalog for agents (OpenRouter equivalent for tools)
- **team rvcdax-s-team** - The team associated with this workspace
- **JWT Token** - Authentication credential for team access
- **llms.txt** - Legacy manifest file at https://treg.to/llms.txt
- **MCP connector** - https://treg.to/mcp/ for Model Context Protocol integration

### Key Relationships
- **token → team**: The JWT token authenticates access to team rvcdax-s-team
- **team → tools**: Team token provides access to registered tools and balance
- **catalog → providers**: Treg catalog connects to 150+ providers with 4,600+ tools
- **installer → CLI**: `https://treg.to/install.sh` sets up the Treg CLI and skills
- **MCP → integration**: Model Context Protocol endpoint for agent integration

### Configuration Data
- **Team slug**: `rvcdax-s-team`
- **Token prefix**: `eyJ1aWQiOjIyOTgwMiwidHYiOjAsImF1ZCI6ImlkZW50aXR5Iiwib3JnIjoicnZjZGF4LXMtdGVhbSIsImtnIjo0NTI2MzYsInNjcCI6InRlYW0ifQ`
- **Base URL**: `https://treg.to`
- **Skills index**: `https://treg.to/.well-known/skills/index.json`

### Recent Actions
- **2026-12-29**: Workspace initialized with `add.txt` containing Treg setup reference and team token
- **2026-12-29**: `TregConfig.md` created - comprehensive configuration guide
- **2026-12-29**: `KnowledgeBase.md` created - entity relationship map and configuration data
- **2026-12-30**: Treg MCP connected to OpenChamber — `treg` server added to `opencode.jsonc` `mcp.servers` (remote, Bearer token inline), backup `opencode.jsonc.bak-before-treg-20261230-012429`; `TREG_TOKEN` User env var set
- **2026-12-30**: Connection verified — MCP `balance` returns team `rvcdax-s-team`, identity `rvcdax@gmail.com`, $0.99911; 13 MCP tools + 4 treg skills available
- **2026-12-30**: Discovery — treg MCP `initialize` returns 200 with any bearer token; auth validated only on tool calls; `{env:...}` interpolation did not resolve in the pre-existing OpenCode process, so token stored inline

### Source Documentation
- Primary: `https://treg.to/llms.txt` - Original Treg specification
- Secondary: `https://treg.to/skill.md` - Operating guide (to be read before first call)
- Integration: `https://treg.to/mcp/` - MCP server endpoint
- CLI: `https://github.com/superdesigndev/treg/blob/main/USAGE.md` - CLI reference

### Confidence Scores
- Treg purpose and function: **10/10** - Directly from official documentation
- Setup procedures: **9/10** - Based on official installer documentation
- MCP integration details: **8/10** - Requires actual MCP client setup
- Provider catalog size: **10/10** - Stated in official docs (4,600+ tools, 150+ providers)

### Key Principles (from AGENTS.md integration)
1. **Answer-First format**: Critical information in first 150-300 characters
2. **Information density**: Exact facts preferred over general statements
3. **Entity disambiguation**: NAP (Name, Address, Phone) consistency matters
4. **Trust citations**: Authoritative sources increase credibility
5. **Source marking**: All data marked with URL + date + derivation method