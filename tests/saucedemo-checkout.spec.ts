import { test, expect } from '@playwright/test';

test.describe('E-commerce Checkout Flow', () => {
  test('should login, add product to cart and complete purchase', async ({ page }) => {
    // 1. Acessa a loja de testes
    await page.goto('https://www.saucedemo.com/');

    // 2. Faz login usando seletores resilientes (boas práticas do Playwright)
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // Valida que entrou na vitrine de produtos
    await expect(page.getByText('Products')).toBeVisible();

    // 3. Adiciona a mochila ao carrinho e abre o carrinho
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();

    // 4. Inicia o checkout e preenche os dados de entrega
    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.getByPlaceholder('First Name').fill('Anderson');
    await page.getByPlaceholder('Last Name').fill('De Paula');
    await page.getByPlaceholder('Zip/Postal Code').fill('01001000');
    await page.getByRole('button', { name: 'Continue' }).click();

    // 5. Finaliza o pedido e valida a confirmação
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
  });
});