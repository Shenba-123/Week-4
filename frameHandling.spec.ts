import { test, expect } from '@playwright/test';

test.use({
  browserName: 'chromium',
  headless: false
});

test('Frame Handling Assignment', async ({ page }) => {

  await page.goto('https://leafground.com/frame.xhtml');

  console.log('Application Launched Successfully');


  const firstFrame = page.frameLocator('iframe[src="default.xhtml"]');

  const firstButton = firstFrame.locator('#Click');

  console.log('Before Click:', await firstButton.innerText());

  await firstButton.click();

  await expect(firstButton).toHaveText('Hurray! You Clicked Me.');

  console.log('After Click:', await firstButton.innerText());

  console.log('First Frame Test Passed');

  const allFrames = page.frames();

  console.log('Total Frames Including Main Page:', allFrames.length);

  console.log('Total Iframes:', allFrames.length - 1);

  const outerFrame = page.frameLocator('iframe[src="page.xhtml"]');

  const innerFrame = outerFrame.frameLocator('iframe#frame2');

  const nestedButton = innerFrame.locator('#Click');

  console.log('Nested Frame Before Click:', await nestedButton.innerText());

  await nestedButton.click();

  await expect(nestedButton).toHaveText('Hurray! You Clicked Me.');

  console.log('Nested Frame After Click:', await nestedButton.innerText());

  console.log('Nested Frame Test Passed');

  console.log('Frame Handling Assignment Completed Successfully');

});