import { Page, BrowserContext } from '@playwright/test';

export class CoursesPage {
  page: Page;
  context: BrowserContext;

  constructor(page: Page, context: BrowserContext) {
    this.page = page;
    this.context = context;
  }

  async searchAndFilter() {
    await this.page.goto("https://www.coursera.org");
    await this.page.locator("[placeholder='What do you want to learn?']").fill("Web Development");
    await this.page.keyboard.press("Enter");

    await this.page.locator("button:has-text('Filter & Sort')").click();
    await this.page.locator("button:has-text('Level')").click();
    await this.page.locator("label:has-text('Beginner')").click();
    await this.page.locator('button:has-text("View")').click();

    await this.page.locator("button:has-text('Language')").click();
    await this.page.locator("label:has-text('English')").click();
    await this.page.locator('button:has-text("View")').click();

    await this.page.waitForTimeout(2000);
  }

  async getCourse1Details() {
    const page1 = await this.page.locator("[class='cds-9 css-0 cds-11 cds-grid-item cds-56 cds-64 cds-76 cds-89']").nth(0);

    const [newpage1] = await Promise.all([
      this.context.waitForEvent('page'),
      page1.click()
    ]);

    const title1 = await newpage1.locator('//*[@id="rendered-content"]/div/main/section[2]/div/div/div[1]/div[1]/div/div/div[2]/div[2]/h1/span').textContent();
    const hour1 = await newpage1.locator('//*[@id="rendered-content"]/div/main/section[2]/div/div/div[2]/div/div[2]/div[4]/div/div/div[2]/div[1]').textContent();
    const rating1 = await newpage1.locator('//*[@id="rendered-content"]/div/main/section[2]/div/div/div[2]/div/div[2]/div[2]/div/div/div[1]/span').textContent();

    console.log("Course 1");
    console.log("Title : " + title1);
    console.log("Duration : " + hour1);
    console.log("Rating : " + rating1);

    await newpage1.close();
  }

  async getCourse2Details() {
    const page2 = await this.page.locator("[class='cds-9 css-0 cds-11 cds-grid-item cds-56 cds-64 cds-76 cds-89']").nth(1);

    const [newpage2] = await Promise.all([
      this.context.waitForEvent('page'),
      page2.click()
    ]);

    const title2 = await newpage2.locator('//*[@id="rendered-content"]/div/main/section[2]/div/div/div[1]/div[1]/div/div/div[2]/div[2]/h1/span').textContent();
    const rating2 = await newpage2.locator('//*[@id="rendered-content"]/div/main/section[2]/div/div/div[2]/div/div[2]/div[2]/div/div/div[1]/span').textContent();
    const hour2 = await newpage2.locator('//*[@id="rendered-content"]/div/main/section[2]/div/div/div[2]/div/div[2]/div[4]').textContent();

    console.log("\nCourse 2");
    console.log("Title : " + title2);
    console.log("Duration : " + hour2);
    console.log("Rating : " + rating2);

    await newpage2.close();
    await this.page.close();
  }
}