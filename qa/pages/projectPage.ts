import { Page } from '@playwright/test';

export class ProjectPage {

  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async createProject(name: string) {

    await this.page.click('text=New Project');

    await this.page.fill('input[name="name"]', name);

    await this.page.click('button[type="submit"]');

  }

  async updateProject(oldName: string, newName: string) {

    await this.page.click(`text=${oldName}`);

    await this.page.click('text=Edit');

    await this.page.fill('input[name="name"]', newName);

    await this.page.click('button:has-text("LOGIN")');

  }

  async deleteProject(name: string) {

    await this.page.click(`text=${name}`);

    await this.page.click('text=Delete');

    await this.page.click('text=Confirm');

  }

}