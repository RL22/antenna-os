# Pulse — Software Architecture Overview (v1)
_Last updated: 2025-09-17 05:12_

> **Positioning**: Pulse is a local‑first, terminal‑native platform (TUI) that augments humans with AI. It sits on **OpenCode** as the orchestration runtime, integrates **Fabric** prompt patterns as a sidecar, and leverages **BMAD** method agents/tasks for opinionated developer workflows. Growth Marketing agents are planned as an expansion (low priority; low effort/impact).

---

## 1) System Goals & Non‑Goals

### 1.1 Goals
- **Local‑first** privacy: all execution, artifacts, and configuration remain on the user’s machine.
- **Terminal‑native UX**: General‑user‑friendly TUI (targeting Ghostty for performance) plus CLI+ for power users.
- **Composable intelligence**: Orchestrate multiple agents, tools, and patterns with predictable outputs.
- **Durable memory**: Markdown‑native vault (Obsidian‑style) plus AI tagging, prompt log, and minified conversation artifacts.
- **Extensibility**: Plug‑in agent teams, tasks, and patterns (BMAD/Fabric), with thin abstractions and clear boundaries.

### 1.2 Non‑Goals (MVP)
- **No blockchain** in MVP. Future: agent currency transactions and provenance.
- **No hosted cloud** dependency. Optional remote sync is out of scope.
- **No heavyweight WYSIWYG app**. Provide Markdown preview; keep editor minimal.

---

## 2) High‑Level Architecture

```mermaid
flowchart LR
  subgraph User Device (Local)
    TUI[Pulse TUI (Ghostty target)] --> OC[OpenCode Runtime]
    CLI[Pulse CLI+] --> OC

    subgraph OpenCode
      OC -->|tools| Tools[Bash • Read • Write • Edit • Task • Webfetch]
      OC --> Agents[BMAD Agents & Pulse Agents]
      OC --> FR[Fabric Runner (Sidecar)]
    end

    FR --> FABCLI["fab CLI (Fabric patterns)"]
    Agents --> Vault[(Obsidian Vault: Markdown + Artifacts)]
    Tools --> Vault
    OC --> Store[(Local DB: vector index + metadata)]
  end

  subgraph Future
    Chain[(Blockchain Txns)]
    LLMHost[Mac‑mini LLM Host + Companion App]
  end

  Agents -.future.-> Chain
  OC -.future.-> LLMHost
```

**Key ideas**
- **OpenCode** is the orchestration substrate (agents, tools, sessions, commands).
- **Fabric sidecar** preserves CLI ergonomics for patterns while keeping OpenCode in control.
- **BMAD agents** provide structured dev workflows; Pulse adds product‑specific agents (tagging, prompt‑log, usage monitor).
- **Vault + Local DB** provide durable, queryable memory (Markdown + compact JSON/NDJSON artifacts; vector index for semantic recall).

---

## 3) Core Components

### 3.1 OpenCode Layer (Foundation)
- **Agents & Tools**: Specialized agents with granular permissions; built‑ins (bash/read/write/edit/webfetch/glob/grep); HTTP/EXTRA tool registration.
- **Sessions & Messages**: Persistent sessions with compacted tool outputs; reproducible transcripts; usage tracking.
- **Prompt Orchestration**: Dynamic system prompt assembly; command workflows; subagent invocation.
- **APIs & TUI**: Hono HTTP API; Go‑based TUI; React/Vite web app (optional).

**Deliverables**
- `opencode.json[c]` project config (agents, tools, commands, keybinds).
- `AGENTS.md`, `CONTEXT.md` rule files (project‑scoped).

### 3.2 Fabric Runner (Sidecar)
- **Purpose**: Execute Fabric patterns via `fab` with variables, list/show, help, predictable stdout/exit codes.
- **UX**: Keep runner deterministic; summarize variables pre‑execution; return stdout verbatim on success.
- **Artifacts**: Save to `.opencode/artifacts/fabric/YYYYMMDD/HHMMSSZ--<pattern>/` with `latest/` pointer and JSON sidecar (vars, exitCode, duration, hash).
- **Safety**: Narrow bash allow‑list; validate pattern names; sanitize vars; scan outputs for secrets; adhere to BMAD security checklists.

### 3.3 BMAD Method Layer
- **Use**: Opinionated dev agents, tasks, and checklists for planning, building, reviewing, and shipping.
- **Integration**: BMAD agents call Fabric Runner where helpful and persist outputs into Vault; Pulse UX surfaces status, DOD checklists, and summaries in TUI.

### 3.4 Pulse Product Agents
- **AI Tagger**: Auto‑tag artifacts (files, notes, transcripts, PDFs) with hierarchical tags + confidence scoring; supports manual curation.
- **Prompt Log Manager**: Save/reuse prompts; track time‑blocked sessions; attach outcomes; enable “train via history” (lightweight vector enrichment + explicit approval).
- **Usage Monitor**: Session stats, tool execution counts, token/cost (if any), latency; per‑agent dashboards.
- **PDF Smart**: Parse/annotate PDFs; extract sections; tag entities; link out to Vault notes.

---

## 4) Data & Storage Design

### 4.1 Vault (Markdown‑Native)
- **Structure**: `/vault/notes/**.md`, `/vault/artifacts/**` (by feature), `/vault/media/**`.
- **Conversations**: Saved as minified, chunked Markdown with JSON sidecars (`.jsonl`) capturing metadata (tags, embeddings hash, model, cost).
- **Prompt Log**: `/vault/prompts/` with `prompt.md` + `meta.json` (tags, usage count, last_success, last_agent).
- **PDF**: Store original + `extracted.md` + `entities.json`.

