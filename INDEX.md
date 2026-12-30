# Workspace Index

## Files in `H:\susa ai 500\treg.to`

| File | Description | Lines |
|------|-------------|-------|
| `add.txt` | Original Treg setup reference with team token | 3 |
| `TregConfig.md` | Comprehensive Treg configuration guide | 94 |
| `KnowledgeBase.md` | Entity relationship map and knowledge structure | 47 |
| `INDEX.md` | This index file | - |

## Knowledge Base Structure

### Primary Documents
1. **TregConfig.md** - Step-by-step setup and configuration guide
   - Installation instructions for different agent types
   - Rules for making calls
   - Team token information
   - Integration guidance

2. **KnowledgeBase.md** - Structured knowledge representation
   - Core entities and relationships
   - Configuration data (team slug, token, URLs)
   - Recent actions log
   - Source documentation references
   - Confidence scores
   - AGENTS.md principle integration

3. **INDEX.md** - Workspace file index and navigation

### Knowledge Organization

#### Entities Identified
- **treg** - Tool catalog system
- **team rvcdax-s-team** - Associated team
- **JWT Token** - Authentication
- **llms.txt** - Original manifest
- **MCP connector** - Protocol endpoint

#### Relationships Defined
- token authenticates team access
- team provides tool access and balance
- catalog connects to providers
- installer sets up CLI and skills
- MCP enables agent integration

#### Confidence Levels
- Treg purpose: 10/10 (direct from docs)
- Setup procedures: 9/10 (installer docs)
- MCP details: 8/10 (requires client setup)
- Catalog size: 10/10 (official docs)

### Integration with AGENTS.md Principles

This workspace follows the global owner rules:
1. **No deletion without double confirmation** - All changes tracked
2. **Confidence 0-10 system** - Documented in KnowledgeBase.md
3. **Answer-First format** - Critical info prioritized
4. **Source marking** - All data with URL + date + derivation
5. **Fix what's missing** - New files created for gaps
6. **Script-based fixes** - Configuration documented for replication

### How to Use This Workspace

1. **Read `TregConfig.md`** for complete setup instructions
2. **Reference `KnowledgeBase.md`** for entity relationships and confidence scores
3. **Use `INDEX.md`** to navigate all workspace files
4. **Follow AGENTS.md rules** for all operations within this workspace

## Docs site (2026-12-30)

- `site/` — готовый статический SEO-сайт (GitDocs-стиль, RU): `index.html`, `capabilities.html`, `how-to-use.html`, `cases.html`, `earn.html`, `faq.html`; `assets/` (style.css, app.js, search-index.js|json); `sitemap.xml`; `robots.txt`
- `sitegen/` — генератор: `build.mjs`, `validate.mjs`, `layout.mjs`, `config.mjs`, `content/*.mjs`
- Сборка: `node sitegen/build.mjs --url https://ваш-домен/` → `site/`
- Валидация: `node sitegen/validate.mjs` (0 ошибок)
- `TODO.md` — план и статус работ

### Last Modified
- **2026-12-29** - Initial workspace setup completed
- **2026-12-30** - Docs site built (6 pages) + generator + validator