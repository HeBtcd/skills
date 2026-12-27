import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const checkScript = path.resolve('scripts/check.mjs');

function fixture(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'skills-check-test-'));
  for (const [file, text] of Object.entries(files)) {
    const target = path.join(dir, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, text, 'utf8');
  }
  spawnSync('git', ['init', '-q'], { cwd: dir, check: true });
  return dir;
}

function runCheck(dir) {
  return spawnSync(process.execPath, [checkScript], { cwd: dir, encoding: 'utf8' });
}

function validSkill(extra = '') {
  return `---
name: demo
disable-model-invocation: true
description: "Do demo work."
---

# Demo

One step.

1. **[Demo](https://example.com)**: do demo work.
${extra}`;
}

test('passes a minimal valid skill repo', () => {
  const dir = fixture({ 'skills/demo/SKILL.md': validSkill() });
  try {
    const result = runCheck(dir);
    assert.equal(result.status, 0, result.stderr);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects missing or false disable-model-invocation', () => {
  const missing = validSkill().replace('disable-model-invocation: true\n', '');
  const disabledFalse = validSkill().replace('disable-model-invocation: true', 'disable-model-invocation: false');
  const dirMissing = fixture({ 'skills/demo/SKILL.md': missing });
  const dirFalse = fixture({ 'skills/demo/SKILL.md': disabledFalse });
  try {
    assert.notEqual(runCheck(dirMissing).status, 0);
    assert.match(runCheck(dirMissing).stderr, /disable-model-invocation must be true/);
    assert.notEqual(runCheck(dirFalse).status, 0);
    assert.match(runCheck(dirFalse).stderr, /disable-model-invocation must be true/);
  } finally {
    fs.rmSync(dirMissing, { recursive: true, force: true });
    fs.rmSync(dirFalse, { recursive: true, force: true });
  }
});

test('rejects item numbering jumps', () => {
  const jumped = validSkill('\n3. **[Second](https://example.com/2)**: skip number two.\n');
  const dir = fixture({ 'skills/demo/SKILL.md': jumped });
  try {
    const result = runCheck(dir);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /item numbering jumps to 3/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects em dashes in authored prose but not quotations', () => {
  const authored = validSkill().replace('do demo work.', 'do demo work — carefully.');
  const quoted = validSkill().replace('1. **[Demo]', '   > quote — allowed\n1. **[Demo]');
  const badDir = fixture({ 'skills/demo/SKILL.md': authored });
  const goodDir = fixture({ 'skills/demo/SKILL.md': quoted });
  try {
    assert.notEqual(runCheck(badDir).status, 0);
    assert.equal(runCheck(goodDir).status, 0);
  } finally {
    fs.rmSync(badDir, { recursive: true, force: true });
    fs.rmSync(goodDir, { recursive: true, force: true });
  }
});

test('rejects a redundant plugin skills array', () => {
  const dir = fixture({
    'skills/demo/SKILL.md': validSkill(),
    '.claude-plugin/plugin.json': JSON.stringify({ name: 'skills', skills: [] }),
  });
  try {
    const result = runCheck(dir);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /redundant skills array/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects an out-of-sync README skills list', () => {
  const dir = fixture({
    'skills/demo/SKILL.md': validSkill(),
    'README.md': '* [`skills/`](skills/): `demo`, `ghost`\n',
  });
  try {
    const result = runCheck(dir);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /skills\/ list out of sync/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
