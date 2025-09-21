// @ts-check
import { test, expect } from '@playwright/test';

test('добавить две задачи и удалить их', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');

  const input = page.getByPlaceholder('What needs to be done?');
  const items = page.locator('.todo-list li');

  // @ts-ignore
  const addTodo = async (text, string) => {
    await input.fill(text);
    await input.press('Enter');
  };

  // @ts-ignore
  const deleteTodo = async (text, string) => {
    const item = items.filter({ hasText: text });
    await item.hover(); // показать кнопку Delete
    await item.getByRole('button', { name: 'Delete' }).click();
  };

  await addTodo('ooooo');
  await addTodo('iioioioioioi');

  await expect(items).toHaveCount(2);

  await deleteTodo('ooooo');
  await deleteTodo('iioioioioioi');

  await expect(items).toHaveCount(0);
});
/*import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('ooooo');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByTestId('todo-title').click();
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('iioioioioioi');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByTestId('todo-title').click();
  await page.getByRole('button', { name: 'Delete' }).click();
});*/
