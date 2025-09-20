# BMad+OpenCode Integration - Comprehensive Documentation

## Introduction

This document captures the CURRENT STATE of the BMad+OpenCode integration, serving as a reference for developers working with this powerful AI-driven development environment. This integration combines OpenCode's terminal-based AI coding capabilities with BMad Method's structured development methodology to create a complete development toolchain.

### Document Scope

Comprehensive documentation of the entire BMad+OpenCode integration framework, including agent ecosystems, workflows, configuration patterns, and development methodologies.

### Change Log

| Date   | Version | Description                 | Author    |
| ------ | ------- | --------------------------- | --------- |
| 2025-09-16 | 1.0     | Initial comprehensive analysis | Analyst |

## Quick Reference - Key Files and Entry Points

### Critical Files for Understanding the System

- **OpenCode Configuration**: `opencode.jsonc` - Core integration mapping BMad agents to OpenCode
- **BMad Core Config**: `.bmad-core/core-config.yaml` - Project structure and development paths
- **Agent Directory**: `.bmad-core/agents/` - All specialized development agents
- **Workflow Definitions**: `.bmad-core/workflows/` - Greenfield and brownfield development patterns
- **Task Library**: `.bmad-core/tasks/` - Executable development workflows
- **Template System**: `.bmad-core/templates/` - Document generation templates
- **User Guide**: `.bmad-core/user-guide.md` - Complete methodology documentation

### Primary Integration Points

- **Agent Mapping**: OpenCode agent definitions map to BMad Method specialists
- **Workflow Orchestration**: Structured development cycles through specialized agents
- **Document Generation**: Template-driven PRD, architecture, and story creation
- **Quality Gates**: Test-driven development with QA integration
- **Project Organization**: Standardized docs structure and file management

## High Level Architecture

### Technical Summary

The BMad+OpenCode integration creates a complete AI-driven development environment that bridges the gap between high-level strategic planning and hands-on implementation. It operates through specialized agents coordinated via OpenCode's terminal interface, following structured workflows that ensure consistent quality and methodology adherence.

### Actual Tech Stack

| Category  | Technology | Version | Notes                      |
| --------- | ---------- | ------- | -------------------------- |
| Core Platform | OpenCode | Latest | Terminal-based AI coding environment |
| Method Framework | BMad Method | v4 | Structured AI development methodology |
| Agent System | BMad Agents | v4 | Specialized development personas |
| Config Format | JSON/JSONC | - | OpenCode configuration with comments |
| Template Engine | YAML/Markdown | - | Document and workflow templates |
| Workflow Engine | YAML | - | Structured development processes |
| Task System | Markdown | - | Executable workflow definitions |

### Repository Structure Reality Check

- Type: **Monorepo** - Single repository with complete framework
- Integration Pattern: **Configuration-driven** - OpenCode agents mapped to BMad specialists
- Notable: Framework structure designed for distribution and project installation

## Source Tree and Module Organization

### Project Structure (Actual)

