import { test, expect } from 'e2e';

// Each of these is a mistake in the test or a response from the page, so each
// should fail as a test failure (exit 1), not as ENGINE_FAILURE (infrastructure, exit 3).
async function codeOf(fn: () => Promise<unknown>): Promise<string> {
  try { await fn(); return 'no error'; } catch (error) { return (error as { code?: string }).code ?? String(error); }
}

test('fill on a checkbox', async ({ screen, app }) => {
  await app.open('/');
  expect(await codeOf(() => screen.getByLabel('agree').fill('x'))).not.toBe('ENGINE_FAILURE');
});

test('fill text into a number input', async ({ screen, app }) => {
  await app.open('/');
  expect(await codeOf(() => screen.getByLabel('qty').fill('abc'))).not.toBe('ENGINE_FAILURE');
});

test('two files into a single-file input', async ({ screen, app }) => {
  await app.open('/');
  expect(await codeOf(() => screen.getByLabel('one').setInputFiles(['fixtures/a.txt', 'fixtures/a.txt']))).not.toBe('ENGINE_FAILURE');
});

test('goto a URL that answers 204', async ({ app, browser }) => {
  await app.open('/');
  expect(await codeOf(() => browser.goto('/204'))).not.toBe('ENGINE_FAILURE');
});

test('goto a URL that starts a download', async ({ app, browser }) => {
  await app.open('/');
  expect(await codeOf(() => browser.goto('/report.csv'))).not.toBe('ENGINE_FAILURE');
});
