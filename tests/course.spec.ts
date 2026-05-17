import { test } from '@playwright/test';
import { CoursesPage } from '../pages/CoursesPage';
import { LanguagePage } from '../pages/LanguagePage';
import { EnterprisePage } from '../pages/EnterprisePage';

test('Identify Course', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  const courses = new CoursesPage(page, context);
  await courses.searchAndFilter();
  await courses.getCourse1Details();
  await courses.getCourse2Details();

});
test('Counting Language',async({browser})=>{
  const context = await browser.newContext();
  const language = new LanguagePage(context);
  await language.execute();
});

test('Finding Email error',async({browser})=>{
  const context = await browser.newContext();
  const page = await context.newPage();
  const enterprise = new EnterprisePage(context);
  await enterprise.execute();
});