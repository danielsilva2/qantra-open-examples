import { test, expect } from '@playwright/test';
test('página pública carrega', async ({ page }) => { await page.goto('/'); await expect(page).toHaveTitle(/Example/); });
test('API pública responde', async ({ request }) => { const r = await request.get('https://jsonplaceholder.typicode.com/users/1'); expect(r.ok()).toBeTruthy(); const b=await r.json(); expect(b.id).toBe(1); });
