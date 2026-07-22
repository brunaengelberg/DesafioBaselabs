import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/PageLogin';

test('deve apresentar o nome correto da página', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.acessarPaginaInicial();

  await expect(page).toHaveTitle('Quotes to Scrape');
});

test('deve acessar a página de login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.acessarPaginaInicial();
  await loginPage.clicarEmLogin();

  await expect(page).toHaveURL(/login/);
});

test('deve realizar login com sucesso', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.acessarPaginaLogin();
  await loginPage.realizarLogin('admin', 'admin');

  await expect(loginPage.successMessage).toContainText(
    'You logged in!'
  );
});

test('deve apresentar erro ao informar senha incorreta', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.acessarPaginaLogin();
  await loginPage.realizarLogin('admin', 'senhaErrada');

  await expect(loginPage.errorMessage).toContainText(
    'Error while logging in: Invalid username and/or password.'
  );
});