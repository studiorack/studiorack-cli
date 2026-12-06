import { Command } from 'commander';
import { CliOptions } from '../types/options.js';
import { ConfigInterface, ConfigLocal, isTests } from '@open-audio-stack/core';
import { CONFIG_LOCAL_TEST } from '../data/Config.js';
import { output, OutputType } from '../utils.js';

// Keys the CLI may change, and how each value is parsed. `registries` is structured, so it must
// be parsed from JSON and validated rather than stored as a string (which sync() would then
// iterate character by character).
const STRING_KEYS = new Set<string>([
  'appDir',
  'appsDir',
  'pluginsDir',
  'presetsDir',
  'projectsDir',
  'architecture',
  'system',
]);

function parseConfigValue(key: string, val: string): unknown {
  if (key === 'registries') {
    let parsed: unknown;
    try {
      parsed = JSON.parse(val);
    } catch {
      throw new Error('registries must be valid JSON, e.g. \'[{"name":"My registry","url":"https://example.com"}]\'');
    }
    if (
      !Array.isArray(parsed) ||
      !parsed.every(r => r && typeof r.name === 'string' && typeof r.url === 'string' && /^https?:\/\//.test(r.url))
    ) {
      throw new Error('registries must be an array of { name: string, url: http(s) url }');
    }
    return parsed;
  }
  if (STRING_KEYS.has(key)) return val;
  throw new Error(`Config key "${key}" cannot be set from the CLI`);
}

const config: ConfigLocal = new ConfigLocal(isTests() ? CONFIG_LOCAL_TEST : undefined);
const program = new Command();
export const configCmd = program.command('config').description('View/update configuration');

configCmd
  .command('get <key>')
  .option('-j, --json', 'Output results as json')
  .option('-l, --log', 'Enable logging')
  .description('Get a config setting by key')
  .action((key: keyof ConfigInterface, options: CliOptions) => {
    {
      const message = `Get config ${String(key)}`;
      output(OutputType.START, message, options, config);
      try {
        const payload = options && options.json ? { key, value: config.get(key) } : String(config.get(key));
        output(OutputType.SUCCESS, payload, options, config);
      } catch (err: any) {
        output(OutputType.ERROR, err, options, config);
        process.exit(1);
      }
    }
  });

configCmd
  .command('set <key> <val>')
  .option('-j, --json', 'Output results as json')
  .option('-l, --log', 'Enable logging')
  .description('Set a config setting by key and value')
  .action((key: keyof ConfigInterface, val: any, options: CliOptions) => {
    {
      const message = `Set config ${String(key)}`;
      output(OutputType.START, message, options, config);
      try {
        const res = config.set(key, parseConfigValue(String(key), String(val)) as any);
        const payload = options && options.json ? { key, value: res } : String(res);
        output(OutputType.SUCCESS, payload, options, config);
      } catch (err: any) {
        output(OutputType.ERROR, err, options, config);
        process.exit(1);
      }
    }
  });
