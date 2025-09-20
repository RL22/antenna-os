# Coding Standards - BMad+OpenCode Integration

## Overview

This document defines coding standards and development patterns for the BMad+OpenCode integration project. These standards ensure consistency, quality, and maintainability across all development work while leveraging both BMad methodology and OpenCode platform capabilities.

## BMad-Specific Development Patterns

### Document-Driven Development
- **Always check for existing documentation** before starting implementation
- **Reference sharded documents** in `docs/prd/` and `docs/architecture/` for context
- **Update documentation** when implementation deviates from specifications
- **Create stories** that align with documented epics and requirements

### Agent-Aware Code Organization
- **Structure code for AI consumption**: Clear, well-commented, modular patterns
- **Use descriptive names** that communicate intent to both humans and AI agents
- **Minimize cognitive load**: Each file/function should have a single, clear purpose
- **Follow existing patterns** established in the `.bmad-core/` framework

### Quality Integration Patterns
- **Test-first development**: Align with QA agent expectations from `docs/qa/`
- **Incremental validation**: Commit working functionality in small, testable units
- **Risk awareness**: Consider quality gates and non-functional requirements
- **Documentation tracking**: Maintain traceability to requirements and architecture

## Code Style Guidelines (Enhanced from AGENTS.md)

### Language-Specific Standards

#### TypeScript/JavaScript
```typescript
// Use explicit types, avoid 'any'
interface AgentConfig {
  name: string;
  description: string;
  mode: 'primary' | 'subagent' | 'all';
  permissions: AgentPermissions;
}

// Group imports: stdlib -> third-party -> local
import { readFile } from 'fs/promises';
import { z } from 'zod';
import { Agent } from '../agent/agent.js';

// Use descriptive function names
export async function createAgentFromTemplate(
  template: AgentTemplate,
  context: ProjectContext
): Promise<Agent.Info> {
  // Implementation
}
```

#### Python
```python
# Use type annotations
from typing import Dict, List, Optional
from dataclasses import dataclass

@dataclass
class StoryConfig:
    epic: str
    title: str
    acceptance_criteria: List[str]
    priority: Optional[int] = None

# Use snake_case for variables/functions
def create_story_from_epic(epic_doc: str, story_config: StoryConfig) -> str:
    """Create a user story from epic documentation.
    
    Args:
        epic_doc: The epic documentation content
        story_config: Configuration for the story creation
        
    Returns:
        Generated story markdown content
    """
    pass
```

### File and Directory Organization

#### Project Structure Alignment
```
project/
├── .bmad-core/              # BMad framework (read-only)
├── docs/                    # Project documentation
│   ├── architecture/        # Architecture specs (sharded)
│   ├── prd/                 # Requirements (sharded)  
│   ├── stories/             # User stories
│   └── qa/                  # Quality assessments
├── src/                     # Source code
│   ├── agents/              # Custom agent extensions
│   ├── tasks/               # Custom task implementations
│   └── utils/               # Shared utilities
└── tests/                   # Test suites
```

#### Naming Conventions
- **Files**: `kebab-case.ts`, `snake_case.py`, `PascalCase.tsx` (React components)
- **Directories**: `kebab-case` for most, `camelCase` for established patterns
- **Variables**: Language-specific conventions (camelCase TS/JS, snake_case Python)
- **Constants**: `SCREAMING_SNAKE_CASE`
- **Types/Interfaces**: `PascalCase`

### Error Handling and Validation

#### Robust Error Patterns
```typescript
// Use typed errors with context
class ValidationError extends Error {
  constructor(
    message: string,
    public field: string,
    public value: unknown
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Return Results pattern for predictable error handling
type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

async function validateStoryFormat(content: string): Promise<Result<Story, ValidationError>> {
  try {
    const story = parseStoryContent(content);
    return { success: true, data: story };
  } catch (error) {
    return { 
      success: false, 
      error: new ValidationError('Invalid story format', 'content', content) 
    };
  }
}
```

