import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { browser } from '@wdio/globals';

function safeName(value: string) {
  return value
    .replaceAll(/[^a-zA-Z0-9_-]+/g, '-')
    .replaceAll(/^-|-$/g, '')
    .toLowerCase();
}

export async function captureFailureArtifacts(testTitle: string) {
  const timestamp = new Date().toISOString().replaceAll(/[:.]/g, '-');
  const artifactName = `${safeName(testTitle) || 'failed-test'}-${timestamp}`;
  const artifactDirectory = path.resolve('reports', 'failure-artifacts');

  await mkdir(artifactDirectory, { recursive: true });

  try {
    await browser.saveScreenshot(path.join(artifactDirectory, `${artifactName}.png`));
  } catch (error) {
    console.warn('Unable to capture the failure screenshot.', error);
  }

  try {
    const pageSource = await browser.getPageSource();
    await writeFile(path.join(artifactDirectory, `${artifactName}.xml`), pageSource, 'utf8');
  } catch (error) {
    console.warn('Unable to capture the failure page source.', error);
  }
}
