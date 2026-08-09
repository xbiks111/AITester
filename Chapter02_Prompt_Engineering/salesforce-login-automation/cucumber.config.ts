import type { IConfiguration } from '@cucumber/cucumber/lib/configuration/types';
import * as dotenv from 'dotenv';

dotenv.config();

const config: Partial<IConfiguration> = {
  paths: ['features/**/*.feature'],
  require: [
    'step-definitions/**/*.ts',
    'support/**/*.ts'
  ],
  requireModule: ['ts-node/register'],
  format: [
    'progress-bar',
    'html:reports/cucumber-report.html',
    'json:reports/cucumber-report.json',
    'json:reports/cucumber-results.json',
    'rerun:reports/rerun.txt'
  ],
  formatOptions: {
    snippetInterface: 'async-await'
  },
  publishQuiet: true,
  dryRun: false,
  tags: process.env.TAGS || undefined,
  retry: process.env.CI ? 1 : 0,
  parallel: 0,
  strict: false
};

export default config;
