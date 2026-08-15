import { $, browser } from '@wdio/globals';

import { environment } from '../../config/environment.js';

async function homeScreenIsDisplayed() {
  const homeElements = [$('~App'), $('~Views')];
  const displayedElements = await Promise.all(homeElements.map((element) => element.isDisplayed()));

  return displayedElements.some(Boolean);
}

export async function prepareApplication() {
  await browser.launchApp({ appId: environment.appPackage });

  const startupDialogButtons = [
    $('id=com.android.permissioncontroller:id/permission_allow_button'),
    $('id=com.android.permissioncontroller:id/permission_allow_foreground_only_button'),
    $('id=android:id/aerr_wait'),
    $('id=android:id/button1'),
  ];

  await browser.waitUntil(
    async () => {
      if (await homeScreenIsDisplayed()) {
        return true;
      }

      for (const button of startupDialogButtons) {
        if (await button.isDisplayed()) {
          await button.click();
          break;
        }
      }

      return false;
    },
    {
      timeoutMsg: 'The application home screen did not become ready.',
    },
  );
}
