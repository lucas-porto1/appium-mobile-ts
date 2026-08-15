import { $ } from '@wdio/globals';

import BaseScreen from './base.screen.js';

class HomeScreen extends BaseScreen {
  private get appMenu() {
    return $('~App');
  }

  private get viewsMenu() {
    return $('~Views');
  }

  private get alertDialogsMenu() {
    return $('~Alert Dialogs');
  }

  private get controlsMenu() {
    return $('~Controls');
  }

  private get lightThemeMenu() {
    return $('~1. Light Theme');
  }

  private get dragAndDropMenu() {
    return $('~Drag and Drop');
  }

  async isDisplayed() {
    return this.appMenu.isDisplayed();
  }

  async openAlertDialogs() {
    await this.tap(this.appMenu);
    await this.tap(this.alertDialogsMenu);
  }

  async openLightThemeControls() {
    await this.tap(this.viewsMenu);
    await this.tap(this.controlsMenu);
    await this.tap(this.lightThemeMenu);
  }

  async openDragAndDrop() {
    await this.tap(this.viewsMenu);
    await this.tap(this.dragAndDropMenu);
  }
}

export default new HomeScreen();
