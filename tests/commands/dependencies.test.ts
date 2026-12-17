import { expect, test } from 'vitest';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs';
import path from 'path';
import { cli } from '../shared';
import { RegistryType } from '@open-audio-stack/core';

const DIR = path.join('test', 'project-deps');
const FILE = path.join(DIR, 'index.json');
const SLUG = 'surge-synthesizer/surge';
// Core validates the whole project file before changing it.
const PROJECT = {
  author: 'Test',
  changes: '- Test',
  date: '2026-01-01T00:00:00.000Z',
  description: 'Project used to test dependencies',
  files: [
    {
      architectures: ['x64'],
      contains: ['als'],
      sha256: '0'.repeat(64),
      size: 1000,
      systems: [{ type: 'mac' }],
      type: 'archive',
      url: 'https://example.com/project.zip',
    },
  ],
  image: 'https://example.com/image.jpg',
  license: 'mit',
  name: 'Test',
  plugins: {},
  tags: ['Test'],
  type: 'song',
  url: 'https://example.com',
};
const plugins = () => JSON.parse(readFileSync(FILE, 'utf8')).plugins;

test('Add, install and remove project dependencies', async () => {
  mkdirSync(DIR, { recursive: true });
  writeFileSync(FILE, JSON.stringify(PROJECT));

  expect((await cli(RegistryType.Projects, 'install', `${SLUG}@1.3.1`, DIR)).code).toEqual(0);
  expect(plugins()).toEqual({ [SLUG]: '1.3.1' });
  expect((await cli(RegistryType.Projects, 'install', 'plugins', FILE)).code).toEqual(0);
  expect((await cli(RegistryType.Projects, 'uninstall', SLUG, DIR)).code).toEqual(0);
  expect(plugins()).toEqual({});

  const missing = await cli(RegistryType.Projects, 'install', 'plugins', path.join(DIR, 'nope.json'));
  expect(missing.code).toEqual(1);
  rmSync(DIR, { recursive: true });
});
