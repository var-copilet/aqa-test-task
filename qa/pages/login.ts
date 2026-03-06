import { Page } from '@playwright/test';

export class LoginPage {

  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async gotoLogin() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.page.waitForSelector('#username', { state: 'visible', timeout: 30000 });
    await this.page.fill('#username', username);
  
    await this.page.waitForSelector('#password', { state: 'visible', timeout: 30000 });
    await this.page.fill('#password', password);
  
  
    await this.page.waitForSelector('button:has-text("LOGIN")', { state: 'visible', timeout: 30000 });
    // await this.page.click('button:has-text("LOGIN")');
  }

}