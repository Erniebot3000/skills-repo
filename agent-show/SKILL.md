# Agent Show Skill

## Purpose
Activates all 10 Fleet Board agents and keeps them visible until manually stopped.

## Triggers
- `/agent show` - Activate all agents (they stay active)
- `/agent stop` - Stop all agents (they report and step out)

## Workflow

### Start (`/agent show`):
1. Activate all 10 agents simultaneously
2. Agents light up and stay active
3. Agents send periodic "heartbeat" messages to stay visible
4. Continue until `/agent stop` is received

### Stop (`/agent stop`):
1. Send stop command to all agents
2. Agents report final status
3. All agents step out
4. Demo complete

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

## Usage

**Start the show:**
```
/agent show
```
Agents activate and stay visible indefinitely.

**Stop the show:**
```
/agent stop
```
Agents report status and step out.
