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

for (const name of ['fitness-functions', 'is-this-a-thing']) {
  test(`allows automatic discovery for ${name} and catches an accidental opt-out`, () => {
    const file = `skills/${name}/SKILL.md`;
    const manual = validSkill().replace('name: demo', `name: ${name}`);
    const dir = fixture({ [file]: manual.replace('disable-model-invocation: true\n', '') });
    try {
      const result = runCheck(dir);
      assert.equal(result.status, 0, result.stderr);
      fs.writeFileSync(path.join(dir, file), manual);
      const blocked = runCheck(dir);
      assert.notEqual(blocked.status, 0);
      assert.match(blocked.stderr, /automatic discovery/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
}

test('rejects missing or false disable-model-invocation for manual skills', () => {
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

test('allows a short example or a long procedure without a citation quota', () => {
  const header = validSkill().split('One step.')[0];
  const steps = Array.from({ length: 12 }, (_, i) => `${i+1}. Inspect fixture ${i}.`).join('\n');
  for (const body of ['Compare the output with the failing example.', steps]) {
    const dir = fixture({ 'skills/demo/SKILL.md': header + body });
    try {
      assert.equal(runCheck(dir).status, 0);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

test('rejects a skill with only a heading', () => {
  const dir = fixture({ 'skills/demo/SKILL.md': validSkill().split('One step.')[0] });
  try {
    const result = runCheck(dir);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /missing skill body/);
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

test('accepts grouped and repeated README SKILL.md links', () => {
  const dir = fixture({
    'skills/demo/SKILL.md': validSkill(),
    'README.md': '* Group: [`demo`](skills/demo/SKILL.md)\n\nSee [`demo`](skills/demo/SKILL.md).\n',
  });
  try {
    const result = runCheck(dir);
    assert.equal(result.status, 0, result.stderr);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('rejects an out-of-sync README skills list', () => {
  const extraDir = fixture({
    'skills/demo/SKILL.md': validSkill(),
    'README.md': '* Group: [`demo`](skills/demo/SKILL.md), [`ghost`](skills/ghost/SKILL.md)\n',
  });
  const missingDir = fixture({
    'skills/demo/SKILL.md': validSkill(),
    'README.md': '# skills\n\nNo skill links here.\n',
  });
  try {
    const extraResult = runCheck(extraDir);
    assert.notEqual(extraResult.status, 0);
    assert.match(extraResult.stderr, /skills\/ list out of sync/);
    const missingResult = runCheck(missingDir);
    assert.notEqual(missingResult.status, 0);
    assert.match(missingResult.stderr, /skills\/ list out of sync/);
  } finally {
    fs.rmSync(extraDir, { recursive: true, force: true });
    fs.rmSync(missingDir, { recursive: true, force: true });
  }
});
