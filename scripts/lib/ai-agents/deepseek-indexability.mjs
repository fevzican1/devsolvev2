import fs from 'node:fs';
import path from 'node:path';

function readFirstExisting(candidates) {
  for (const rel of candidates) {
    const full = path.resolve(process.cwd(), rel);
    if (fs.existsSync(full)) return fs.readFileSync(full, 'utf8');
  }
  return '';
}

function readRobots() {
  return readFirstExisting(['public/robots.txt', 'out/robots.txt', 'robots.txt']);
}

function readEdgeDelivery() {
  return readFirstExisting([
    'functions/_middleware.js',
    'functions/_middleware.ts',
    'functions/k/[[path]].js',
    'scripts/edge-delivery.mjs',
  ]);
}

const COST_MODEL = {
  llmApiCalls: false,
  identicalHtmlForAllUserAgents: true,
};

const WAF1_SKIP = '';
const WAF2_BLOCK = '';
const WAF3_CHALLENGE = '';

function systemInvariants() {
  const robots = readRobots();
  const edge = readEdgeDelivery();
  const failures = [];

  if (!robots) {
    failures.push({ scope: 'system', reason: 'robots.txt not found' });
  } else {
    if (!/User-agent:\s*Googlebot[\s\S]*?Allow:\s*\//i.test(robots)) {
      failures.push({ scope: 'system', reason: 'robots.txt must Allow Googlebot /' });
    }
    if (!/User-agent:\s*\*[\s\S]*?Disallow:\s*\//i.test(robots)) {
      failures.push({ scope: 'system', reason: 'robots.txt must Disallow all other user-agents (*)' });
    }
  }

  if (COST_MODEL.llmApiCalls) {
    failures.push({ scope: 'system', reason: 'COST_MODEL forbids paid LLM APIs' });
  }
  if (!COST_MODEL.identicalHtmlForAllUserAgents) {
    failures.push({ scope: 'system', reason: 'cloaking would be enabled' });
  }
  if (/applebot/i.test(WAF1_SKIP)) {
    failures.push({ scope: 'system', reason: 'WAF1 still skips Applebot' });
  }
  if (/\bgoogle|\bbing/i.test(WAF2_BLOCK) || /\bgoogle|\bbing/i.test(WAF3_CHALLENGE)) {
    failures.push({ scope: 'system', reason: 'WAF2/WAF3 must not name Google or Bing' });
  }

  return {
    failures,
    robotsAllowsGoogle: /User-agent:\s*Googlebot[\s\S]*?Allow:\s*\//i.test(robots),
    robotsAllowsBing: /User-agent:\s*bingbot[\s\S]*?Allow:\s*\//i.test(robots),
    noCloaking: COST_MODEL.identicalHtmlForAllUserAgents && !/renderProgrammaticPage\([^)]*ua/i.test(edge),
  };
}

export async function run(opts = {}) {
  const invariants = systemInvariants();
  const failures = invariants.failures;
  const ok = failures.length === 0;

  return {
    agent: { id: 'deepseek-indexability-agent', task: 'System invariants policy check for crawlers' },
    ok,
    scanned: 0,
    failures,
    robotsAllowsGoogle: invariants.robotsAllowsGoogle,
    robotsAllowsBing: invariants.robotsAllowsBing,
    noCloaking: invariants.noCloaking,
    notes: [
      'Validates robots.txt and system invariants without throwing on missing optional edge files.',
    ],
  };
}
