import { websiteEslint } from './qoq.website.js';
export default {
  stats: true,
  format: {
    sources: ['.'],
  },
  knip: {
    workspaces: {
      '.': {
        entry: ['./src/index.{js,ts}', './src/cli.{js,ts}'],
        project: './src/**/*.{js,ts}',
      },
      // Knip's Docusaurus plugin rewrites the Theme's scoped name to a package that does not exist
      website: { ignoreDependencies: ['@internal/docusaurus-theme-docusaurus-theme'] },
    },
    ignore: [
      '**/rolldown.config.js',
      '**/vitest.config.js',
      'oxfmt.config.ts',
      'oxlint.config.ts',
      'qoq.config.js',
      'qoq.website.js',
    ],
    ignoreDependencies: [
      // build specific
      'rolldown',
      'dotenv',
      // package specific
      '@textlint/*',
      'textlint*',
      '@commitlint/cli',
    ],
  },
  lint: {
    engine: 'oxlint',
    configs: [
      {
        template: 'qoq-oxlint-js',
        files: ['src/**/*.ts', 'website/src/**/*.{ts,tsx}', 'website/docusaurus.config.ts'],
      },
      {
        template: 'qoq-oxlint-ts',
        files: ['src/**/*.ts', 'website/src/**/*.{ts,tsx}', 'website/docusaurus.config.ts'],
      },
      ...websiteEslint,
    ],
  },
  justifyDisable: {
    severity: 'error',
  },
};
