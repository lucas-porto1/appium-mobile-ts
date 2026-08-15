import { expect } from '@wdio/globals';
import { describe, it } from 'mocha';

import controlsScreen from '../screenobjects/controls.screen.js';
import homeScreen from '../screenobjects/home.screen.js';

describe('Controls', () => {
  it('fills a field and selects a checkbox', async () => {
    await homeScreen.openLightThemeControls();

    await controlsScreen.enterText('Lucas Porto');
    await expect(await controlsScreen.enteredText()).toBe('Lucas Porto');

    await expect(await controlsScreen.isFirstCheckboxChecked()).toBe(false);
    await controlsScreen.toggleFirstCheckbox();
    await expect(await controlsScreen.isFirstCheckboxChecked()).toBe(true);
  });
});