```text
opencode-bmad/
├── .bmad-core/                 # Complete BMad Method framework
│   ├── agents/                 # Specialized development agents
│   │   ├── analyst.md          # Business analysis and research
│   │   ├── architect.md        # System design and architecture
│   │   ├── bmad-master.md      # Multi-domain expert agent
│   │   ├── bmad-orchestrator.md # Workflow coordination agent
│   │   ├── dev.md              # Code implementation specialist
│   │   ├── pm.md               # Product management specialist
│   │   ├── po.md               # Product owner and backlog management
│   │   ├── qa.md               # Test architect and quality assurance
│   │   ├── sm.md               # Scrum master and story creation
│   │   └── ux-expert.md        # UI/UX design and prototyping
│   ├── tasks/                  # Executable workflow definitions
│   │   ├── document-project.md # Brownfield project documentation
│   │   ├── create-next-story.md # Story creation from epics
│   │   ├── review-story.md     # Story validation and QA
│   │   ├── qa-gate.md          # Quality gate assessments
│   │   └── [25+ specialized tasks]
│   ├── templates/              # Document generation templates
│   │   ├── prd-tmpl.yaml       # Product requirements document
│   │   ├── architecture-tmpl.yaml # System architecture template
│   │   ├── story-tmpl.yaml     # User story template
│   │   └── [15+ specialized templates]
│   ├── workflows/              # Structured development patterns
│   │   ├── greenfield-fullstack.yaml # New project development
│   │   ├── brownfield-fullstack.yaml # Existing project enhancement
│   │   └── [6 workflow variants]
│   ├── data/                   # Knowledge base and reference materials
│   ├── checklists/             # Quality and process checklists
│   ├── utils/                  # Framework utilities and helpers
│   └── core-config.yaml        # Core framework configuration
├── disco-docs/                 # Deep dive technical documentation
│   └── opencode-architecture-deep-dive.md # OpenCode platform analysis
├── opencode.jsonc              # OpenCode integration configuration
└── AGENTS.md                   # Agent usage guidelines and conventions
```

### Key Modules and Their Purpose

- **Agent Ecosystem**: 10 specialized agents covering all development roles from analysis to implementation
- **Workflow Engine**: 6 predefined workflows for different project types and development phases  
- **Task System**: 25+ executable tasks for specific development activities
- **Template Library**: 15+ YAML templates for consistent document generation
- **Quality Framework**: Integrated QA processes with test architecture and quality gates
- **Knowledge Base**: Comprehensive documentation and best practices

## Agent Ecosystem and Integration

### OpenCode Agent Mapping

The `opencode.jsonc` file defines how BMad Method agents are exposed in the OpenCode environment:

```json
{
  "agent": {
    "bmad-analyst": {
      "prompt": "{file:./.bmad-core/agents/analyst.md}",
      "mode": "all",
      "description": "Use for market research, brainstorming, competitive analysis, creating project briefs, initial project discovery, and documenting existing projects (brownfield)"
    },
    "bmad-architect": {
      "prompt": "{file:./.bmad-core/agents/architect.md}",
      "mode": "all", 
      "description": "Use for system design, architecture documents, technology selection, API design, and infrastructure planning"
    },
    // ... 8 additional specialized agents
  }
}
```

### Agent Capabilities Matrix

| Agent | Primary Role | Key Commands | When to Use |
|-------|--------------|--------------|-------------|
| **bmad-analyst** | Business Analysis | `*brainstorm`, `*research-prompt`, `*create-competitor-analysis` | Market research, project discovery, brownfield documentation |
| **bmad-architect** | System Design | `*create`, `*shard`, `*validate` | Architecture documents, technology selection, system design |
| **bmad-pm** | Product Management | `*create`, `*update`, `*validate` | PRD creation, feature prioritization, stakeholder communication |
| **bmad-po** | Product Owner | `*create`, `*refine`, `*prioritize` | Backlog management, story refinement, acceptance criteria |
| **bmad-sm** | Scrum Master | `*create`, `*review`, `*retrospective` | Story creation, sprint planning, agile process guidance |
| **bmad-dev** | Development | `*implement`, `*debug`, `*refactor` | Code implementation, debugging, technical best practices |
| **bmad-qa** | Quality Assurance | `*risk`, `*design`, `*review`, `*gate` | Test architecture, quality gates, code improvement |
| **bmad-ux-expert** | UI/UX Design | `*create`, `*prototype`, `*generate-prompt` | UI specifications, wireframes, design systems |
| **bmad-orchestrator** | Coordination | Multi-agent coordination | Workflow coordination, role switching guidance |
| **bmad-master** | Multi-domain | All commands | Comprehensive expertise across domains |

### Agent Permissions and Tools

All BMad agents have access to OpenCode's core toolset:

