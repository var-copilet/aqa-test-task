import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/login';

type MyFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<MyFixtures>({
  loggedInPage: async ({ page }: { page: Page }, use: (page: Page) => Promise<void>) => {

    const login = new LoginPage(page);

    await login.gotoLogin();

    await login.login('test@test.com', 'Password123');

    await use(page);

  },
});

export { expect };