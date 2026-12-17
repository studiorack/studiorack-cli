import { expect, test } from 'vitest';
import { Architecture, getArchitecture } from '@open-audio-stack/core';
import { cli } from '../shared';

test('Config get', async () => {
  expect(await cli('config', 'get', 'appDir')).toMatchSnapshot();
  expect(await cli('config', 'get', 'pluginsDir')).toMatchSnapshot();
  expect(await cli('config', 'get', 'presetsDir')).toMatchSnapshot();
  expect(await cli('config', 'get', 'projectsDir')).toMatchSnapshot();
  expect(await cli('config', 'get', 'registries')).toMatchSnapshot();
  expect(await cli('config', 'get', 'version')).toMatchSnapshot();
});

// In test mode the CLI passes CONFIG_LOCAL_TEST to core, and those values take priority over saved
// ones, so this has to change a key which that config does not set.
test('Config set', async () => {
  const other = getArchitecture() === Architecture.X64 ? Architecture.Arm64 : Architecture.X64;
  await cli('config', 'set', 'architecture', other);
  expect((await cli('config', 'get', 'architecture')).out).toEqual(`Get config architecture\n${other}`);
  await cli('config', 'set', 'architecture', getArchitecture());
  expect((await cli('config', 'get', 'architecture')).out).toEqual(`Get config architecture\n${getArchitecture()}`);
});