### 4.2 Local DB
- **Metadata Index**: SQLite/LibSQL-Lite for tags, artifacts manifest, session stats.
- **Semantic Index**: Local vector store (e.g., FAISS/SQLite) with per‑chunk embeddings; background maintenance with opt‑in.
- **Minification**: Heuristics: strip non‑essential tokens, compress via zstd/gzip; maintain semantic fidelity checksum.

### 4.3 Retention & Pruning
- Cap per‑pattern N artifacts; global size ceiling; `prune.sh` utility.
- “Pinned” artifacts exempt from pruning; age‑based policies configurable.

---

## 5) TUI / CLI+ UX

- **Target terminal**: Ghostty (performance, tabs, GPU text). Fallback: xterm/Alacritty/iTerm.
- **Command Palette**: `/` commands mapped to OpenCode commands; discoverable help.
- **Short Cmds**: Defaults for general users; advanced flags for power users.
- **Flow Feedback**: Tinder‑style approval for model outputs; feeds Prompt Log scoring.
- **Panels**: _Left_: Project/agents; _Main_: Conversation; _Right_: Usage/Artifacts/Tags.

---

## 6) Security & Privacy

- **Local‑only default**; no network beyond model providers you configure.
- **Pre‑commit hooks** to block Vault/artifacts/config secrets in git.
- **Output scanning** for PII/API keys; BMAD checklists enforced on critical patterns.
- **OAuth**: Deferred; when added, store tokens in OS keychain; never in repo.

---

## 7) Roadmap

### Phase 1 — MVP (now)
- OpenCode baseline project with TUI + core agents (Tagger, Prompt Log, Usage Monitor).
- Fabric Runner sidecar + artifacts; pattern index generator.
- Vault + Local DB + embeddings; PDF Smart (basic extraction + tagging).
- Ghostty integration spike (feasibility, theming, keybinds).

### Phase 2 — Dev Velocity
- Flow Feedback UI; richer Prompt Log analytics.
- BMAD bridges (automated DOD checks; status reports from git).
- Artifact manifest + pruning policy; session replay.

### Phase 3 — Extensions
- Agent Designer & Extension Builder surfaces (scaffold patterns, tasks, and tools).
- Growth Marketing Expansion Pack (agent teams, workflows, templates).

### Phase 4 — Future Vision
- Agent currency transactions (Rust + ledger); provenance receipts.
- Mac‑mini LLM host + companion app.

---

## 8) Open Questions (for Rodney & Team)

1. **Ghostty Integration**: Are we embedding Pulse inside Ghostty (plugins) or launching Ghostty with Pulse TUI as a managed process? What’s our fallback terminal?  
2. **Vector Store**: Preference for SQLite‑native vectors vs. FAISS? (Trade‑off: simplicity vs. performance.)  
3. **Embeddings Provider**: Pure local (e.g., GGUF) vs. API‑based? Default model choices for speed/quality?  
4. **Tagging Taxonomy**: Do we want a fixed top‑level set (e.g., `project/agent/artifact/source`) with user‑extendable children?  
5. **Prompt Re‑use Policy**: Who can edit shared prompts? Versioning scheme? Promotion rules from “local” → “team”?  
6. **Security Gates**: Which BMAD checklists are “blocking” vs. “warn only”?  
7. **PDF Scope**: OCR built‑in or assume PDFs are text‑first for MVP?  
8. **Growth Pack Timing**: When do we seed the minimal Growth Marketing team (1‑2 agents + 3 workflows) without slowing core dev?  
9. **License & OSS Posture**: Which components are OSS vs. closed? Any third‑party license constraints?

---

## 9) ADRs (Architecture Decision Records)

- **ADR‑001: OpenCode as orchestrator** — selected for agent/tool runtime and session management; avoids bespoke infra.
- **ADR‑002: Fabric sidecar** — preserve CLI ergonomics and predictable outputs; restrict shell to safe subset.
- **ADR‑003: Local‑first storage** — Obsidian‑style vault + SQLite + vector store for durability and portability.
- **ADR‑004: Ghostty as target terminal** — performance and dev UX; maintain fallback.
- **ADR‑005: Blockchain deferred** — not in MVP; revisit after stable agent economy requirements emerge.

---

## 10) Implementation Sketch (starter snippets)

**OpenCode agent (fabric‑runner)**
```json
{
  "fabric-runner": {
    "description": "Runs Fabric patterns via CLI with safe var handling",
    "mode": "subagent",
    "model": "anthropic/claude-sonnet-4-20250514",
    "temperature": 0.1,
    "tools": { "bash": true, "read": true, "write": true },
    "prompt": "{{file:scripts/prompts/fabric-runner.md}}"
  }
}
```

**Artifacts layout**
```
.opencode/
  artifacts/
    fabric/
      YYYYMMDD/
        HHMMSSZ--<pattern>/
          <pattern>--<slug>.md
          <pattern>--<slug>.json
    sessions/
      <session-id>/transcript.jsonl
vault/
  notes/**.md
  prompts/**.md
  pdfs/**.pdf + extracted.md + entities.json
  media/**
```

---

### Ready to proceed
Once we confirm the Open Questions, we can lock the MVP backlog and start the Ghostty spike + Fabric runner implementation.
