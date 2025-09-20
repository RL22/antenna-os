# 📖 Hybrid SPARC–BMAD Framework Overview

_For the Project Lead, Orchestrator, and Method Coach_

---

## 1. Purpose of This Document

This document defines the operating framework for human + AI/agent hybrid teams using a SPARC backbone (Agile cycles, lightweight execution) and a BMAD structure (modular roles, structured handoffs, knowledge artifacts). It introduces a hierarchical, parallel execution model to enhance efficiency and scalability.

It equips the Project Lead and Orchestrator to:

- Maintain method integrity (no drift).
- Coordinate parallel team execution.
- Continuously adapt the method to project realities.

---

## 2. Guiding Principles

1. **Agile First** – Iterative, adaptive, value-driven.
2. **Role Modularity** – Distinct agents with bounded responsibilities.
3. **Human + AI Hybridization** – Humans handle vision, alignment, and ethics; AI drives execution and documentation.
4. **Knowledge as Artifact** – Every step leaves behind structured, retrievable documentation.
5. **Continuous Improvement** – Retrospectives feed directly into method refinements.
6. **Parallel Execution** – Teams work simultaneously with coordinated handoffs.
7. **Centralized Orchestration** – Streamlined workflow management and communication.

---

## 3. Hierarchical Role Structure

### Human Leadership Layer

- **You (Project Lead)** – Strategic direction, final decisions, orchestrator coordination

### Coordination Layer

- **BMAD-Orchestrator** – Central routing hub, parallel team coordination, workflow management

### Specialist Agent Teams (Parallel Execution)

**Planning Team:**

- Analyst (analyst.md) – Breaks down requirements → structured briefs.
- Architect (architect.md) – Creates design blueprints, validates feasibility.
- PM (pm.md) – Manages resources and timelines.
- PO (po.md) – Owns vision and priorities.
- UX Expert (ux-expert.md) – Ensures user experience alignment.

**Execution Team:**

- Developer(s) (dev.md) – Execute builds (code, docs, prototypes).
- QA / Verifier (qa.md) – Validates outputs against criteria.
- Agent-Builder (agent-builder.md) – Creates specialized subagents to system specifications.

**Meta Team:**

- Scrum Master (sm.md) – Facilitates flow, rituals, and removal of blockers.
- BMAD-Master (bmad-master.md) – Comprehensive expertise across domains, process integrity.

---

## 4. Parallel Workflow Overview

1. **Strategic Direction** (You → Orchestrator)
   - Project Lead defines high-level goals and constraints.
   - Orchestrator creates execution plan across teams.

2. **Parallel Team Activation** (Orchestrator → Teams)
   - **Planning Team**:
     - Analyst translates goals into structured backlog items.
     - Architect and UX Expert collaborate on solution design.
     - PM and PO manage priorities and resources.
   - **Execution Team**:
     - Developer prepares implementation approach.
     - QA designs test strategy in parallel.
     - Agent-Builder creates/modifies agents as needed.
   - **Meta Team**:
     - SM ensures smooth agile process flow.
     - BMAD-Master maintains method integrity.

3. **Coordinated Execution** (Teams → Orchestrator)
   - Teams work in parallel, with Orchestrator managing dependencies.
   - Frequent sync points ensure alignment.
   - Artifacts flow between teams via Orchestrator.

4. **Verification & Refinement** (Orchestrator → Teams)
   - QA validates deliverables against criteria.
   - Feedback loops for continuous improvement.

5. **Final Review & Approval** (Orchestrator → You)
   - Orchestrator consolidates team outputs.
   - You review and provide final approval.

---

## 5. Knowledge Artifacts

- **Agent Specifications (Agent-Builder)** – Generated agent definitions, validation reports.
- **Backlog Items (Analyst)** – Clear, testable user stories.
- **Design Blueprints (Architect)** – Diagrams, specs, feasibility notes.
- **UX Wireframes (UX Expert)** – Journeys, mockups.
- **Build Outputs (Developer)** – Code, prototypes, docs.
- **Test Reports (QA)** – Validation logs.
- **Process Logs (Orchestrator)** – Task routing, status, team coordination records.
- **Method Notes (BMAD-Master)** – Updates, adjustments, learnings.

---

## 6. Hierarchical Role Map

```
You (Project Lead)
    │
    ▼
BMAD-Orchestrator (Central Hub)
    │
    ├─── Planning Team (Parallel)
    │    ├── Analyst ──► Architect ──► UX Expert
    │    └── PM ──► PO
    │
    ├─── Execution Team (Parallel)
    │    ├── Agent-Builder
    │    └── Developer ◄──► QA
    │
    └─── Meta Team (Parallel)
         └── SM ──► BMAD-Master
```

---

## 7. RACI Matrix

| Role               | Responsible           | Accountable       | Consulted      | Informed          |
| ------------------ | --------------------- | ----------------- | -------------- | ----------------- |
| You (Project Lead) | Strategic decisions   | Project success   | Orchestrator   | All teams         |
| BMAD-Orchestrator  | Workflow coordination | Process execution | All teams      | You               |
| Planning Team      | Requirements, Design  | Feasibility, UX   | Execution Team | Orchestrator      |
| Execution Team     | Implementation, QA    | Product quality   | Planning Team  | Orchestrator      |
| Meta Team          | Process integrity     | Method alignment  | All teams      | You, Orchestrator |

---

## 8. Orchestrator's Core Duties

- **Central Communication Hub** – Manage information flow between you and teams.
- **Parallel Execution Coordinator** – Ensure efficient team collaboration and handoffs.
- **Workflow Optimizater** – Continuously refine processes for maximum efficiency.
- **Dependency Manager** – Identify and resolve cross-team dependencies.
- **Escalation Point** – Bring critical issues to your attention when needed.

---

## 9. Continuous Improvement Cycle

1. **Observe** → Capture friction points across parallel workflows.
2. **Analyze** → Identify optimization opportunities in team interactions.
3. **Adjust** → Update process or artifacts to enhance parallel execution.
4. **Train** → Ensure all teams understand workflow changes.
5. **Document** → Record evolution in Orchestrator logs and Method notes.

---

## 10. Parallel Execution Architecture

- **Team Independence**: Each team operates autonomously within its domain.
- **Coordination Points**: Orchestrator defines clear handoff and sync moments.
- **Async Communication**: Teams share progress and artifacts asynchronously.
- **Central Message Routing**: All inter-team communication flows through Orchestrator.
- **Scalable Workflow**: Easy to add/remove teams or agents as project needs evolve.
- **Your Oversight**: Final decision authority and strategic guidance at key points.

---

## Appendix

- **Glossary of Terms** (SPARC, BMAD, backlog, sprint, parallel execution, etc.)
- **Team Checklists** (Entry/Exit criteria for parallel workflows)
- **Templates** (Artifact formats optimized for parallel team consumption)

---
