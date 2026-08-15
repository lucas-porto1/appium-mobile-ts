import { $ } from '@wdio/globals';

import BaseScreen from './base.screen.js';

class ControlsScreen extends BaseScreen {
  private get textField() {
    return $('id=io.appium.android.apis:id/edit');
  }

  private get firstCheckbox() {
    return $('id=io.appium.android.apis:id/check1');
  }

  async enterText(text: string) {
    await this.textField.waitForDisplayed();
    await this.textField.setValue(text);
  }

  async enteredText() {
    return this.textOf(this.textField);
  }

  async toggleFirstCheckbox() {
    await this.tap(this.firstCheckbox);
  }

  async isFirstCheckboxChecked() {
    return (await this.firstCheckbox.getAttribute('checked')) === 'true';
  }
}

export default new ControlsScreen();
