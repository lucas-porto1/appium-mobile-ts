import { existsSync } from 'node:fs';
import path from 'node:path';

import dotenv from 'dotenv';

dotenv.config({ quiet: true });

function environmentVariable(name: string, fallback: string) {
  return process.env[name]?.trim() || fallback;
}

function positiveNumber(name: string, fallback: number) {
  const value = Number(process.env[name] ?? fallback);

  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${name} must be a positive number.`);
  }

  return value;
}

function appiumServer() {
  const url = new URL(environmentVariable('APPIUM_SERVER_URL', 'http://127.0.0.1:4723'));

  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('APPIUM_SERVER_URL must use http or https.');
  }

  return {
    protocol: url.protocol.slice(0, -1) as 'http' | 'https',
    hostname: url.hostname,
    port: Number(url.port || (url.protocol === 'https:' ? 443 : 80)),
    path: url.pathname || '/',
  };
}

function applicationPath() {
  const appPath = path.resolve(environmentVariable('APP_PATH', 'apps/ApiDemos-debug.apk'));

  if (!existsSync(appPath)) {
    throw new Error(`Application not found at ${appPath}. Run \`npm run setup:app\` first.`);
  }

  return appPath;
}

export const environment = Object.freeze({
  appiumServer: appiumServer(),
  deviceName: environmentVariable('ANDROID_DEVICE_NAME', 'Android Emulator'),
  deviceUdid: environmentVariable('ANDROID_UDID', 'emulator-5554'),
  appPath: applicationPath(),
  appPackage: environmentVariable('ANDROID_APP_PACKAGE', 'io.appium.android.apis'),
  appActivity: environmentVariable('ANDROID_APP_ACTIVITY', 'io.appium.android.apis.ApiDemos'),
  elementTimeoutMs: positiveNumber('ELEMENT_TIMEOUT_SECONDS', 20) * 1000,
  newCommandTimeoutSeconds: positiveNumber('NEW_COMMAND_TIMEOUT_SECONDS', 120),
});
