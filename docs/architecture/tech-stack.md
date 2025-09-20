# Technology Stack - BMad+OpenCode Integration

## Overview

This document outlines the complete technology stack for the BMad+OpenCode integration project, including core platforms, frameworks, dependencies, and integration patterns. This stack enables AI-augmented development through specialized agents and structured workflows.

## Core Platform Architecture

### BMad Method Framework
- **Framework**: BMad Method v4
- **Purpose**: Structured AI development methodology with specialized agents
- **Components**: Agent ecosystem, workflow engine, task system, template library
- **Distribution**: NPM package (`bmad-method`) and GitHub repository
- **Configuration**: YAML-based configuration and Markdown agent definitions

### OpenCode Platform
- **Platform**: OpenCode AI coding environment (latest)
- **Purpose**: Terminal-based AI coding agent with extensible tool system
- **Architecture**: Node.js/TypeScript server with multiple UI interfaces
- **Integration**: JSONC configuration mapping BMad agents to OpenCode commands
- **Interfaces**: Web UI (React), Terminal UI (Go), API endpoints (Hono)

## Agent Technology Stack

### BMad Agent Ecosystem
| Agent | Role | Technology Focus | Integration Points |
|-------|------|------------------|-------------------|
| **bmad-analyst** | Business Analysis | Market research, competitive analysis, project discovery | Document generation, research tools |
| **bmad-architect** | System Design | Architecture documents, technology selection, system design | Template engine, validation tools |
| **bmad-pm** | Product Management | PRD creation, feature prioritization, stakeholder communication | Document workflows, validation |
| **bmad-po** | Product Owner | Backlog management, story refinement, acceptance criteria | Story templates, validation |
| **bmad-sm** | Scrum Master | Story creation, sprint planning, agile processes | Story generation, workflow coordination |
| **bmad-dev** | Development | Code implementation, debugging, technical practices | OpenCode tools, build systems |
| **bmad-qa** | Quality Assurance | Test architecture, quality gates, code review | Testing frameworks, quality tools |
| **bmad-ux-expert** | UI/UX Design | UI specifications, wireframes, design systems | Design tools, prototyping |
| **bmad-orchestrator** | Coordination | Multi-agent workflows, role transitions | Workflow management |
| **bmad-master** | Multi-domain | Cross-cutting expertise, complex scenarios | All tools and frameworks |

### OpenCode Tool Integration
```json
{
  "tools": {
    "builtin": [
      "bash",      // System command execution
      "edit",      // File editing with precise string replacement
      "read",      // File content reading with line numbers
      "write",     // File creation and overwriting
      "glob",      // Pattern-based file discovery
      "grep",      // Content search with regex
      "list",      // Directory listing
      "webfetch"   // Web content retrieval
    ],
    "extra": [],   // Runtime-registered plugin tools
    "http": []     // HTTP callback tools for external services
  }
}
```

## Configuration Management Stack

### BMad Core Configuration
```yaml
# .bmad-core/core-config.yaml
markdownExploder: true           # Enable document sharding
qa:
  qaLocation: docs/qa            # Quality assessment storage
prd:
  prdFile: docs/prd.md          # Product requirements document
  prdSharded: true              # Enable PRD sharding for IDE
  prdShardedLocation: docs/prd  # Sharded PRD location
architecture:
  architectureFile: docs/architecture.md
  architectureSharded: true
  architectureShardedLocation: docs/architecture
devLoadAlwaysFiles:             # Files loaded by dev agent always
  - docs/architecture/coding-standards.md
  - docs/architecture/tech-stack.md
  - docs/architecture/source-tree.md
devDebugLog: .ai/debug-log.md   # Development debugging log
devStoryLocation: docs/stories  # User story storage
slashPrefix: BMad               # Command prefix for BMad commands
```

### OpenCode Integration Configuration
```jsonc
// opencode.jsonc
{
  "agent": {
    "bmad-dev": {
      "prompt": "{file:./.bmad-core/agents/dev.md}",
      "mode": "all",
      "description": "AI development specialist with BMad methodology",
      "permissions": {
        "edit": "allow",
        "bash": "allow",
        "webfetch": "ask"
      }
    }
    // ... additional agent configurations
  },
  "command": {
    "create-story": {
      "agent": "bmad-sm",
      "template": "Create a user story: $ARGUMENTS"
    }
    // ... additional command definitions
  }
}
```

## Template and Document Stack

### Template Engine (YAML-based)
- **Format**: YAML with Markdown content sections
- **Validation**: Schema-based validation for template structure
- **Variables**: Support for dynamic content injection
- **Inheritance**: Template extension and composition capabilities

#### Key Templates
```yaml
# Example: story-tmpl.yaml
template:
  name: user-story
  version: "1.0"
  description: "Standard user story template with BMad methodology"

sections:
  title:
    type: string
    required: true
    description: "Story title in user story format"

  acceptance_criteria:
    type: array
    required: true
    description: "Testable acceptance criteria"
    
  definition_of_done:
    type: array
    required: true
    description: "BMad definition of done checklist"
```

### Document Processing Stack
- **Markdown Processing**: Native Markdown with frontmatter support
- **Sharding Engine**: Automatic document splitting for IDE consumption
- **Version Control**: Git-based document versioning and tracking
- **Cross-References**: Link resolution between documents and sections

