import { test, expect } from '@playwright/test';

test.describe('REST API Contract & Negative Tests @api', () => {
  const baseUrl = 'https://automationexercise.com/api';

  test('GET /productsList - should return 200 and a valid list of products', async ({ request }) => {
    const response = await request.get(`${baseUrl}/productsList`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    // Valida o contrato (estrutura) do primeiro produto retornado
    expect(body.products[0]).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        name: expect.any(String),
        price: expect.any(String),
        brand: expect.any(String),
      })
    );
  });

  test('POST /searchProduct - should return matching products for valid query', async ({ request }) => {
    const response = await request.post(`${baseUrl}/searchProduct`, {
      form: { search_product: 'tshirt' },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('POST /productsList - should return 405 Method Not Allowed', async ({ request }) => {
    const response = await request.post(`${baseUrl}/productsList`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('POST /verifyLogin - should return 404 for non-existent user', async ({ request }) => {
    const response = await request.post(`${baseUrl}/verifyLogin`, {
      form: {
        email: 'nonexistent.qa@invalid.test',
        password: 'WrongPassword123',
      },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });
});
