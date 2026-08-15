import { $, browser } from '@wdio/globals';

type MobileElement = ReturnType<typeof $>;

export default abstract class BaseScreen {
  protected async tap(element: MobileElement) {
    await element.waitForDisplayed();
    await element.click();
  }

  protected async textOf(element: MobileElement) {
    await element.waitForDisplayed();
    return element.getText();
  }

  protected async waitForAlert() {
    await browser.waitUntil(
      async () => {
        try {
          await browser.getAlertText();
          return true;
        } catch {
          return false;
        }
      },
      {
        timeoutMsg: 'Expected a native alert to be open.',
      },
    );
  }
}
