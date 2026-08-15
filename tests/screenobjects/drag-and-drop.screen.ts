import { $ } from '@wdio/globals';

import BaseScreen from './base.screen.js';

class DragAndDropScreen extends BaseScreen {
  private get firstDot() {
    return $('id=io.appium.android.apis:id/drag_dot_1');
  }

  private get secondDot() {
    return $('id=io.appium.android.apis:id/drag_dot_2');
  }

  private get result() {
    return $('id=io.appium.android.apis:id/drag_result_text');
  }

  async dragFirstDotToSecond() {
    await this.firstDot.waitForDisplayed();
    await this.secondDot.waitForDisplayed();
    await this.firstDot.dragAndDrop(await this.secondDot, { duration: 800 });
  }

  async resultMessage() {
    return this.textOf(this.result);
  }
}

export default new DragAndDropScreen();