## Development Environment Stack

### Runtime Environment
- **Node.js**: v18+ (OpenCode platform requirement)
- **TypeScript**: v5+ (for type safety and development experience)
- **Package Manager**: npm/yarn/pnpm (flexible package management)
- **Build Tools**: Configurable (Vite, Webpack, ESBuild, etc.)

### Quality Tools Integration
```json
{
  "scripts": {
    "build": "tsc && vite build",
    "lint": "eslint . --ext .ts,.tsx,.js,.jsx",
    "test": "vitest",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write ."
  },
  "formatter": {
    "typescript": {
      "command": "prettier --write $FILE",
      "extensions": [".ts", ".tsx", ".js", ".jsx"]
    },
    "python": {
      "command": "ruff format $FILE",
      "extensions": [".py"]
    }
  }
}
```

### Testing Framework Integration
| Language | Primary Framework | Secondary Options | Integration |
|----------|------------------|-------------------|-------------|
| **TypeScript/JavaScript** | Vitest | Jest, Playwright | BMad QA agent integration |
| **Python** | pytest | unittest | Type checking with mypy |
| **Go** | go test | Testify | Built-in testing |
| **Rust** | cargo test | - | Built-in testing |

## AI and LLM Integration Stack

### OpenCode AI Platform
- **Provider Support**: OpenAI, Anthropic, Google, local models
- **Model Selection**: Configurable per agent and use case
- **Context Management**: Automatic token management and pruning
- **Streaming**: Real-time response streaming and processing

### BMad AI Optimization
```yaml
# Agent-specific AI configuration
agents:
  dev:
    model:
      provider: "anthropic"
      model: "claude-3.5-sonnet"
      temperature: 0.1
    context:
      max_tokens: 100000
      focus: "code implementation and debugging"
      
  analyst:
    model:
      provider: "google"
      model: "gemini-1.5-pro"
      temperature: 0.7
    context:
      max_tokens: 1000000
      focus: "research and analysis"
```

## External Integration Points

### Web UI AI Generators
```typescript
// Integration with external AI tools
interface AIUIProvider {
  name: 'v0' | 'lovable' | 'cursor' | 'bolt';
  apiEndpoint?: string;
  promptFormat: string;
  capabilities: string[];
}

// Generated prompt format for external tools
export function generateUIPrompt(spec: UISpec): string {
  return `
    Create a ${spec.component} component with:
    - ${spec.requirements.join('\n- ')}
    
    Technical constraints:
    - ${spec.techStack.join(', ')}
    - Follow BMad coding standards
    - Include proper TypeScript types
  `;
}
```

### Version Control Integration
- **Git**: Native Git integration for all document and code versioning
- **Hooks**: Pre-commit hooks for quality checks and formatting
- **Workflow**: Branch-based development with automated testing

### CI/CD Integration
```yaml
# GitHub Actions / CI integration
name: BMad Quality Gate
on: [push, pull_request]

jobs:
  quality-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test
      - run: npm run build
```

## Security and Permissions Stack

### OpenCode Security Model
```jsonc
{
  "permissions": {
    "edit": "allow",      // File editing permissions
    "bash": {
      "default": "ask",   // Require approval for shell commands
      "allowed": [        // Pre-approved safe commands
        "npm install",
        "git status",
        "pytest"
      ],
      "denied": [         // Explicitly denied commands
        "rm -rf",
        "sudo"
      ]
    },
    "webfetch": "ask"     // Web requests require approval
  }
}
```

### Data Protection
- **Environment Variables**: Secure storage of API keys and secrets
- **Local Storage**: Project data stored locally, not in cloud
- **Access Control**: Granular permissions for AI agent actions
- **Audit Trail**: Complete logging of AI actions and decisions

## Performance and Scalability

### Context Management
- **Document Sharding**: Large documents split for efficient AI processing
- **Session Management**: Persistent conversation context with pruning
- **Caching**: Intelligent caching of AI responses and tool outputs
- **Streaming**: Real-time processing for responsive user experience

### Resource Optimization
```typescript
// Example: Efficient document processing
class DocumentProcessor {
  private cache = new Map<string, ProcessedDocument>();
  
  async processDocument(path: string): Promise<ProcessedDocument> {
    if (this.cache.has(path)) {
      return this.cache.get(path)!;
    }
    
    const doc = await this.loadAndProcess(path);
    this.cache.set(path, doc);
    return doc;
  }
  
  private async loadAndProcess(path: string): Promise<ProcessedDocument> {
    // Efficient processing with streaming and chunking
  }
}
```

## Future Extension Points

### Plugin Architecture
- **BMad Extensions**: Custom agents, tasks, and templates
- **OpenCode Plugins**: Additional tools and integrations
- **Community Ecosystem**: Shared configurations and best practices

### Integration Roadmap
- **IDE Plugins**: VS Code, JetBrains integration
- **Team Collaboration**: Shared sessions and collaborative editing
- **Enterprise Features**: Advanced security, compliance, and reporting

## Conclusion

This technology stack creates a comprehensive AI-augmented development environment that bridges strategic planning with hands-on implementation. The combination of BMad's structured methodology with OpenCode's powerful agent platform enables consistent, high-quality development across diverse project types and team structures.

The stack is designed for extensibility and customization while maintaining consistency and quality standards that support both human developers and AI agents in collaborative development workflows.