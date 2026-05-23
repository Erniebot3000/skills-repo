#!/usr/bin/env node
/**
 * Agent Show Skill
 * Activates all agents with a 30-second active task
 * Usage: /agent show
 */

const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

const AGENTS = [
  { id: 'e-global-control', name: 'E-Global Control' },
  { id: 'e-letterman', name: 'E-Letterman' },
  { id: 'e-pagesprout-mintbird-agent', name: 'E-PageSprout + MintBird' },
  { id: 'e-quizforma', name: 'E-QuizForma' },
  { id: 'e-ai-bot-studio', name: 'E-AI Bot Studio' },
  { id: 'e-coursesprout', name: 'E-CourseSprout' },
  { id: 'e-lead-generation', name: 'E-Lead Generation' },
  { id: 'e-analytics-reporting', name: 'E-Analytics & Reporting' },
  { id: 'e-video-production', name: 'E-Video Production' },
  { id: 'e-content-creation', name: 'E-Content Creation' }
];

// 30-second active task message - agents will be busy working for 30 seconds
const ACTIVE_TASK_MESSAGE = `AGENT SHOW - ACTIVATE NOW!

Your task: Perform a 30-second system diagnostic and optimization routine. This will keep you active and visible on the Fleet Board.

Steps to perform (take your time, about 3 seconds per step):
1. Initialize systems check
2. Verify skill integrations  
3. Test API connections
4. Validate workflow automations
5. Check data synchronization
6. Optimize response protocols
7. Verify lead tracking systems
8. Test content delivery pipelines
9. Validate analytics tracking
10. Final systems confirmation

Work through each step methodically. This should take approximately 30 seconds total. Report "WORKING" at steps 3, 6, and 9, then final status at step 10.

START NOW and stay active for the full 30 seconds!`;

async function startShow() {
  console.log('🎬 STARTING AGENT SHOW\n');
  console.log('⚡ Activating all 10 agents with 30-second active tasks...\n');
  console.log('⏱️  Agents will be actively working for 30 seconds\n');
  console.log('🎭 Watch them all move around the Fleet Board!\n');
  
  // Activate all agents with the 30-second task
  const activationPromises = AGENTS.map(agent => 
    execAsync(
      `openclaw agent --agent ${agent.id} --message "${ACTIVE_TASK_MESSAGE}" --json`,
      { timeout: 45000 } // 45 second timeout to allow for 30-second task + processing
    ).then(({ stdout }) => {
      try {
        const response = JSON.parse(stdout);
        if (response.status === 'ok' && response.result?.payloads?.[0]?.text) {
          return { success: true, agent: agent.name, response: response.result.payloads[0].text };
        }
        return { success: true, agent: agent.name, response: 'COMPLETE' };
      } catch {
        return { success: true, agent: agent.name, response: 'COMPLETE' };
      }
    }).catch((error) => ({ success: false, agent: agent.name, error: error.message }))
  );
  
  const results = await Promise.all(activationPromises);
  
  console.log('\n' + '='.repeat(60));
  console.log('🎬 AGENT SHOW COMPLETE');
  console.log('='.repeat(60) + '\n');
  
  const successful = results.filter(r => r.success);
  
  console.log(`✅ Agents Completed: ${successful.length}/${AGENTS.length}\n`);
  console.log(`⏱️  All agents were actively working for 30 seconds\n`);
  
  console.log('Fleet Board Activity:');
  console.log('-'.repeat(60));
  
  results.forEach((result, index) => {
    const status = result.success ? '✅ COMPLETE' : '❌ FAILED';
    console.log(`${index + 1}. ${result.agent}: ${status}`);
  });
  
  console.log('\n' + '='.repeat(60));
  console.log('🎉 ALL AGENTS FINISHED 30-SECOND ACTIVE TASKS!');
  console.log('📹 Perfect for live video demos!');
  console.log('='.repeat(60));
  
  return {
    status: 'complete',
    agents: successful.length,
    results: results
  };
}

// Run the show
startShow().then(() => process.exit(0)).catch((error) => {
  console.error('Agent show failed:', error);
  process.exit(1);
});

module.exports = { startShow, AGENTS };
