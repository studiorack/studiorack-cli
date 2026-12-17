import { existsSync, statSync } from 'fs';
import path from 'path';
import { RegistryType } from '@open-audio-stack/core';

// Types which a project can depend on.
export const DEPENDENCY_TYPES: string[] = [RegistryType.Plugins, RegistryType.Presets];

// A project file, given either directly or as the directory holding its index.json.
export function projectFile(input = '.'): string {
  const filePath = existsSync(input) && statSync(input).isDirectory() ? path.join(input, 'index.json') : input;
  if (!existsSync(filePath)) throw new Error(`Project file not found: ${filePath}`);
  return filePath;
}