- **File Operations**: `write`, `edit`, `read` for document manipulation
- **System Integration**: `bash` for build processes and development commands  
- **Tool Access**: Full OpenCode tool ecosystem including search, web fetch, and project management

## Development Workflows

### Workflow Architecture

BMad provides structured workflows for different development scenarios:

#### 1. Greenfield Development (New Projects)

**Workflow**: `greenfield-fullstack.yaml`

```text
Analyst → PM → UX Expert → Architect → PO → [Development Cycle]
   ↓        ↓        ↓          ↓        ↓
Project  → PRD →  UI Spec → Architecture → Validation → Stories → Implementation
Brief
```

**Key Features**:
- Complete project planning from concept to architecture
- Optional AI UI generation (v0, Lovable integration)
- Comprehensive document generation and validation
- Structured handoffs between specialized agents

#### 2. Brownfield Development (Existing Projects)

**Workflow**: `brownfield-fullstack.yaml`

```text
Enhancement Classification → Documentation Analysis → Focused Planning → Implementation
        ↓                           ↓                      ↓               ↓
Single Story ←→ Small Feature ←→ Major Enhancement → Development Cycle
```

**Key Features**:
- Scope-based routing (single story vs. full planning)
- Existing system analysis and documentation
- Safe integration with legacy systems
- Technical debt and constraint awareness

### Development Cycle (Both Workflows)

The core development cycle follows a structured SM → Dev → QA pattern:

```text
1. SM creates story from sharded docs
2. User reviews and approves story  
3. Dev implements approved story
4. QA reviews and refactors code
5. User verifies completion
6. Repeat until epic complete
```

### Quality Framework Integration

#### Test Architect (QA Agent) Commands

The QA agent provides comprehensive testing and quality assurance:

- **`*risk`**: Risk assessment before development starts
- **`*design`**: Test strategy and architecture planning
- **`*trace`**: Requirements traceability during development
- **`*nfr`**: Non-functional requirements validation
- **`*review`**: Comprehensive test architecture review
- **`*gate`**: Quality gate decisions and status updates

#### Quality Gate Decision Matrix

| Status | Criteria | Action Required |
|--------|----------|----------------|
| **PASS** | All critical requirements met | None - proceed to next story |
| **CONCERNS** | Non-critical issues found | Team review recommended |
| **FAIL** | Critical issues present | Address before proceeding |
| **WAIVED** | Issues acknowledged but accepted | Document reason and approver |

## Configuration Management

### Core Configuration (`.bmad-core/core-config.yaml`)

```yaml
markdownExploder: true
qa:
  qaLocation: docs/qa
prd:
  prdFile: docs/prd.md
  prdVersion: v4
  prdSharded: true
  prdShardedLocation: docs/prd
architecture:
  architectureFile: docs/architecture.md
  architectureVersion: v4
  architectureSharded: true
  architectureShardedLocation: docs/architecture
devLoadAlwaysFiles:
  - docs/architecture/coding-standards.md
  - docs/architecture/tech-stack.md
  - docs/architecture/source-tree.md
devDebugLog: .ai/debug-log.md
devStoryLocation: docs/stories
slashPrefix: BMad
```

### Key Configuration Aspects

- **Document Sharding**: Large documents automatically split for IDE consumption
- **Quality Assurance**: Dedicated QA location and assessment tracking
- **Developer Context**: Always-loaded files for consistent development patterns
- **Project Structure**: Standardized documentation organization
- **Version Management**: Document versioning and evolution tracking

### OpenCode Integration Configuration

The `opencode.jsonc` file provides:

- **Agent Registration**: All BMad agents mapped to OpenCode commands
- **Command Definitions**: 20+ predefined commands for common tasks
- **Tool Permissions**: Granular access control for each agent
- **Mode Configuration**: Agent availability (primary, subagent, all)

## Task System and Templates

### Executable Task Architecture

BMad's task system provides 25+ executable workflows:

#### Core Tasks

- **`document-project.md`**: Comprehensive brownfield project analysis
- **`create-next-story.md`**: Story creation from sharded documentation  
- **`review-story.md`**: Story validation and quality assurance
- **`qa-gate.md`**: Quality gate assessment and decision making
- **`shard-doc.md`**: Document splitting for IDE consumption

#### Specialized Tasks

- **Analysis**: `brainstorm`, `market-research`, `competitor-analysis`
- **Planning**: `create-doc`, `brownfield-create-epic`, `brownfield-create-story`
- **Quality**: `risk-profile`, `test-design`, `trace-requirements`, `nfr-assess`
- **Management**: `execute-checklist`, `correct-course`, `index-docs`

### Template System

15+ YAML templates ensure consistent document generation:

- **`prd-tmpl.yaml`**: Complete product requirements document
- **`architecture-tmpl.yaml`**: System architecture specification
- **`story-tmpl.yaml`**: User story with acceptance criteria
- **`qa-gate-tmpl.yaml`**: Quality gate assessment format
- **`brownfield-prd-tmpl.yaml`**: Brownfield-specific requirements

## Integration Points and External Dependencies

### Development Environment Integration

| Environment | Integration Method | Key Features |
|-------------|-------------------|--------------|
| **Terminal** | OpenCode native CLI | Direct agent invocation, real-time file operations |
| **Web UI** | BMad team bundles | Cost-effective planning, large context windows |
| **IDE** | OpenCode integration | Code-aware development, structured workflows |

### External Tool Integration

- **AI UI Generators**: v0, Lovable.ai integration via prompt generation
- **Version Control**: Git integration for change tracking and commits
- **Build Systems**: Support for npm, yarn, cargo, and other build tools
- **Testing Frameworks**: Language-agnostic test integration and validation

### BMad Method Ecosystem

- **BMad CLI**: `npx bmad-method install` for project initialization
- **Team Bundles**: Pre-configured agent teams for web platforms
- **Knowledge Base**: Comprehensive methodology documentation
- **Community**: Discord, GitHub, and YouTube resources

## Development Best Practices

### Workflow Optimization

#### Phase 1: Planning (Web UI)
- Use large context models (Gemini 1M+ tokens)
- Generate comprehensive documents once
- Leverage multiple agent brainstorming
- Cost-effective comprehensive planning

#### Phase 2: Development (IDE)
- Shard documents for focused development
- Clean agent context for each story
- Sequential story implementation
- Real-time validation and testing

### Agent Usage Patterns

#### Context Management
- **Clean Chats**: Start new conversations for each major phase
- **Role Clarity**: Use appropriate specialist for each task
- **Document Handoffs**: Save and reference documents between agents
- **Incremental Progress**: Small, focused development cycles

#### Quality Assurance Integration
- **Early Risk Assessment**: Run QA risk analysis before development
- **Test-Driven Development**: Use QA test design during planning
- **Continuous Validation**: Mid-development trace and NFR checks
- **Comprehensive Review**: Full QA assessment before story completion

### Project Organization Standards

#### Document Structure
```text
docs/
├── prd.md                    # Product requirements (complete)
├── architecture.md           # System architecture (complete)
├── prd/                      # Sharded PRD sections
├── architecture/             # Sharded architecture sections  
├── stories/                  # Individual user stories
└── qa/                       # Quality assessments and gates
    ├── assessments/          # Risk, test design, NFR analyses
    └── gates/                # Quality gate decisions
```

#### File Naming Conventions
- **Stories**: `{epic}.{story}-{slug}.md`
- **QA Assessments**: `{epic}.{story}-{type}-{YYYYMMDD}.md`
- **Quality Gates**: `{epic}.{story}-{slug}.yml`

## Technical Debt and Known Issues

### Current Implementation Status

