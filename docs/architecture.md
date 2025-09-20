# OpenCode-BMad Application Architecture

**Version:** 3.0
**Date:** 2025-09-19
**Author:** @architect

## 1. Overview

This document outlines the overall architecture of the opencode-bmad application - an AI-augmented development platform that combines OpenCode's terminal-native AI capabilities with BMad's structured methodology. The system enables parallel agent teams, extensible workflows, and evolving toward the Antenna OS vision.

The architecture is guided by the following principles:

- **Local-First:** All processing and data storage occurs on the user's machine, ensuring privacy and data ownership.
- **Hierarchical Coordination:** YOU → Orchestrator → Parallel Teams → Agents → Tasks workflow structure.
- **Parallel Execution:** Teams work simultaneously with coordinated handoffs for maximum efficiency.
- **Agent Specialization:** Distinct agents with bounded responsibilities following BMad methodology.
- **Extensible Framework:** Standardized patterns for adding new capabilities and agents.
- **OpenCode Integration:** Built on OpenCode's terminal-native AI platform with tool ecosystem.

## 2. System Architecture Diagram

```mermaid
flowchart TD
    subgraph User Layer
        U[You - Project Lead]
    end

    subgraph OpenCode Platform
        direction TB
        OC[OpenCode Core]
        TUI[Terminal UI]
        API[HTTP API]
        TOOLS[Tool Registry]
    end

    subgraph BMad Orchestration Layer
        direction TB
        ORCH[BMad Orchestrator]
        CONFIG[Core Config]
        WORKFLOWS[Workflows & Tasks]
    end

    subgraph Parallel Agent Teams
        direction LR
        subgraph Planning Team
            ANALYST[Analyst]
            ARCH[Architect]
            PM[PM]
            PO[PO]
            UX[UX Expert]
        end

        subgraph Execution Team
            DEV[Developer]
            QA[QA]
            AB[Agent-Builder]
        end

        subgraph Meta Team
            SM[Scrum Master]
            MASTER[BMad Master]
        end
    end

    subgraph Knowledge Layer
        direction TB
        DOCS[Documentation]
        ARTIFACTS[Knowledge Artifacts]
        TEMPLATES[Templates & Checklists]
    end

    U --> ORCH
    ORCH --> OC
    OC --> TUI
    OC --> API
    OC --> TOOLS

    ORCH --> Planning Team
    ORCH --> Execution Team
    ORCH --> Meta Team

    Planning Team --> DOCS
    Execution Team --> ARTIFACTS
    Meta Team --> TEMPLATES

    CONFIG --> ORCH
    WORKFLOWS --> ORCH

    style U fill:#ff6b6b,stroke:#333,stroke-width:3px,color:#fff
    style ORCH fill:#4ecdc4,stroke:#333,stroke-width:2px
    style OC fill:#45b7d1,stroke:#333,stroke-width:2px
```

## 3. Key Architectural Components

### 3.1. OpenCode Platform Foundation

OpenCode provides the terminal-native AI infrastructure that powers the entire system.

**Core Components:**

- **HTTP API Server:** Hono-based server exposing all functionality
- **Tool Registry:** Extensible system for bash, edit, read, write, webfetch, etc.
- **Session Management:** Persistent conversation history and context
- **Agent System:** Configurable AI agents with permissions and tools
- **Terminal UI:** Go-based TUI for direct interaction

**Integration Points:**

- Agents defined in `opencode.jsonc` with BMad prompt files
- Tools provide the execution layer for agent actions
- Sessions maintain context across agent interactions

### 3.2. BMad Orchestration Layer

The BMad framework provides structured methodology and agent coordination.

**Core Components:**

- **BMad Orchestrator:** Central routing hub for agent coordination
- **Core Configuration:** `.bmad-core/core-config.yaml` project settings
- **Workflow Engine:** Task templates and execution pipelines
- **Quality Gates:** QA processes and validation frameworks

**Agent Teams:**

- **Planning Team:** Analyst, Architect, PM, PO, UX Expert
- **Execution Team:** Developer, QA, Agent-Builder
- **Meta Team:** Scrum Master, BMad Master

### 3.3. Hierarchical Coordination Model

