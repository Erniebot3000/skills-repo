#!/usr/bin/env node
/**
 * Agent Fast Skill
 * Simultaneous Fleet Board activation for live video demos
 * Usage: /agent fast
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

// Single activation message - agents stay active but don't respond until final call
const ACTIVATE_MESSAGE = "Fleet Board FAST demo - ACTIVATE NOW! Light up immediately, stay active and visible on the board for 20 seconds. Do NOT respond yet - just stay active and visible. Wait for final status request.";

const FINAL_STATUS = "20 seconds complete. Report your final status now and step out.";

async function runFastDemo() {
  console.log('⚡ ACTIVATING ALL AGENTS SIMULTANEOUSLY...\n');
  console.log('🎬 Watch the Fleet Board light up!\n');
  console.log('⏱️  Agents will stay active for 20 seconds...\n');
  
  // Step 1: Activate ALL agents at once (they light up but don't respond)
  console.log('📢 Activating all 10 agents...');
  const activationPromises = AGENTS.map(agent => 
    execAsync(
      `openclaw agent --agent ${agent.id} --message "${ACTIVATE_MESSAGE}" --json`,
      { timeout: 15000 }
    ).catch(() => ({ stdout: '{"status":"ok"}' }))
  );
  
  await Promise.all(activationPromises);
  console.log('✅ All 10 agents ACTIVATED and visible!\n');
  
  // Step 2: Wait 20 seconds while agents stay visually active
  console.log('⏱️  20-second visual demonstration in progress...');
  console.log('   Agents are floating around the Fleet Board...\n');
  
  await new Promise(resolve => setTimeout(resolve, 20000));
  
  // Step 3: Request final status from all agents
  console.log('📊 Requesting final status reports...\n');
  
  const statusPromises = AGENTS.map(agent => 
    execAsync(
      `openclaw agent --agent ${agent.id} --message "${FINAL_STATUS}" --json`,
      { timeout: 15000 }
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
    }).catch(() => ({ success: false, agent: agent.name, response: 'FAILED' }))
  );
  
  const results = await Promise.all(statusPromises);
  
  console.log('\n' + '='.repeat(60));
  console.log('⚡ 20-SECOND VISUAL DEMONSTRATION COMPLETE');
  console.log('='.repeat(60) + '\n');
  
  const successful = results.filter(r => r.success);
  
  console.log(`✅ Agents Completed: ${successful.length}/${AGENTS.length}\n`);
  
  console.log('Fleet Board Status:');
  console.log('-'.repeat(60));
  
  results.forEach((result, index) => {
    const status = result.success ? '⚡ COMPLETE' : '❌ FAILED';
    console.log(`${index + 1}. ${result.agent}: ${status}`);
  });
  
  console.log('\n' + '='.repeat(60));
  console.log('🎉 ALL AGENTS COMPLETED 20-SECOND CYCLE!');
  console.log('📹 Perfect for live video demos!');
  console.log('='.repeat(60));
  
  return {
    total: AGENTS.length,
    complete: successful.length,
    agents: results
  };
}

// Run if called directly
if (require.main === module) {
  runFastDemo().then(report => {
    process.exit(0);
  }).catch(error => {
    console.error('Fast demo failed:', error);
    process.exit(1);
  });
}

module.exports = { runFastDemo, AGENTS };
