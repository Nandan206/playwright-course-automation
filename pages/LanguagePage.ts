import { Page, BrowserContext } from '@playwright/test';

export class LanguagePage {
  
  context: BrowserContext;

  constructor(context: BrowserContext) {
    
    this.context = context;
  }

  async execute() {
    const page3 = await this.context.newPage();

    await page3.goto("https://www.coursera.org/browse/language-learning");
    await page3.locator('//*[@id="search-page-filters"]/div/div/div/div/div/div/div/div/div[2]/div[2]/button/span').click();

    const lang = page3.locator("[data-testid*='language']");
    await page3.waitForTimeout(2000);

    const count1 = await lang.count();
    console.log("\nLanguage Count\n");

    for (let i = 1; i < count1; i++) {
      console.log(await lang.nth(i).textContent());
    }

    const level = page3.locator("[data-testid*='productDifficultyLevel']");
    await page3.waitForTimeout(2000);

    const count = await level.count();
    console.log("\nLevel Count\n");

    for (let i = 0; i < count; i++) {
      console.log(await level.nth(i).textContent());
    }

    await page3.close();
  }
}