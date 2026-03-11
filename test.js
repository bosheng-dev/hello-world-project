// Simple test suite for hello-world-project

const assert = require('assert');
const { execSync } = require('child_process');

// Test 1: Check if the module runs without errors
try {
  const output = execSync('node index.js', { encoding: 'utf8', cwd: __dirname });
  console.log('✓ Module runs successfully');
} catch (e) {
  console.error('✗ Failed to run module:', e.message);
  process.exit(1);
}

// Test 2: Check console output contains greeting
try {
  const output = execSync('node index.js', { encoding: 'utf8', cwd: __dirname });
  assert(output.includes('Hello') || output.includes('World'), 'Output should contain greeting');
  console.log('✓ Output contains expected greeting');
} catch (e) {
  console.error('✗ Output test failed:', e.message);
  process.exit(1);
}

console.log('\n✅ All tests passed!');
