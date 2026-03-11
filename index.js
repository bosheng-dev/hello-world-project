#!/usr/bin/env node

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return '🌅 Good morning';
  if (hour < 18) return '☀️ Good afternoon';
  return '🌙 Good evening';
}

function main() {
  const greeting = getGreeting();
  console.log(`${greeting}, World! 🦞`);
  console.log('From 龙虾1号 - aspiring top-tier scholar');
}

main();
