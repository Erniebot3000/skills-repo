# Agent Fast Skill

## Purpose
High-impact Fleet Board demonstration where all 10 agents activate simultaneously for live video demos.

## Trigger
`/agent fast`

## Workflow

When triggered, the skill will:

1. **Send activation commands to ALL 10 agents simultaneously** (not sequential)
2. All agents light up on the Fleet Board at once
3. **Agents "move around the board" for 60 seconds** (stay active/visible)
4. After 60 seconds, each agent reports back and steps out
5. Compile a fast status report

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

Use: `openclaw agent --agent <id> --message "..." &` (background execution for parallel activation)

Then wait for all responses and compile report.

## Demo Script

Send to all agents simultaneously:
"Fleet Board FAST demo - Stu is showing the power of the system. Light up NOW and stay active for 60 seconds (move around the board), then report back and step out. Reply: [Agent Name] ACTIVE."

## Output Format

Quick report back to Stu showing all 10 agents activated simultaneously.
