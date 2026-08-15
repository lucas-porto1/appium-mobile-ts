import { rmSync } from 'node:fs';
import path from 'node:path';

import allureCommandline from 'allure-commandline';

export const allureResultsDirectory = path.resolve('reports', 'allure-results');
const allureReportDirectory = path.resolve('reports', 'html');

export function resetAllureReport() {
  rmSync(allureResultsDirectory, { recursive: true, force: true });
  rmSync(allureReportDirectory, { recursive: true, force: true });
}

export function generateAllureReport() {
  const generation = allureCommandline([
    'generate',
    allureResultsDirectory,
    '--clean',
    '--single-file',
    '-o',
    allureReportDirectory,
  ]);

  return new Promise<void>((resolve, reject) => {
    generation.on('exit', (exitCode) => {
      if (exitCode === 0) {
        resolve();
        return;
      }

      reject(new Error(`Allure report generation failed with exit code ${exitCode}.`));
    });

    generation.on('error', reject);
  });
}
