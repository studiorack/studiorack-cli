import { ConfigInterface, dirApp, dirPlugins, dirPresets, dirProjects } from '@open-audio-stack/core';
import path from 'path';

export const CONFIG: ConfigInterface = {
  registries: [
    {
      name: 'Open Audio Registry',
      url: 'https://open-audio-stack.github.io/open-audio-stack-registry',
    },
  ],
  version: '1.0.0',
};

export const CONFIG_LOCAL: ConfigInterface = {
  ...CONFIG,
  appDir: dirApp(),
  pluginsDir: dirPlugins(),
  presetsDir: dirPresets(),
  projectsDir: dirProjects(),
};

export const CONFIG_LOCAL_TEST: ConfigInterface = {
  ...CONFIG,
  appDir: 'test',
  // Every folder must be set here: an unset one falls back to the real one on this machine, and
  // scanning all of /Applications takes long enough on a CI runner to time out tests.
  appsDir: path.join('test', 'installed', 'apps'),
  pluginsDir: path.join('test', 'installed', 'plugins'),
  presetsDir: path.join('test', 'installed', 'presets'),
  projectsDir: path.join('test', 'installed', 'projects'),
  templatesDir: path.join('test', 'installed', 'templates'),
};