#### Strengths
- **Complete Agent Ecosystem**: All development roles covered
- **Structured Workflows**: Proven patterns for different project types
- **Quality Integration**: Comprehensive QA and testing framework
- **Document-Driven Development**: Consistent specification and implementation
- **Flexible Configuration**: Adaptable to different project structures

#### Areas for Enhancement
- **Story Review Task**: Referenced in workflows but not yet implemented
- **Epic Retrospective**: Planned task for continuous improvement
- **Advanced Templates**: Some domain-specific templates still in development
- **Integration Examples**: More real-world implementation examples needed

### Workarounds and Considerations

#### Context Management
- **Large Documents**: Use sharding for documents >50KB in IDE environments
- **Agent Switching**: Create new conversations when changing development phases
- **File References**: Always save documents to project structure for cross-agent access

#### Quality Standards
- **Advisory Gates**: QA decisions are recommendations, not blockers
- **Team Flexibility**: Organizations choose their own quality standards
- **Risk Tolerance**: Waiver process for accepted technical debt

## Getting Started Guide

### Installation and Setup

#### Option 1: Web UI Planning
1. Navigate to `dist/teams/`
2. Copy `team-fullstack.txt` content
3. Create Gemini Gem or CustomGPT
4. Upload with instructions: "Your critical operating instructions are attached"
5. Type `/help` to begin

#### Option 2: Full IDE Integration  
```bash
# Install BMad Method to project
npx bmad-method install

# Configure for OpenCode
# Follow installation prompts for IDE integration
```

### First Project Workflow

#### Greenfield (New Project)
1. **Start Planning**: Use web UI with BMad team bundle
2. **Create Documents**: Analyst → PM → UX → Architect → PO cycle
3. **Validate Quality**: PO master checklist and document alignment
4. **Switch to IDE**: Copy documents to project docs/ folder
5. **Shard Documents**: PO agent splits documents for development
6. **Begin Development**: SM → Dev → QA cycle for each story

#### Brownfield (Existing Project)
1. **Install Framework**: `npx bmad-method install` in existing project
2. **Analyze System**: Use Analyst agent with `*document-project`
3. **Plan Enhancement**: PM creates brownfield PRD
4. **Quality Check**: PO validates integration safety
5. **Create Stories**: SM creates stories from available documentation
6. **Implement Safely**: Dev with awareness of existing constraints

### Command Quick Reference

#### Essential Agent Commands
```bash
# Planning Phase
@bmad-analyst *brainstorm {topic}
@bmad-pm *create
@bmad-architect *create  
@bmad-po *validate

# Development Phase
@bmad-sm *create
@bmad-dev # Follow story tasks
@bmad-qa *review {story}

# Quality Assurance
@bmad-qa *risk {story}      # Before development
@bmad-qa *design {story}    # Test strategy  
@bmad-qa *trace {story}     # During development
@bmad-qa *gate {story}      # Final decision
```

## Conclusion

The BMad+OpenCode integration represents a comprehensive AI-driven development framework that combines strategic planning with hands-on implementation. By leveraging specialized agents, structured workflows, and quality-driven processes, it enables teams to maintain high development velocity while ensuring consistent quality and methodology adherence.

The framework is designed for real-world development scenarios, handling both greenfield projects and complex brownfield enhancements with equal sophistication. Its modular architecture allows teams to adopt the components they need while maintaining flexibility in their development approach.

### Success Factors

- **Agent Specialization**: Each role maintains focused expertise
- **Workflow Structure**: Proven patterns reduce decision fatigue  
- **Quality Integration**: Built-in testing and validation processes
- **Document-Driven**: Specifications guide consistent implementation
- **Flexible Adoption**: Use components that fit your team's needs

### Future Evolution

The integration continues to evolve with new tasks, enhanced templates, and improved workflow patterns. The active BMad community contributes to ongoing refinement and expansion of capabilities, ensuring the framework remains current with development best practices and AI advancement.