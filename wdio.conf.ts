import path from 'node:path';

import {
  allureResultsDirectory,
  generateAllureReport,
  resetAllureReport,
} from './config/allure-report.js';
import { environment } from './config/environment.js';
import { captureFailureArtifacts } from './tests/support/failure-artifacts.js';
import { prepareApplication } from './tests/support/prepare-application.js';

const { hostname, path: serverPath, port, protocol } = environment.appiumServer;

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./tests/specs/**/*.spec.ts'],
  maxInstances: 1,
  protocol,
  hostname,
  port,
  path: serverPath,
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': environment.deviceName,
      'appium:udid': environment.deviceUdid,
      'appium:app': environment.appPath,
      'appium:appPackage': environment.appPackage,
      'appium:appActivity': environment.appActivity,
      'appium:appWaitActivity': environment.appActivity,
      'appium:autoGrantPermissions': true,
      'appium:disableWindowAnimation': true,
      'appium:forceAppLaunch': true,
      'appium:noReset': false,
      'appium:newCommandTimeout': environment.newCommandTimeoutSeconds,
    },
  ],
  logLevel: 'warn',
  outputDir: path.resolve('reports', 'wdio'),
  bail: 0,
  waitforTimeout: environment.elementTimeoutMs,
  connectionRetryTimeout: 120_000,
  connectionRetryCount: 1,
  services: [
    [
      'appium',
      {
        logPath: path.resolve('reports', 'appium'),
        args: {
          address: hostname,
          port,
          basePath: serverPath,
          logTimestamp: true,
        },
      },
    ],
  ],
  framework: 'mocha',
  reporters: [
    'spec',
    [
      'junit',
      {
        outputDir: path.resolve('reports', 'junit'),
        outputFileFormat: ({ cid }) => `mobile-tests-${cid}.xml`,
      },
    ],
    [
      'allure',
      {
        outputDir: allureResultsDirectory,
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
        reportedEnvironmentVars: {
          platform: 'Android',
          device: environment.deviceName,
          node: process.version,
        },
      },
    ],
  ],
  mochaOpts: {
    ui: 'bdd',
    timeout: 60_000,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 1 : 0,
  },
  onPrepare: resetAllureReport,
  beforeTest: prepareApplication,
  afterTest: async (test, _context, { passed, retries }) => {
    if (!passed) {
      await captureFailureArtifacts(test.title);
    }

    if (passed && retries.attempts > 0 && process.env.CI) {
      console.warn(
        `::warning title=Flaky mobile test detected::${test.title} passed only after retry.`,
      );
    }
  },
  onComplete: generateAllureReport,
};
