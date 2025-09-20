# Source Tree Structure - BMad+OpenCode Integration

## Overview

This document defines the complete project structure and organization patterns for BMad+OpenCode integration projects. Understanding this structure is critical for development agents to navigate, create, and maintain files consistently across projects.

## Root Level Organization

```
project-root/
├── .bmad-core/                 # BMad Method framework (managed by framework)
├── .opencode/                  # OpenCode-specific configurations (optional)
├── docs/                       # Project documentation (managed by developers)
├── src/                        # Source code (project-specific)
├── tests/                      # Test suites (project-specific)
├── .ai/                        # AI-specific files and logs
├── node_modules/               # Dependencies (auto-generated)
├── dist/                       # Build outputs (auto-generated)
├── opencode.jsonc              # OpenCode configuration
├── package.json                # Node.js project configuration
├── AGENTS.md                   # OpenCode agent instructions (optional)
└── README.md                   # Project overview
```

## .bmad-core/ Framework Structure (Read-Only)

The `.bmad-core/` directory contains the complete BMad Method framework and should be treated as read-only by development agents:

```
.bmad-core/
├── agents/                     # BMad agent definitions
│   ├── analyst.md              # Business analysis specialist
│   ├── architect.md            # System architecture specialist  
│   ├── bmad-master.md          # Multi-domain expert
│   ├── bmad-orchestrator.md    # Workflow coordination
│   ├── dev.md                  # Development specialist
│   ├── pm.md                   # Product management specialist
│   ├── po.md                   # Product owner specialist
│   ├── qa.md                   # Quality assurance specialist
│   ├── sm.md                   # Scrum master specialist
│   └── ux-expert.md            # UI/UX design specialist
├── tasks/                      # Executable workflow definitions
│   ├── create-next-story.md    # Story creation from epics
│   ├── document-project.md     # Brownfield documentation
│   ├── qa-gate.md              # Quality gate assessment
│   ├── review-story.md         # Story validation
│   ├── shard-doc.md            # Document sharding
│   └── [20+ additional tasks]
├── templates/                  # Document generation templates
│   ├── architecture-tmpl.yaml  # System architecture template
│   ├── prd-tmpl.yaml          # Product requirements template
│   ├── story-tmpl.yaml        # User story template
│   ├── qa-gate-tmpl.yaml      # Quality gate template
│   └── [10+ additional templates]
├── workflows/                  # Structured development patterns
│   ├── greenfield-fullstack.yaml   # New project workflow
│   ├── brownfield-fullstack.yaml  # Existing project workflow
│   ├── greenfield-service.yaml    # Service-only new project
│   ├── brownfield-service.yaml    # Service-only enhancement
│   ├── greenfield-ui.yaml         # UI-only new project
│   └── brownfield-ui.yaml         # UI-only enhancement
├── checklists/                 # Quality and process checklists
│   ├── architect-checklist.md  # Architecture validation
│   ├── story-dod-checklist.md  # Story definition of done
│   ├── pm-checklist.md         # Product management checklist
│   └── [additional checklists]
├── data/                       # Knowledge base and references
│   ├── bmad-kb.md              # BMad methodology knowledge
│   ├── technical-preferences.md    # Technology selection guidance
│   ├── test-levels-framework.md   # Testing strategy framework
│   └── [additional reference data]
├── utils/                      # Framework utilities
│   ├── bmad-doc-template.md    # Document formatting standards
│   └── workflow-management.md  # Workflow execution guidance
└── core-config.yaml           # Framework configuration
```

### Key Framework Files for Development Agents

#### Always-Loaded Files (per core-config.yaml)
- `docs/architecture/coding-standards.md` - Development standards and patterns
- `docs/architecture/tech-stack.md` - Technology stack documentation  
- `docs/architecture/source-tree.md` - This file (project structure)

#### Critical Framework References
- `.bmad-core/core-config.yaml` - Core framework configuration
- `.bmad-core/agents/dev.md` - Development agent persona and capabilities
- `.bmad-core/tasks/` - Available executable workflows for development
- `.bmad-core/templates/` - Document generation templates

## docs/ Project Documentation Structure

The `docs/` directory contains all project-specific documentation in a standardized structure:

```
docs/
├── architecture.md             # Complete architecture document (v4)
├── prd.md                      # Product requirements document (v4)
├── architecture/               # Sharded architecture sections
│   ├── coding-standards.md     # Development standards (this doc's sibling)
│   ├── tech-stack.md          # Technology stack (this doc's sibling)
│   ├── source-tree.md         # Source tree structure (this document)
│   ├── overview.md            # Architecture overview section
│   ├── backend.md             # Backend architecture section
│   ├── frontend.md            # Frontend architecture section
│   ├── data.md                # Data architecture section
│   ├── security.md            # Security architecture section
│   ├── deployment.md          # Deployment architecture section
│   └── integration.md         # Integration patterns section
├── prd/                       # Sharded PRD sections
│   ├── epic-1-core.md         # Core functionality epic
│   ├── epic-2-ui.md           # User interface epic
│   ├── epic-3-integration.md  # Integration epic
│   └── [additional epics]
├── stories/                   # Individual user stories
│   ├── {epic}.{story}-{slug}.md   # Story files with naming pattern
│   └── example: core.1-user-auth.md
├── qa/                        # Quality assurance documentation
│   ├── assessments/           # QA assessments and analyses
│   │   ├── {epic}.{story}-risk-{YYYYMMDD}.md
│   │   ├── {epic}.{story}-test-design-{YYYYMMDD}.md
│   │   └── {epic}.{story}-nfr-{YYYYMMDD}.md
│   └── gates/                 # Quality gate decisions
│       └── {epic}.{story}-{slug}.yml
└── [project-specific docs]    # Additional documentation as needed
```

