
import { test, expect } from '@playwright/test';

test('Merge Leads - Window Handling', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('http://leaftaps.com/opentaps/control/main');

    await page.locator('#username').fill('DemoSalesManager');
    await page.locator('#password').fill('crmsfa');
    await page.locator('.decorativeSubmit').click();

    await page.getByText('CRM/SFA').click();
    await page.getByText('Leads', { exact: true }).click();
    await page.getByText('Merge Leads').click();

    // Select From Lead
    const fromPagePromise = context.waitForEvent('page');

    await page.locator("//img[@alt='Lookup']").nth(0).click();

    const fromPage = await fromPagePromise;
    await fromPage.waitForLoadState();

    await fromPage.getByRole('link', {
        name: '10059',
        exact: true
    }).click();

    const toPagePromise = context.waitForEvent('page');

    await page.locator("//img[@alt='Lookup']").nth(1).click();

    const toPage = await toPagePromise;
    await toPage.waitForLoadState();

    await toPage.getByRole('link', {
        name: '10060',
        exact: true
    }).click();

    page.once('dialog', async dialog => {
        console.log('Alert Message:', dialog.message());
        console.log('Alert Type:', dialog.type());
        await dialog.accept();
    });

    await page.locator(
        "input[value='Merge'], a:text-is('Merge'), button:text-is('Merge')"
    ).first().click();

    await expect(page).toHaveTitle(/View Lead/);

    console.log('Page Title:', await page.title());

    await context.close();
});
