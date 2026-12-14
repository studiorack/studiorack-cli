import { expect, test } from 'vitest';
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
  await cli('config', 'set', 'appsDir', 'test2');
  expect(await cli('config', 'get', 'appsDir')).toMatchSnapshot();
  await cli('config', 'set', 'appsDir', 'test/installed/apps');
  expect(await cli('config', 'get', 'appsDir')).toMatchSnapshot();
});
