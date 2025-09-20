# AGENTS.md - Coding Agent Guidelines

## Build/Lint/Test Commands
- **Build**: Check for `npm run build`, `yarn build`, or `make build`
- **Lint**: Look for `npm run lint`, `eslint .`, `ruff check`, or `cargo clippy`
- **Test**: Use `npm test`, `pytest`, `cargo test`, or `go test ./...`
- **Single Test**: `npm test -- --testNamePattern="TestName"` or `pytest path/to/test.py::test_name`
- **Type Check**: `npm run typecheck`, `mypy .`, or `tsc --noEmit`

## Code Style Guidelines
- **Imports**: Group by type (stdlib, third-party, local), sort alphabetically
- **Formatting**: Follow existing patterns - check for `.prettierrc`, `.eslintrc`, or similar configs
- **Types**: Use explicit types, avoid `any` in TypeScript, prefer type annotations in Python
- **Naming**: camelCase for JS/TS variables/functions, PascalCase for classes/components, snake_case for Python
- **Error Handling**: Use proper error types, don't swallow exceptions, return meaningful error messages
- **Functions**: Keep functions small and focused, use descriptive names
- **Comments**: Only add when business logic requires explanation, avoid obvious comments

## Project Conventions
- Always check existing patterns before implementing new features
- Look for framework-specific conventions (React hooks, FastAPI patterns, etc.)
- Follow security best practices - never commit secrets or expose sensitive data
- Run lint/typecheck before completing tasks to ensure code quality

## Context Material:
- read: These docs deep dive into specific areas of expertise. its packed with best practices, tips, and relevant examples.  
  - "/docs/disco/"