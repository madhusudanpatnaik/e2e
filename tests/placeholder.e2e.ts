import { test, expect } from 'e2e';

// docs/reference/screen.mdx: a string passed to getByLabel, getByPlaceholder, getByText, ...
// "matches the whole text, case-sensitive, after whitespace normalization".
test('getByLabel normalizes whitespace (passes)', async ({ screen, app }) => {
  await app.open('/');
  await expect(screen.getByLabel('Fi rst')).toHaveCount(1);
});

test('getByPlaceholder normalizes a doubled space (fails on web)', async ({ screen, app }) => {
  await app.open('/');
  await expect(screen.getByPlaceholder('Search products')).toHaveCount(1, { timeout: 2000 });
});

test('getByPlaceholder trims a trailing space (fails on web)', async ({ screen, app }) => {
  await app.open('/');
  await expect(screen.getByPlaceholder('Email')).toHaveCount(1, { timeout: 2000 });
});
