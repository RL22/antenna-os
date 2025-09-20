# Agent Builder QA Checklist

<!--
Purpose: Comprehensive quality assurance checklist for validating new BMad agents
Version: 1.0
Usage: Run through this checklist for every new agent created by agent-builder
Author: Agent-Builder system
-->

## Pre-Validation Setup

- [ ] Agent files created in correct locations (.bmad-core/agents/, opencode.jsonc)
- [ ] All required supporting files created (templates, checklists, documentation)
- [ ] Backup of existing configuration files completed

## Specification Quality Assessment

### Agent Purpose and Scope

- [ ] Agent purpose clearly defined and bounded (not overlapping with existing agents)
- [ ] Capabilities mapped to specific tools and permissions with clear justification
- [ ] Integration points with existing BMad ecosystem identified and documented
- [ ] Success criteria measurable and testable
- [ ] Agent fills genuine gap in current ecosystem (not duplicating existing functionality)

### Role Assignment and Team Integration

- [ ] Agent correctly assigned to appropriate team (Planning/Execution/Meta)
- [ ] Workflow integration points clearly defined
- [ ] Inter-agent communication patterns established
- [ ] Knowledge artifact inputs and outputs specified
- [ ] Handoff procedures with other agents documented

## Technical Implementation Validation

### OpenCode Agent Definition Standards

- [ ] Agent definition follows established patterns from existing agents
- [ ] JSON syntax valid in opencode.jsonc
- [ ] Agent ID follows kebab-case naming convention (e.g., "agent-builder")
- [ ] Description is clear and matches "whenToUse" criteria
- [ ] Mode selection appropriate for agent type (all/subagent/primary)

### Tool Permissions and Security

- [ ] Tool permissions follow least-privilege principle
- [ ] Each tool permission justified by agent capabilities
- [ ] Web access (if granted) properly scoped and justified
- [ ] File system access appropriately restricted
- [ ] Bash permissions limited to necessary operations only

### Agent Configuration File (.md)

- [ ] Follows bmad-orchestrator.md structure and format
- [ ] Contains "Powered by BMAD™ Core" header comment
- [ ] Includes complete YAML configuration block
- [ ] Activation instructions are clear and complete
- [ ] Persona definition aligns with agent purpose
- [ ] Commands and workflows properly defined

## BMad Ecosystem Integration

### Framework Alignment

- [ ] Agent follows role patterns established in tech-stack.md
- [ ] Integrates with SPARC+BMAD framework methodology
- [ ] Workflow integration points defined and documented
- [ ] Knowledge artifact outputs follow established patterns
- [ ] Inter-agent communication patterns established

### Dependency Management

- [ ] All template dependencies exist and are accessible
- [ ] Checklist dependencies properly referenced
- [ ] Data dependencies identified and available
- [ ] Reference files correctly specified and accessible

### Team Coordination

- [ ] Agent's role in parallel execution model clearly defined
- [ ] Coordination points with Orchestrator established
- [ ] Relationship with other team members documented
- [ ] Escalation procedures for complex scenarios defined

## Security and Safety Assessment

### Permission Security

- [ ] Permissions justified for each capability
- [ ] No unnecessary elevated permissions granted
- [ ] Web access restrictions appropriate for agent function
- [ ] File system access scoped to minimum required directories
- [ ] Bash command restrictions documented and appropriate

### Audit and Monitoring

- [ ] Agent actions can be properly logged and audited
- [ ] Error handling and recovery procedures defined
- [ ] Monitoring points for agent performance identified
- [ ] Security incident response procedures considered

## Documentation and Usability

### Agent Documentation

- [ ] Agent prompt file provides clear operational guidance
- [ ] Commands and workflows documented with examples
- [ ] Integration instructions complete and accurate
- [ ] Troubleshooting guidance included where appropriate

### User Experience

- [ ] Agent interaction patterns intuitive and consistent
- [ ] Error messages helpful and actionable
- [ ] Success feedback clear and informative
- [ ] Help and guidance easily accessible

### Example Usage Scenarios

- [ ] Common use cases documented with step-by-step examples
- [ ] Edge cases and limitations clearly stated
- [ ] Integration examples with other agents provided
- [ ] Best practices for agent usage documented

## Integration Testing

### System Compatibility

- [ ] Agent loads successfully in OpenCode environment
- [ ] All declared tools and permissions function correctly
- [ ] Configuration syntax validated (JSON/YAML)
- [ ] No conflicts with existing agent configurations

### Workflow Integration

- [ ] Agent integrates smoothly with intended workflows
- [ ] Handoffs to/from other agents function correctly
- [ ] Artifact generation and consumption works as designed
- [ ] Error handling doesn't break workflow continuity

### Performance Validation

- [ ] Agent response times within acceptable limits
- [ ] Resource usage appropriate for agent complexity
- [ ] No memory leaks or resource accumulation issues
- [ ] Concurrent operation with other agents stable

## Final Validation

### Ecosystem Enhancement

- [ ] Agent demonstrably improves existing workflow efficiency
- [ ] No negative impact on existing agent performance
- [ ] Knowledge artifacts properly integrated into ecosystem
- [ ] Agent fills identified capability gap effectively

### Production Readiness

- [ ] All checklist items completed and validated
- [ ] Integration testing passed without issues
- [ ] Documentation complete and accessible
- [ ] User acceptance criteria met

### Rollback Preparedness

- [ ] Rollback procedure documented and tested
- [ ] Configuration backups verified and accessible
- [ ] Impact assessment for agent removal completed
- [ ] Emergency procedures documented

## Sign-off Requirements

### Technical Validation

- [ ] All technical requirements validated by agent-builder
- [ ] Integration testing completed successfully
- [ ] Security review completed with no blocking issues
- [ ] Performance benchmarks meet requirements

### Process Validation

- [ ] BMad methodology compliance verified
- [ ] SPARC framework integration confirmed
- [ ] Workflow enhancement benefits documented
- [ ] Team coordination procedures validated

### Final Approval

- [ ] Agent ready for production deployment
- [ ] All stakeholders informed of new agent capabilities
- [ ] Documentation updated in all relevant locations
- [ ] Monitoring and maintenance procedures established

---

**Checklist Completion Status:**

- [ ] All items reviewed and completed
- [ ] Agent approved for production use
- [ ] Documentation and artifacts archived
- [ ] Lessons learned documented for future agent creation

**Validator:** ****\*\*\*\*****\_****\*\*\*\***** **Date:** **\*\***\_**\*\***

**Notes and Exceptions:**
_Use this space to document any exceptions, special considerations, or additional notes about the agent validation process._
