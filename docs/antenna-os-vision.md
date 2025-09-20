# 📖 Antenna OS — Project Overview & System Architecture

*Draft braindump for product team*

Last updated: September 17, 2025

---

## 1. Vision & Positioning

Antenna OS is a local-first operating system for the AI-empowered human.
It turns agents into modular processes, workflows into programs, and the Vault into a second brain.

- **Metaphor:** Antenna as a human productivity OS — you are the user, the orchestrator is the kernel/queen, agents are processes, tasks are syscalls, workflows are programs, and kb-keeper is the filesystem daemon.
- **Target Users:** Indie hackers, founders, engineers, productivity enthusiasts who want a private, extensible, second-brain OS.
- **Why it matters:** Current agent orchestration (Claude Flow, Fabric, etc.) is powerful but messy. Antenna simplifies:
  - Local-first (your data, your Vault).
  - Minimal modes (Plan + Build).
  - Explicit roles (subagents) instead of swarms.
  - Organized memory (kb-keeper as Vault guardian).

---

## 2. Core Concepts to Internalize

### 🖥️ Agents as Processes

Agents = processes in an OS. Modular, specialized, permissioned. Spun up when needed, terminated when done.

### 🗂️ Modes as Workspaces

OpenCode supports Plan and Build — Antenna sticks with those.
- **Plan Mode:** scope, strategize, outline.
- **Build Mode:** implement, edit, assemble.

### 💾 Memory as Filesystem (Second Brain)
- **Vault:** persistent storage for notes, conversations, artifacts.
- **Local DB + embeddings:** semantic recall + indexing.
- **Prompt Log:** reusable instructions + history.

### ⚙️ Workflows, Tasks, and Tools
- **Workflow:** multi-step program.
- **Task:** reusable script (unit of work in a workflow).
- **Tool:** driver or syscall (read, write, bash, MCP).

Subagents execute workflows → workflows call tasks → tasks invoke tools.

### 🔌 Tools as Drivers

Agents interact with the world through explicitly permissioned drivers:
- File I/O, Bash, Edit, Webfetch.
- BMAD tasks & workflows.
- MCP integrations.

### 📊 Observability as System Monitor

Like a task manager: shows what's running, what tools were called, artifacts produced, resources consumed. Builds trust and accountability.

---

## 3. Task Lifecycle in Antenna

### 1. Initialization

User issues request in Plan or Build mode → Orchestrator (queen) routes it to the right subagent.

### 2. Subagent Deployment

Subagent runs a workflow → executes tasks → calls tools.

### 3. Collaborative Execution

Subagents:
- Generate outputs using templates.
- Verify against checklists.
- Write intermediates to working memory.

### 4. Knowledge Base Stewardship

kb-keeper controls all access to the Vault:
- Organizes + auto-tags artifacts.
- Maintains the Prompt Log.
- Protects the Vault by pruning duplicates and enforcing standards.

### 5. Verification & Refinement

Subagents validate outputs → retries or rollbacks if needed → final outputs approved + logged.

### 6. Persistent Learning
- Vault stores final artifacts.
- Prompt Log records successful runs.
- DB/embeddings updated for discovery + reuse.

**👉 In short:**
- Orchestrator = Queen
- Subagents = Workers
- kb-keeper = Vault Guardian

---

## 4. System Architecture (Conceptual)

```mermaid
flowchart LR
    U[User] --> M{{Modes: Plan / Build}} --> O[Orchestrator Queen]
    
    subgraph "Antenna OS"
        O -->|dispatch| P1[Planner subagent]
        O -->|dispatch| P2[Builder subagent]
        O -->|dispatch| P3[Reviewer subagent]
        O -->|dispatch| KB[kb-keeper]
        
        subgraph "Workflows"
            direction TB
            W1[Workflow] --> T1[Task]
            T1 --> Tools
        end
        
        subgraph "Tools"
            direction TB
            R[read/write/edit]
            B[bash]
            W[webfetch]
            BMAD[BMAD tasks/workflows]
            MCP[MCP integrations]
        end
        
        P1 --> W1
        P2 --> W1
        P3 --> W1
        W1 --> Tools
        KB --> V[(Vault: notes/artifacts/prompt log)]
        KB --> DB[(Local DB + embeddings)]
    end
```

---

## 5. Agent Spec (Optimized for OpenCode)

Every agent definition includes:
- ID & Description
- Mode (subagent or primary)
- Permissions (tools, FS scope, MCPs)
- Commands (tasks/workflows it can run)
- Dependencies (templates, checklists, data)
- Quality Gates (blocking checklists)
- Artifacts Directory (where outputs live)

**Example (JSONC):**

```jsonc
{
  "id": "planner",
  "description": "Helps design strategies, specs, and roadmaps",
  "mode": "subagent",
  "model": "anthropic/claude-sonnet-4",
  "tools": { "read": true, "write": true, "webfetch": true },
  "permissions": { "fs": "scoped:/vault" },
  "commands": ["create-prd", "summarize-docs", "draft-roadmap"],
  "dependencies": {
    "templates": ["prd-template.md", "roadmap-template.md"],
    "checklists": ["planning-dod.md"]
  },
  "artifactsDir": "vault/plans/"
}
```

---

## 6. Roles & Responsibilities

- **Orchestrator:** Queen/kernel. Routes requests to subagents.
- **Subagents:** Specialized processes for planning, building, reviewing, tagging, etc.
- **kb-keeper:** Vault guardian, auto-tagger, prompt-log manager, memory steward.

---

## 7. Guiding Frameworks

- **Agile:** outer loop (cadence, backlog, priorities).
- **SPARC:** inner loop (spec → pseudocode → architecture → refinement → completion).
- **Together:** Agile runs the OS at the project level, SPARC structures workflows at the task level.

---

## 8. Operational Principles

1. **Local-first** — no cloud dependency, user owns data.
2. **Two modes only** — Plan and Build. No sprawl.
3. **Everything leaves an artifact** — if it isn't stored, it didn't happen.
4. **Least privilege** — agents/tools only get what they need.
5. **Data-driven configuration** — behaviors controlled by workflow/task registries, not hardcoding.
6. **Observability baked in** — every action logged, every artifact tagged.

---

## 9. Next Steps for MVP

1. **Implement Agent Builder workflow** → translate user-provided prompts into subagent definitions (JSONC + prompt file).
2. **Lock down Planner and Builder subagents** with basic workflows.
3. **Stand up kb-keeper** for Vault management and tagging.
4. **Add checklists + templates** for task verification + artifact generation.
5. **Wire minimal observability** (usage log, session stats).

---

## 10. Long-Term Vision

- **More modes** (Review, Ship, Observe) once stable.
- **Subagent libraries** for growth marketing, UX design, etc.
- **Companion app** + Mac-mini deployment for local LLM hosting.
- **Agent economy** (currency/provenance) when workflows mature.

---

## Summary

**👉 Antenna OS is a productivity operating system where:**
- You are the user.
- Orchestrator is the kernel/queen.
- Subagents are processes.
- Workflows are programs.
- Tasks are syscalls.
- Tools are drivers.
- kb-keeper is the filesystem daemon guarding your second brain.