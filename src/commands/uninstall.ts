import { Command } from 'commander';
import { CliOptions } from '../types/options.js';
import { inputGetParts, ManagerLocal, RegistryType } from '@open-audio-stack/core';
import { DEPENDENCY_TYPES, projectFile } from '../dependencies.js';
import { output, OutputType } from '../utils.js';

export function uninstall(command: Command, manager: ManagerLocal) {
  const isProjects = manager.type === RegistryType.Projects;
  command
    .command(isProjects ? 'uninstall <input> [path]' : 'uninstall <input>')
    .option('-j, --json', 'Output results as json')
    .option('-l, --log', 'Enable logging')
    .description(
      isProjects
        ? 'Uninstall a package locally by slug/version. With [path]: uninstall a plugin dependency of that project file. Use "plugins" or "presets" as <input> for all of its dependencies'
        : 'Uninstall a package locally by slug/version',
    )
    .action(async (input: string, ...args: unknown[]) => {
      const projectPath = isProjects ? (args[0] as string | undefined) : undefined;
      const options = args[isProjects ? 1 : 0] as CliOptions;
      const isAll = isProjects && DEPENDENCY_TYPES.includes(input);
      const [slug, version] = inputGetParts(input);
      const name = isAll ? `project ${input}` : `${slug}${version ? `@${version}` : ''}`;
      output(OutputType.START, `Uninstall ${name}`, options, manager);
      try {
        if (isAll) {
          await manager.uninstallDependencies(projectFile(projectPath), input as RegistryType);
        } else if (projectPath) {
          await manager.uninstallDependency(slug, version, projectFile(projectPath));
        } else {
          await manager.uninstall(slug, version);
        }
        const payload =
          options && options.json
            ? { slug: isAll ? input : slug, version: version || null, installed: false }
            : `Uninstalled ${name}`;
        output(OutputType.SUCCESS, payload, options, manager);
      } catch (err: any) {
        output(OutputType.ERROR, err, options, manager);
        process.exit(1);
      }
    });
}
