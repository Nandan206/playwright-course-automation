import { Page, BrowserContext } from '@playwright/test';
import data from '../test-data/enterpriseData.json';

export class EnterprisePage {
  context: BrowserContext;

  constructor(context: BrowserContext) {
    this.context = context;
  }

  async execute() {
    const page4 = await this.context.newPage();

    const formData = data.enterpriseForm;

    await page4.goto("https://www.coursera.org/enterprise");
    await page4.locator("//span[normalize-space()='Discover Coursera for Campus']").click();

    await page4.locator("#FirstName").fill(formData.firstName);
    await page4.locator("#LastName").fill(formData.lastName);
    await page4.locator("#Email").fill(formData.email);
    await page4.locator("#Phone").fill(formData.phone);

    await page4.locator("#Institution_Type__c").selectOption(formData.institutionType);
    await page4.locator("#Company").fill(formData.company);
    await page4.locator("#Title").selectOption(formData.title);
    await page4.locator("#Department").selectOption(formData.department);
    await page4.locator("#Self_Reported_Needs__c").selectOption(formData.needs);
    await page4.locator("#Country").selectOption(formData.country);
    await page4.locator("#State").selectOption(formData.state);

    await page4.locator("button[type='submit']").click();

    const errormsg = await page4.locator(".mktoError").textContent();

    console.log("\nError Message :");
    console.log(errormsg);

    await page4.close();
  }
}