### Documentation File Naming Conventions

#### Story Files
- **Pattern**: `{epic}.{story}-{slug}.md`
- **Example**: `core.1-user-authentication.md`
- **Components**:
  - `epic`: Short epic identifier (e.g., 'core', 'ui', 'api')
  - `story`: Story number within epic (1, 2, 3, etc.)
  - `slug`: Descriptive kebab-case identifier

#### QA Assessment Files
- **Risk Assessment**: `{epic}.{story}-risk-{YYYYMMDD}.md`
- **Test Design**: `{epic}.{story}-test-design-{YYYYMMDD}.md`
- **NFR Assessment**: `{epic}.{story}-nfr-{YYYYMMDD}.md`
- **Quality Gate**: `{epic}.{story}-{slug}.yml`

#### Document Versioning
- **Major documents** (prd.md, architecture.md) include version in frontmatter
- **Version format**: v1, v2, v3, v4 (current standard is v4)
- **Sharded documents** inherit version from parent document

## src/ Source Code Organization

The source code structure varies by project type but follows consistent patterns:

### Full-Stack Application
```
src/
├── agents/                     # Custom BMad agent extensions
│   ├── custom-dev.md          # Project-specific dev agent
│   └── domain-expert.md       # Domain-specific expertise
├── backend/                    # Backend application code
│   ├── api/                   # API routes and controllers
│   ├── models/                # Data models and schemas
│   ├── services/              # Business logic services
│   ├── middleware/            # Express/Fastify middleware
│   ├── config/                # Configuration management
│   └── utils/                 # Shared backend utilities
├── frontend/                   # Frontend application code
│   ├── components/            # Reusable UI components
│   ├── pages/                 # Page-level components
│   ├── hooks/                 # Custom React hooks
│   ├── services/              # API integration services
│   ├── utils/                 # Frontend utilities
│   ├── types/                 # TypeScript type definitions
│   └── assets/                # Static assets
├── shared/                     # Code shared between frontend/backend
│   ├── types/                 # Shared TypeScript types
│   ├── utils/                 # Shared utility functions
│   └── constants/             # Shared constants
├── tasks/                      # Custom BMad task implementations
│   ├── deploy-application.md  # Deployment automation
│   └── run-integration-tests.md   # Integration testing
└── utils/                      # Project-wide utilities
    ├── database.ts            # Database connection utilities
    ├── logger.ts              # Logging configuration
    └── validation.ts          # Input validation schemas
```

### Service/API Project
```
src/
├── api/                       # API implementation
│   ├── routes/                # Route definitions
│   ├── controllers/           # Request handlers
│   ├── middleware/            # Custom middleware
│   └── validators/            # Request validation
├── business/                  # Business logic layer
│   ├── services/              # Core business services
│   ├── models/                # Domain models
│   └── repositories/          # Data access layer
├── infrastructure/            # Infrastructure concerns
│   ├── database/              # Database configuration
│   ├── external/              # External service integrations
│   └── messaging/             # Event/message handling
└── shared/                    # Shared utilities and types
    ├── types/                 # Type definitions
    ├── utils/                 # Utility functions
    └── constants/             # Application constants
```

### Frontend-Only Project
```
src/
├── components/                # React/Vue/Angular components
│   ├── common/                # Shared/reusable components
│   ├── layout/                # Layout components
│   └── feature/               # Feature-specific components
├── pages/                     # Page-level components
├── services/                  # External service integration
├── hooks/                     # Custom hooks (React)
├── stores/                    # State management (Redux, Zustand, etc.)
├── utils/                     # Utility functions
├── types/                     # TypeScript type definitions
├── assets/                    # Static assets (images, fonts, etc.)
└── styles/                    # Styling (CSS, SCSS, styled-components)
```

## tests/ Test Structure

Test organization follows source structure with additional test-specific patterns:

```
tests/
├── unit/                      # Unit tests mirroring src/ structure
│   ├── backend/
│   ├── frontend/
│   └── shared/
├── integration/               # Integration tests
│   ├── api/                   # API integration tests
│   ├── database/              # Database integration tests
│   └── external/              # External service integration tests
├── e2e/                       # End-to-end tests
│   ├── user-journeys/         # Complete user workflow tests
│   └── critical-paths/        # Business-critical functionality tests
├── fixtures/                  # Test data and fixtures
│   ├── data/                  # Test data files
│   └── mocks/                 # Mock implementations
├── utils/                     # Test utilities and helpers
│   ├── setup.ts               # Test environment setup
│   ├── factories.ts           # Data factory functions
│   └── assertions.ts          # Custom assertion helpers
└── config/                    # Test configuration
    ├── jest.config.js         # Jest configuration
    ├── playwright.config.ts   # Playwright configuration
    └── vitest.config.ts       # Vitest configuration
```

