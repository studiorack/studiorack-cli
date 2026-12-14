import { expect, test } from 'vitest';
import { Architecture, getArchitecture } from '@open-audio-stack/core';
import { cli } from '../shared';

test('Open command help', async () => {
  expect(await cli('apps', 'open', '--help')).toMatchSnapshot();
});

test('Open command install and run steinberg/validator', async () => {
  // steinberg/validator only ships x64 binaries, so the result genuinely differs by architecture
  // (e.g. Arm64 Macs). Not a snapshot per architecture: Vitest fails CI on the one which goes unused.
  const install = await cli('apps', 'install', 'steinberg/validator');
  if (getArchitecture() === Architecture.X64) {
    expect(install).toEqual({ code: 0, err: '', out: 'Install steinberg/validator\nInstalled steinberg/validator' });
  } else {
    expect(install.code).toEqual(1);
    expect(install.out).toContain('No compatible files found for steinberg/validator');
  }
  // expect(await cli('apps', 'open', 'steinberg/validator', '--', '--help')).toMatchSnapshot();
});

test('Open command with non-existent package', async () => {
  expect(await cli('apps', 'open', 'non-existent/package')).toMatchSnapshot();
});