The system implements a clear hierarchy for workflow management.

**Coordination Flow:**

1. **You (Project Lead):** Strategic direction and final decisions
2. **BMad Orchestrator:** Central routing and team coordination
3. **Parallel Teams:** Planning, Execution, Meta teams work simultaneously
4. **Individual Agents:** Specialized roles within teams
5. **Workflows & Tasks:** Atomic units of work execution

**Communication Patterns:**

- All inter-team communication flows through Orchestrator
- Teams work autonomously within their domains
- Sync points ensure alignment and dependency management

### 3.4. Knowledge Management Layer

The system maintains comprehensive documentation and artifact management.

**Documentation Structure:**

- **docs/prd.md:** Product requirements and goals
- **docs/architecture/:** Sharded architecture documents
- **docs/stories/:** User stories and implementation details
- **docs/qa/:** Quality assessments and gates

**Artifact Flow:**

- Planning Team generates requirements and design artifacts
- Execution Team creates implementation and test artifacts
- Meta Team maintains process and method artifacts
- All artifacts stored in structured, searchable format

### 3.5. Extensibility Framework

The system is designed for evolution and capability expansion.

**Agent Generation (Phase 2):**

- Agent-Builder creates new agents following established patterns
- Discovery → Research → Specify → Generate → Validate workflow
- Automated QA validation ensures ecosystem integration

**Future Extensions (Phase 3+):**

- Knowledge management capabilities (kb-keeper + Obsidian)
- Local LLM integration for enhanced privacy
- Advanced semantic processing and search

### 3.6. Security and Privacy Model

Local-first architecture ensures user control and data privacy.

**Permission System:**

- Granular tool permissions per agent (allow/ask/deny)
- File system access scoped to necessary directories
- Web access controlled and auditable

**Data Protection:**

- All processing occurs locally
- No external data transmission requirements
- Complete user ownership of all artifacts and conversations

## 4. Workflow Execution Flow

```mermaid
sequenceDiagram
    participant You as Project Lead
    participant ORCH as BMad Orchestrator
    participant TEAM as Agent Team
    participant AGENT as Individual Agent
    participant OC as OpenCode Platform

    You->>ORCH: Strategic direction/request
    ORCH->>ORCH: Analyze request and route to appropriate team
    ORCH->>TEAM: Activate parallel team(s)
    TEAM->>AGENT: Assign specific agent
    AGENT->>OC: Execute using OpenCode tools
    OC->>AGENT: Tool execution results
    AGENT->>TEAM: Task completion + artifacts
    TEAM->>ORCH: Team output coordination
    ORCH->>ORCH: Consolidate cross-team results
    ORCH->>You: Final results + recommendations

    Note over TEAM,AGENT: Teams work in parallel
    Note over AGENT,OC: Local-first execution
    Note over ORCH: Central coordination point
```

## 5. Technology Stack

### 5.1. Core Platform

- **OpenCode:** Terminal-native AI platform (Node.js/TypeScript)
- **BMad Method:** Structured AI development methodology
- **Configuration:** JSONC for OpenCode, YAML for BMad core

### 5.2. Agent Framework

- **Runtime:** OpenCode agent system
- **Permissions:** Granular tool and file system access control
- **Tools:** bash, edit, read, write, webfetch, glob, grep
- **Models:** Configurable per agent (Anthropic, OpenAI, local)

### 5.3. Development Environment

- **Languages:** TypeScript, Markdown, YAML, JSONC
- **Documentation:** Markdown with Mermaid diagrams
- **Version Control:** Git with structured commit patterns
- **Quality:** Automated linting, testing, type checking

## 6. Evolution Roadmap

### Phase 1: Foundation ✅ COMPLETE

- BMad+OpenCode integration
- 10 specialized agents with comprehensive workflows
- Quality assurance framework
- Structured documentation system

### Phase 2: Agent Generation 🔄 CURRENT

- Agent-Builder implementation
- Standardized agent creation pipeline
- kb-keeper POC via agent generation
- Extensibility framework foundation

### Phase 3: Knowledge Integration 🔮 FUTURE

- Obsidian vault management
- Semantic search and organization
- Local embeddings and NLP pipeline
- Advanced knowledge management capabilities
