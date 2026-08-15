import { $, browser } from '@wdio/globals';

import BaseScreen from './base.screen.js';

class AlertDialogsScreen extends BaseScreen {
  private get confirmDialogOption() {
    return $('~OK Cancel dialog with a message');
  }

  async openConfirmDialog() {
    await this.tap(this.confirmDialogOption);
    await this.waitForAlert();
  }

  async alertMessage() {
    return browser.getAlertText();
  }

  async confirmAlert() {
    await browser.acceptAlert();
  }
}

export default new AlertDialogsScreen();
