import { expect, test } from 'vitest';
import { cli, tableRows } from '../shared';
import { License, RegistryType } from '@open-audio-stack/core';

test('Filter packages', async () => {
  // The "Installed" column reflects real on-disk state shared across every test file in this
  // run, and file execution order isn't guaranteed alphabetical, so install what this snapshot
  // expects rather than relying on another file (e.g. install.test.ts) to have run first.
  await cli(RegistryType.Plugins, 'install', 'surge-synthesizer/surge');
  expect(await cli(RegistryType.Plugins, 'filter', 'name', 'Surge XT')).toMatchSnapshot();
  expect(await cli(RegistryType.Plugins, 'filter', 'name', 'Surge XU')).toMatchSnapshot();
  const results = await cli(RegistryType.Plugins, 'filter', 'license', License.CreativeCommonsZerov1Universal);
  expect(results.code).toEqual(0);
  const rows = tableRows(results.out);
  expect(rows.length).toBeGreaterThan(0);
  // The license column is truncated to 10 characters.
  expect(rows.every(row => row[5] === License.CreativeCommonsZerov1Universal)).toBe(true);
});
