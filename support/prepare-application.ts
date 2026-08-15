import { $, browser } from '@wdio/globals';

import { environment } from '../config/environment.js';
import homeScreen from '../screens/home.screen.js';

export async function prepareApplication() {
  await browser.launchApp({ appId: environment.appPackage });

  const startupDialogButtons = [
    $('id=com.android.permissioncontroller:id/permission_allow_button'),
    $('id=com.android.permissioncontroller:id/permission_allow_foreground_only_button'),
    $('id=android:id/aerr_close'),
    $('android=new UiSelector().resourceId("android:id/aerr_wait").packageName("android")'),
    $('android=new UiSelector().resourceId("android:id/button1").packageName("android")'),
  ];

  await browser.waitUntil(
    async () => {
      if (await homeScreen.isDisplayed()) {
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
