import { test, expect } from '../fixtures/testData';
import { ProjectPage } from '../pages/projectPage';

test('Project CRUD Test', async ({ loggedInPage }) => {
  const project = new ProjectPage(loggedInPage);

  const projectName = 'Login';
  const updatedName = 'Welcome Back!';

  // CREATE
  await project.createProject(projectName);

  // Use a more specific locator, e.g., a role or unique selector
  await expect(
    loggedInPage.getByRole('row', { name: projectName })
  ).toBeVisible();

  // UPDATE
  await project.updateProject(projectName, updatedName);

  await expect(
    loggedInPage.getByRole('row', { name: updatedName })
  ).toBeVisible();

  // DELETE
  await project.deleteProject(updatedName);

  // Optionally, verify deletion
  await expect(
    loggedInPage.getByRole('row', { name: updatedName })
  ).not.toBeVisible();
});