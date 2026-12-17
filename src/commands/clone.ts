import { Command } from 'commander';
import { CliOptions } from '../types/options.js';
import { ManagerLocal } from '@open-audio-stack/core';
import { output, OutputType } from '../utils.js';

export function clone(command: Command, manager: ManagerLocal) {
  command
    .command('clone <slug> <template>')
    .option('-j, --json', 'Output results as json')
    .option('-l, --log', 'Enable logging')
    .description('Create a new package from a GitHub template repository (owner/repo)')
    .action(async (slug: string, template: string, options: CliOptions) => {
      output(OutputType.START, `Clone ${template} to ${slug}`, options, manager);
      try {
        await manager.clone(slug, template);
        const payload = options?.json ? { slug, template, cloned: true } : `Cloned ${template} to ${slug}`;
        output(OutputType.SUCCESS, payload, options, manager);
      } catch (err: any) {
        output(OutputType.ERROR, err, options, manager);
        process.exit(1);
      }
    });
}