## .ai/ AI-Specific Files

Development-specific AI files and logs:

```
.ai/
├── debug-log.md              # Development debugging log (per core-config.yaml)
├── context/                  # Agent context files
│   ├── current-story.md      # Currently active story context
│   └── session-notes.md      # Development session notes
├── prompts/                  # Custom prompts and templates
│   ├── code-review.md        # Code review prompt templates
│   └── debugging.md          # Debugging prompt templates
└── history/                  # Historical AI interactions
    ├── {YYYY-MM-DD}/         # Daily interaction logs
    └── decisions.md          # Architecture and design decisions
```

## Configuration Files Structure

### OpenCode Configuration (opencode.jsonc)
```jsonc
{
  "agent": {
    // BMad agent mappings to OpenCode
    "bmad-dev": {
      "prompt": "{file:./.bmad-core/agents/dev.md}",
      "mode": "all",
      "description": "Development specialist with BMad methodology"
    }
    // ... additional agents
  },
  "command": {
    // Custom command definitions
    "create-story": {
      "agent": "bmad-sm",
      "template": "Create user story: $ARGUMENTS"
    }
    // ... additional commands
  },
  "formatter": {
    // Code formatting configuration
    "typescript": {
      "command": "prettier --write $FILE",
      "extensions": [".ts", ".tsx"]
    }
  },
  "permissions": {
    // AI agent permissions
    "edit": "allow",
    "bash": "ask",
    "webfetch": "ask"
  }
}
```

### Package.json Integration
```json
{
  "name": "project-name",
  "scripts": {
    "build": "tsc && vite build",
    "dev": "vite dev",
    "test": "vitest",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "bmad:install": "npx bmad-method install",
    "bmad:update": "npx bmad-method update"
  },
  "dependencies": {
    // Project dependencies
  },
  "devDependencies": {
    // Development dependencies including BMad integration
  }
}
```

## File Access Patterns for Development Agents

### Always Available Files
Development agents automatically load these files for every task:
- `docs/architecture/coding-standards.md` - Coding standards and patterns
- `docs/architecture/tech-stack.md` - Technology stack documentation
- `docs/architecture/source-tree.md` - This document

### Context-Dependent Access
- **Story Development**: Load story file from `docs/stories/`
- **Epic Context**: Load relevant epic from `docs/prd/`
- **Quality Gates**: Reference `docs/qa/` for quality assessments
- **Architecture Changes**: Reference `docs/architecture/` sections

### Framework References
- **Agent Capabilities**: `.bmad-core/agents/` for understanding other agent roles
- **Task Execution**: `.bmad-core/tasks/` for workflow execution
- **Templates**: `.bmad-core/templates/` for document generation
- **Configuration**: `.bmad-core/core-config.yaml` for framework settings

## Development Workflow File Interactions

### Story Development Cycle
1. **Story Selection**: Read from `docs/stories/{epic}.{story}-{slug}.md`
2. **Epic Context**: Reference `docs/prd/{epic}-*.md` for requirements
3. **Architecture Context**: Reference `docs/architecture/` sections as needed
4. **Implementation**: Create/modify files in `src/` following patterns
5. **Testing**: Create/modify files in `tests/` with corresponding structure
6. **Quality Check**: Update `docs/qa/` with assessments and gates

### Document Updates
1. **Sharded Reading**: Access specific sections in `docs/prd/` and `docs/architecture/`
2. **Implementation Alignment**: Ensure code matches documented specifications
3. **Documentation Updates**: Update docs when implementation requires changes
4. **Version Tracking**: Maintain version consistency across related documents

## Directory Creation Guidelines

### When to Create New Directories
- **Feature Modules**: Create feature-specific directories in `src/`
- **Test Categories**: Add new test types in `tests/` as needed
- **Epic Documentation**: Create epic-specific directories in `docs/` for large epics
- **Custom Extensions**: Add project-specific directories for custom BMad extensions

### Directory Naming Standards
- **Source Code**: Use `kebab-case` for most directories, `camelCase` for established patterns
- **Documentation**: Use `kebab-case` consistently
- **Tests**: Mirror source structure exactly
- **Configuration**: Follow tool-specific conventions (e.g., `.github/`, `.vscode/`)

## Conclusion

This source tree structure supports the BMad methodology's emphasis on documentation-driven development while integrating seamlessly with OpenCode's agent-based development model. The structure is designed to be intuitive for both human developers and AI agents, providing clear organization patterns that scale from small enhancements to complex full-stack applications.

Understanding and following this structure ensures consistent project organization, efficient agent operation, and maintainable code that aligns with BMad quality standards and OpenCode integration patterns.