#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function fail(file, line, message) {
  errors.push({ file, line, message });
}

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' })
  .split(/\r?\n/)
  .filter(Boolean)
  .map((file) => file.replace(/\\/g, '/'))
  .filter(exists);

const markdownFiles = files.filter((file) => file.endsWith('.md'));
const skillFiles = files.filter((file) => /^skills\/[^/]+\/SKILL\.md$/.test(file));
const skillNames = skillFiles.map((file) => file.split('/')[1]).sort();

function frontmatter(text, file) {
  const lines = text.split(/\r?\n/);
  if (lines[0] !== '---') {
    fail(file, 1, 'missing opening frontmatter delimiter');
    return { data: {}, bodyStart: 0, lines };
  }
  const end = lines.indexOf('---', 1);
  if (end === -1) {
    fail(file, 1, 'missing closing frontmatter delimiter');
    return { data: {}, bodyStart: 0, lines };
  }
  const data = {};
  for (let i = 1; i < end; i += 1) {
    const match = lines[i].match(/^([A-Za-z0-9-]+):\s*(.*)$/);
    if (match) data[match[1]] = match[2];
  }
  return { data, bodyStart: end + 1, lines };
}

function unquote(value) {
  return value?.match(/^"(.*)"$/)?.[1] ?? value ?? '';
}

for (const file of markdownFiles) {
  const lines = read(file).split(/\r?\n/);
  lines.forEach((line, index) => {
    const authored = !line.trimStart().startsWith('>');
    if (authored && line.includes('—')) {
      fail(file, index + 1, 'em dash in authored prose');
    }
  });

  const text = lines.join('\n');
  for (const match of text.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) {
    const target = match[1].replace(/^<|>$/g, '').split('#')[0];
    if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target)) continue;
    const localPath = path.posix.normalize(path.posix.join(path.posix.dirname(file), decodeURIComponent(target)));
    if (!exists(localPath)) {
      fail(file, 1, `broken local markdown link: ${target}`);
    }
  }
}

for (const file of skillFiles) {
  const text = read(file);
  const dirName = file.split('/')[1];
  const { data, bodyStart, lines } = frontmatter(text, file);
  const name = unquote(data.name);
  const description = unquote(data.description);

  if (!name) fail(file, 1, 'missing frontmatter name');
  if (name !== dirName) fail(file, 1, `frontmatter name '${name}' does not match directory '${dirName}'`);
  if (!description) fail(file, 1, 'missing frontmatter description');
  if (data['disable-model-invocation'] !== 'true') {
    fail(file, 1, 'disable-model-invocation must be true');
  }

  const h1s = lines.slice(bodyStart).filter((line) => line.startsWith('# '));
  if (h1s.length !== 1) fail(file, 1, `expected exactly one H1, found ${h1s.length}`);

  const numbered = [];
  lines.slice(bodyStart).forEach((line, offset) => {
    const match = line.match(/^(\d+)\.\s+/);
    if (match) numbered.push({ n: Number(match[1]), line: bodyStart + offset + 1 });
  });
  if (numbered.length === 0) fail(file, 1, 'no numbered items found');
  if (numbered.length > 9) fail(file, numbered[9].line, `too many items: ${numbered.length}`);
  numbered.forEach((item, index) => {
    if (item.n !== index + 1) fail(file, item.line, `item numbering jumps to ${item.n}`);
    const firstLine = lines[item.line - 1];
    if (!/\[[^\]]+\]\([^)]+\)/.test(firstLine)) {
      fail(file, item.line, `item ${item.n} lacks a linked source`);
    }
  });
}

if (exists('.claude-plugin/plugin.json')) {
  const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
  if (Object.hasOwn(plugin, 'skills')) {
    fail('.claude-plugin/plugin.json', 1, 'redundant skills array: standard skills/ layout is auto-discovered');
  }
}

if (exists('.claude-plugin/plugin.json') && exists('.claude-plugin/marketplace.json')) {
  const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
  const marketplace = JSON.parse(read('.claude-plugin/marketplace.json'));
  const entry = marketplace.plugins?.find((item) => item.name === plugin.name);
  if (!entry) {
    fail('.claude-plugin/marketplace.json', 1, `missing marketplace entry for plugin '${plugin.name}'`);
  } else if (entry.description !== plugin.description) {
    fail('.claude-plugin/marketplace.json', 1, 'marketplace description differs from plugin description');
  }
}

for (const readme of ['README.md', 'README.zh-CN.md']) {
  if (!exists(readme)) continue;
  const line = read(readme)
    .split(/\r?\n/)
    .find((item) => item.startsWith('* [`skills/`](skills/)'));
  if (!line) {
    fail(readme, 1, 'missing skills/ list line');
    continue;
  }
  const listed = [...line.matchAll(/`([^`]+)`/g)]
    .map((match) => match[1])
    .filter((item) => item !== 'skills/')
    .sort();
  if (JSON.stringify(listed) !== JSON.stringify(skillNames)) {
    fail(readme, 1, `skills/ list out of sync: expected ${skillNames.join(', ')}, got ${listed.join(', ')}`);
  }
}

for (const file of files.filter((item) => /^skills\/[^/]+\/references\/[^/]+\.md$/.test(item))) {
  const owner = `skills/${file.split('/')[1]}/SKILL.md`;
  const reference = `references/${path.posix.basename(file)}`;
  if (!read(owner).includes(reference)) {
    fail(file, 1, `reference file is not linked from ${owner}`);
  }
}

if (errors.length) {
  for (const error of errors) {
    console.error(`${error.file}:${error.line}: ${error.message}`);
  }
  process.exit(1);
}

console.log(`check passed: ${skillFiles.length} skills, ${markdownFiles.length} markdown files`);
