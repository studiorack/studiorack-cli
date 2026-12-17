import { Command } from 'commander';
import { CliOptions } from '../types/options.js';
import { inputGetParts, ManagerLocal, RegistryType } from '@open-audio-stack/core';
import { DEPENDENCY_TYPES, projectFile } from '../dependencies.js';
import { installProgress } from '../progress.js';
import { output, OutputType } from '../utils.js';

export function install(command: Command, manager: ManagerLocal) {
  const isProjects = manager.type === RegistryType.Projects;
  command
    .command(isProjects ? 'install <input> [path]' : 'install <input>')
    .option('-j, --json', 'Output results as json')
    .option('-l, --log', 'Enable logging')
    .description(
      isProjects
        ? 'Install a package locally by slug/version. With [path]: install a plugin dependency of that project file. Use "plugins" or "presets" as <input> for all of its dependencies'
        : 'Install a package locally by slug/version',
    )
    .action(async (input: string, ...args: unknown[]) => {
      const projectPath = isProjects ? (args[0] as string | undefined) : undefined;
      const options = args[isProjects ? 1 : 0] as CliOptions;
      const isAll = isProjects && DEPENDENCY_TYPES.includes(input);
      const [slug, version] = inputGetParts(input);
      const name = isAll ? `project ${input}` : `${slug}${version ? `@${version}` : ''}`;
      output(OutputType.START, `Install ${name}`, options, manager);
      const onProgress = installProgress(options, manager);
      try {
        if (isAll) {
          await manager.installDependencies(projectFile(projectPath), input as RegistryType, onProgress);
        } else if (projectPath) {
          await manager.installDependency(slug, version, projectFile(projectPath), undefined, onProgress);
        } else {
          await manager.install(slug, version, onProgress);
        }
        const payload =
          options && options.json
            ? { slug: isAll ? input : slug, version: version || null, installed: true }
            : `Installed ${name}`;
        output(OutputType.SUCCESS, payload, options, manager);
      } catch (err: any) {
        output(OutputType.ERROR, err, options, manager);
        process.exit(1);
      }
    });
}
