# Agent Demo Skill

## Overview

A demonstration skill that showcases the Fleet Board agent system by communicating with all 10 sub-agents in sequence.

## Installation

1. Copy this skill directory to `~/.openclaw/skills/agent-demo/`
2. Make the script executable: `chmod +x agent-demo.js`
3. The skill will be automatically loaded by OpenClaw

## Usage

Trigger the demo with:
```
/agent demo
```

## What It Does

1. **Queries each agent one at a time** - Shows sequential communication
2. **Agents light up on Fleet Board** - Visual demonstration of activity
3. **Agents acknowledge and step out** - Maintains Stu's lead position
4. **Generates status report** - Shows all agents responding

## The 10 Fleet Agents

1. E-Global Control
2. E-Letterman
3. E-PageSprout + MintBird
4. E-QuizForma
5. E-AI Bot Studio
6. E-CourseSprout
7. E-Lead Generation
8. E-Analytics & Reporting
9. E-Video Production
10. E-Content Creation

## Demo Flow

```
🚀 Starting Fleet Board Agent Demo

1. Querying E-Global Control...
   ✅ E-Global Control responded
   📡 E-Global Control online and ready

2. Querying E-Letterman...
   ✅ E-Letterman responded
   📡 E-Letterman online and ready

... (continues for all 10 agents)

📊 FLEET BOARD DEMO - STATUS REPORT

✅ Agents Online: 10/10
❌ Agents Failed: 0/10

Individual Status:
--------------------------------------------------
1. E-Global Control: ✅ ONLINE
2. E-Letterman: ✅ ONLINE
...
10. E-Content Creation: ✅ ONLINE

🎉 Fleet Board Demo Complete!
```

## Purpose

- **Demonstration**: Show others how the Fleet Board works
- **Testing**: Verify all agents are communicating
- **Validation**: Confirm the CEO→Manager→Worker architecture

## Created

May 23, 2026
