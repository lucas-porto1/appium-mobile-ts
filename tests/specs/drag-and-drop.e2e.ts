import { expect } from '@wdio/globals';
import { describe, it } from 'mocha';

import dragAndDropScreen from '../screenobjects/drag-and-drop.screen.js';
import homeScreen from '../screenobjects/home.screen.js';

describe('Drag and drop', () => {
  it('drags an element using a mobile gesture', async () => {
    await homeScreen.openDragAndDrop();

    await dragAndDropScreen.dragFirstDotToSecond();

    await expect(await dragAndDropScreen.resultMessage()).toBe('Dropped!');
  });
});