#### Input Validation
- **Validate all external inputs** using schema validation (Zod, Pydantic, etc.)
- **Sanitize user content** before processing or storage
- **Provide meaningful error messages** that guide resolution
- **Log errors appropriately** for debugging and monitoring

## BMad Framework Integration

### Working with BMad Agents
```typescript
// Extend BMad agents properly
interface CustomAgentConfig extends Agent.Info {
  customCapabilities?: string[];
  projectContext?: ProjectContext;
}

// Use BMad task patterns
export async function executeCustomTask(
  context: TaskContext,
  parameters: TaskParameters
): Promise<TaskResult> {
  // Follow BMad task execution patterns
  // 1. Validate inputs
  // 2. Load required context
  // 3. Execute with proper error handling
  // 4. Return structured results
}
```

### Template Integration
```yaml
# Follow BMad template patterns
template:
  name: custom-template
  version: "1.0"
  description: "Custom template following BMad patterns"
  
sections:
  - name: overview
    required: true
    validation: "Must include purpose and scope"
    
  - name: implementation
    required: true
    validation: "Must include acceptance criteria"
```

### Quality Alignment
- **Follow QA agent expectations**: Structure code for easy testing and validation
- **Implement defensive programming**: Validate assumptions and handle edge cases
- **Use consistent patterns**: Align with existing BMad framework conventions
- **Document decisions**: Explain non-obvious choices for future maintainers

## Security and Best Practices

### Data Handling
- **Never commit secrets**: Use environment variables or secure configuration
- **Validate all inputs**: Assume all external data is potentially malicious
- **Sanitize outputs**: Prevent injection attacks in generated content
- **Minimize privileges**: Use least-privilege principles for file and system access

### Performance Considerations
- **Optimize for AI consumption**: Structure code for efficient AI analysis
- **Cache expensive operations**: Especially file I/O and external API calls
- **Use streaming where appropriate**: For large document processing
- **Profile and measure**: Don't optimize prematurely, but measure performance

### Dependency Management
- **Pin versions**: Use exact versions for reproducible builds
- **Audit dependencies**: Regularly check for security vulnerabilities
- **Minimize dependencies**: Prefer standard library when possible
- **Document choices**: Explain why specific dependencies were chosen

## Development Workflow Integration

### Git Practices
- **Commit working increments**: Each commit should represent a complete, testable change
- **Write meaningful commit messages**: Follow conventional commit format when possible
- **Create focused branches**: One feature/story per branch
- **Review before merging**: Use pull requests for code review

### Testing Standards
- **Write tests first**: Align with TDD practices promoted by QA agent
- **Test public interfaces**: Focus on behavior, not implementation details
- **Use meaningful test names**: Tests should document expected behavior
- **Maintain test data**: Keep test fixtures current and realistic

### Documentation Maintenance
- **Update docs with code changes**: Keep documentation in sync with implementation
- **Write self-documenting code**: Use clear naming and structure
- **Add comments for business logic**: Explain the "why", not the "what"
- **Maintain README files**: Keep setup and usage instructions current

## Tool and Build System Integration

### OpenCode Integration
- **Follow OpenCode tool patterns**: Use established tool interfaces and conventions
- **Handle tool permissions**: Respect configured tool access controls
- **Provide clear tool descriptions**: Help AI agents understand tool capabilities
- **Use structured parameters**: Leverage Zod schemas for tool parameter validation

### Build and Deployment
- **Maintain build scripts**: Ensure `npm run build`, `yarn build`, etc. work consistently
- **Use linting**: Configure and maintain ESLint, Prettier, or language-specific linters
- **Automate quality checks**: Integrate type checking, testing, and linting in CI/CD
- **Document deployment**: Maintain clear deployment and setup instructions

## Conclusion

These coding standards support the BMad methodology's emphasis on quality, structure, and AI-augmented development while leveraging OpenCode's powerful agent and tool ecosystem. Adherence to these standards ensures code that is maintainable, testable, and aligned with the project's architectural vision.

Remember: The goal is to write code that serves both human developers and AI agents effectively, supporting the collaborative development model that BMad+OpenCode enables.