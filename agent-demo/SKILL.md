# Agent Demo Skill

## Purpose
Demonstrates the Fleet Board agent system by querying all 10 sub-agents, having them light up on the board, and reporting their status.

## Trigger
`/agent demo`

## Workflow

When triggered, the skill will:

1. Query each of the 10 Fleet agents one at a time
2. Each agent will:
   - Light up on the Fleet Board
   - Acknowledge the query
   - Report their status
   - Step out
3. Compile a status report for Stu

## The 10 Fleet Agents

1. e-global-control
2. e-letterman
3. e-pagesprout-mintbird-agent
4. e-quizforma
5. e-ai-bot-studio
6. e-coursesprout
7. e-lead-generation
8. e-analytics-reporting
9. e-video-production
10. e-content-creation

## Communication Method

Use: `openclaw agent --agent <agent-id> --message "..."`

## Demo Script

For each agent, send:
"This is your Manager Agent running a Fleet Board demo for Stu. Please: 1) Light up on the board, 2) Acknowledge you're online, 3) Report your status, 4) Step out. Reply with: [Agent Name] online and ready."

## Output Format

Report back to Stu with:
- Overall status (all agents responding or issues)
- Individual agent status
- Any agents that didn't respond
- Demo complete confirmation
