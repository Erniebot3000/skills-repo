#!/usr/bin/env node
/**
 * Agent Demo Skill
 * Demonstrates Fleet Board communication with all 10 sub-agents
 * Usage: /agent demo
 */

const { execSync } = require('child_process');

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

const DEMO_MESSAGE = "Fleet Board demo in progress. Stu is demonstrating the agent system. Please: 1) Light up on the board, 2) Acknowledge you're online, 3) Report your status, 4) Step out so Stu remains lead. Reply with: [Your Name] online and ready.";

async function queryAgent(agent) {
  try {
    const result = execSync(
      `openclaw agent --agent ${agent.id} --message "${DEMO_MESSAGE}" --json`,
      { encoding: 'utf8', timeout: 30000 }
    );
    
    const response = JSON.parse(result);
    
    if (response.status === 'ok' && response.result && response.result.payloads && response.result.payloads.length > 0) {
      const text = response.result.payloads[0].text;
      if (text && text !== 'NO_REPLY') {
        return { success: true, response: text };
      }
    }
    
    return { success: true, response: 'Acknowledged (no text response)' };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function runDemo() {
  console.log('🚀 Starting Fleet Board Agent Demo\n');
  console.log('Querying all 10 agents one at a time...\n');
  
  const results = [];
  
  for (let i = 0; i < AGENTS.length; i++) {
    const agent = AGENTS[i];
    console.log(`${i + 1}. Querying ${agent.name}...`);
    
    const result = await queryAgent(agent);
    results.push({ ...agent, ...result });
    
    if (result.success) {
      console.log(`   ✅ ${agent.name} responded`);
      if (result.response) {
        console.log(`   📡 ${result.response.substring(0, 100)}${result.response.length > 100 ? '...' : ''}`);
      }
    } else {
      console.log(`   ❌ ${agent.name} failed: ${result.error}`);
    }
    
    console.log('');
    
    // Brief pause between agents for visual effect on Fleet Board
    if (i < AGENTS.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  
  // Generate summary report
  console.log('\n' + '='.repeat(50));
  console.log('📊 FLEET BOARD DEMO - STATUS REPORT');
  console.log('='.repeat(50) + '\n');
  
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);
  
  console.log(`✅ Agents Online: ${successful.length}/${AGENTS.length}`);
  console.log(`❌ Agents Failed: ${failed.length}/${AGENTS.length}\n`);
  
  console.log('Individual Status:');
  console.log('-'.repeat(50));
  
  results.forEach((result, index) => {
    const status = result.success ? '✅ ONLINE' : '❌ FAILED';
    console.log(`${index + 1}. ${result.name}: ${status}`);
  });
  
  if (failed.length > 0) {
    console.log('\n⚠️  Failed Agents:');
    failed.forEach(agent => {
      console.log(`   - ${agent.name}: ${agent.error}`);
    });
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('🎉 Fleet Board Demo Complete!');
  console.log('='.repeat(50));
  
  return {
    total: AGENTS.length,
    online: successful.length,
    failed: failed.length,
    agents: results
  };
}

// Run if called directly
if (require.main === module) {
  runDemo().then(report => {
    process.exit(0);
  }).catch(error => {
    console.error('Demo failed:', error);
    process.exit(1);
  });
}

module.exports = { runDemo, AGENTS };
