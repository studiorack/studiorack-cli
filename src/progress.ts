import { InstallProgress, isTests, ManagerLocal } from '@open-audio-stack/core';
import { CliOptions } from './types/options.js';
import { output, OutputType } from './utils.js';

const STAGES = { download: 'Downloading', verify: 'Verifying', install: 'Installing' };

export function progressText({ slug, version, stage, received, total }: InstallProgress): string {
  const text = `${STAGES[stage]} ${slug}@${version}`;
  if (stage !== 'download' || !received || !total) return text;
  const megabytes = (bytes: number) => (bytes / 1024 / 1024).toFixed(1);
  const percent = Math.min(100, Math.floor((received / total) * 100));
  return `${text} ${percent}% (${megabytes(received)} of ${megabytes(total)} MB)`;
}

// Relabels the spinner as an install proceeds. There is no spinner for --json or tests, which
// would print every update as a new line.
export function installProgress(options: CliOptions, manager: ManagerLocal) {
  if ((options && options.json) || isTests()) return undefined;
  return (progress: InstallProgress) => output(OutputType.START, progressText(progress), options, manager);
}
