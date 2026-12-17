import { expect, test } from 'vitest';
import { progressText } from '../src/progress';

const PACKAGE = { slug: 'org/name', version: '1.0.0' };

test('Progress text includes the amount downloaded', () => {
  expect(progressText({ ...PACKAGE, stage: 'download', received: 1572864, total: 3145728 })).toEqual(
    'Downloading org/name@1.0.0 50% (1.5 of 3.0 MB)',
  );
});

test('Progress text for stages without an amount', () => {
  expect(progressText({ ...PACKAGE, stage: 'download' })).toEqual('Downloading org/name@1.0.0');
  expect(progressText({ ...PACKAGE, stage: 'verify' })).toEqual('Verifying org/name@1.0.0');
  expect(progressText({ ...PACKAGE, stage: 'install' })).toEqual('Installing org/name@1.0.0');
});
