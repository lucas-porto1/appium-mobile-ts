import { expect } from '@wdio/globals';
import { describe, it } from 'mocha';

import alertDialogsScreen from '../screenobjects/alert-dialogs.screen.js';
import homeScreen from '../screenobjects/home.screen.js';

describe('Alert dialogs', () => {
  it('confirms a native Android alert', async () => {
    await homeScreen.openAlertDialogs();
    await alertDialogsScreen.openConfirmDialog();

    await expect(await alertDialogsScreen.alertMessage()).toContain('Lorem ipsum');
    await alertDialogsScreen.confirmAlert();
  });
});
