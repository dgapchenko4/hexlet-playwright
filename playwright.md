1. Page Object Model
import { Page } from '@playwright/test'

export default class TodoMVCPage {
  /**
   * @param {Page} page
   */
  constructor(page) {
    this.page = page
    // Описываем нужные локаторы
    // Так как реальный поиск происходит во время использования,
    // то мы можем без проблем задать все нужные локаторы прямо в конструкторе
    this.inputForNewTodo = page.getByPlaceholder('What needs to be done?')
  }

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc/')
  }

  getTaskItemByName(taskName) {
    return this.page.getByTestId('todo-title').filter({ hasText: taskName })
  }

  async addTodo(text) {
    await this.inputForNewTodo.fill(text)
    await this.inputForNewTodo.press('Enter')
  }
}


test('test', async ({ page }) => {
  const todoMvcPage = new TodoMVCPage(page)
  await todoMvcPage.goto()

  const taskName = 'Finish Hexlet\'s course'
  await todoMvcPage.addTodo(taskName)
  await todoMvcPage.addTodo('second todo')
  const item = todoMvcPage.getTaskItemByName(taskName)
  await expect(item).toBeVisible()
})







2. tests/application.spec.js
Добавьте тест с переходом на страницу приложения. Используйте адрес http://localhost:8080.

Дополнительно можете добавить тест по аналогии с примером в теории.







import { test } from '@playwright/test';

// BEGIN (write your solution here)
test('should add a new task', async ({ page }) => {
  await page.goto('http://localhost:8080')

  // Находим поле ввода
  const input = page.getByPlaceholder('Добавьте новую задачу...')
  const taskName = 'Завершить курс Hexlet'

  // Вводим текст и нажимаем кнопку "Добавить"
  await input.fill(taskName)
  await page.getByRole('button', { name: 'Добавить' }).click()

  // Проверяем, что задача появилась в списке
  // const item = page.getByText(taskName);
  // await item.toBeVisible();
})
// END







3. tests/application.spec.js
В этом упражнении вам нужно протестировать форму регистрации. Форма имеет следующие поля для заполнения:

Имя пользователя
Пароль
Подтверждение пароля
Также форма имеет чекбокс "Даю согласие на обработку персональных данных" и кнопку "Зарегистрироваться".

Добавьте тест, проверяющий отображение элементов формы.

В тесте выполните переход на адрес /. Затем проверьте все элементы формы.







import { test, expect } from '@playwright/test'

// BEGIN (write your solution here)
test('Register positive', async ({ page }) => {
  await page.goto('/')

  const nameInput = page.getByLabel('Имя пользователя')
  await expect(nameInput).toBeVisible()

  const passwordInput = page.getByLabel('Пароль')
  await expect(passwordInput).toBeVisible()

  const passwordConfirmInput = page.getByLabel('Подтверждение пароля')
  await expect(passwordConfirmInput).toBeVisible()

  const checkbox = page.getByLabel('Даю согласие на обработку персональных данных')
  await expect(checkbox).toBeVisible()

  const button = page.getByRole('button', { name: 'Зарегистрироваться' })
  await expect(button).toBeVisible()
})
// END








4. tests/application.spec.js
В этом упражнении вам предстоит протестировать страницу управления профилем пользователя. Страница предоставляет пользователю возможность редактировать информацию о себе, включая имя, дату рождения, предпочтения и согласие с условиями использования.

Перейдите в тестах на главную страницу / и проверьте, что все поля корректно заполняются и сбрасываются при нажатии на кнопку сохранения.


import { test, expect } from '@playwright/test'

// BEGIN
test('Редактирование профиля', async ({ page }) => {
  await page.goto('/')

  // 1. Заполнение поля "Имя"
  const nameInput = page.getByLabel('Имя')
  await nameInput.fill('Дмитрий')
  await expect(nameInput).toHaveValue('Дмитрий')

  // 2. Заполнение поля "Дата рождения" — формат YYYY-MM-DD для input[type="date"]
  const dateInput = page.getByLabel('Дата рождения')
  await dateInput.fill('2004-12-28') // ← ИСПРАВЛЕНО
  await expect(dateInput).toHaveValue('2004-12-28') // ← ИСПРАВЛЕНО

  // 3. Выбор предпочтения
  const preferenceSelect = page.getByLabel('Выберите предпочтение')
  await preferenceSelect.selectOption({ label: 'Хекслет' })
  await expect(preferenceSelect).toHaveValue('hexlet') // убедись, что value опции именно 'хекслет'

  // 4. Согласие с условиями
  const consentCheckbox = page.getByLabel('Согласие с условиями')
  await consentCheckbox.check()
  await expect(consentCheckbox).toBeChecked()

  // 5. Нажатие кнопки "Сохранить"
  const saveButton = page.getByRole('button', { name: 'Сохранить' })
  await saveButton.click()

  // 6. Проверка, что форма сбросилась после сохранения
  await expect(nameInput).toHaveValue('')
  await expect(dateInput).toHaveValue('')
  await expect(preferenceSelect).toHaveValue('')
  await expect(consentCheckbox).not.toBeChecked()
})
// END









5. tests/application.spec.js
В этом упражнении вам предстоит протестировать приложение для создания списка покупок. Приложение позволяет добавлять товары в список и удалять их. Приложение доступно через кнопку Web-доступ в правом меню.

Приложение содержит следующие элементы:
Заголовок страницы: "Shopping List".
Поле ввода для добавления нового товара (#item-input).
Кнопка добавления товара (#add-item-button).
Кнопка удаления товара, которая появляется рядом с каждым добавленным товаром.
Задачи
В тесте выполните переход на адрес /, затем выполните следующие проверки:

Проверка отображения элементов интерфейса

Убедитесь, что заголовок "Shopping List" отображается на странице.
Проверьте наличие поля ввода для добавления нового товара.
Убедитесь, что кнопка добавления товара видима и доступна для взаимодействия.
Проверка добавления товара в список

Заполните поле ввода названием товара (например, "Milk").
Нажмите на кнопку добавления товара.
Проверьте, что товар с названием "Milk" появился в списке.
Проверка удаления товара из списка

Добавьте товар (например, "Bread").
Нажмите на кнопку удаления, которая находится рядом с товаром "Bread".
Убедитесь, что товар "Bread" исчез из списка.


import { test, expect } from '@playwright/test'

// BEGIN (write your solution here)
test('should display the shopping list interface correctly', async ({ page }) => {
  // Переход на главную страницу
  await page.goto('/')

  // Проверка отображения заголовка
  const heading = page.locator('h1')
  await expect(heading).toBeVisible()
  await expect(heading).toHaveText('Shopping List')

  // Проверка поля ввода
  const input = page.locator('#item-input')
  await expect(input).toBeVisible()
  await expect(input).toBeEnabled()

  // Проверка кнопки добавления товара
  const addButton = page.locator('#add-item-button')
  await expect(addButton).toBeVisible()
  await expect(addButton).toBeEnabled()
})

test('should add an item to the shopping list', async ({ page }) => {
  await page.goto('/')

  // Ввод названия товара
  const input = page.locator('#item-input')
  await input.fill('Milk')

  // Нажатие кнопки добавления
  const addButton = page.locator('#add-item-button')
  await addButton.click()

  // Проверка, что товар появился в списке
  const listItem = page.locator('li').filter({ hasText: 'Milk' })
  await expect(listItem).toBeVisible()
})

test('should remove an item from the shopping list', async ({ page }) => {
  await page.goto('/')

  // Добавляем товар "Bread"
  const input = page.locator('#item-input')
  await input.fill('Bread')
  const addButton = page.locator('#add-item-button')
  await addButton.click()

  // Убедимся, что товар появился
  const breadItem = page.locator('li').filter({ hasText: 'Bread' })
  await expect(breadItem).toBeVisible()

  // Находим кнопку удаления рядом с "Bread" и кликаем
  const deleteButton = breadItem.locator('button').first() // Предполагаем, что кнопка удаления — это первый button внутри li
  await deleteButton.click()

  // Проверяем, что товар исчез из списка
  await expect(breadItem).not.toBeVisible()
})
// END









6. tests/application.spec.js
В этом упражнении вам нужно протестировать форму регистрации с помощью скриншот-тестирования. Форма имеет следующие поля и валидации:

Имя пользователя — должно быть от 3 до 20 символов
Пароль — должен содержать не менее 6 символов
Подтверждение пароля — должен совпадать с паролем
Доработайте два теста.

В первом тесте "Register positive" заполните поля ввода валидными данными. Используйте данные из объекта userData, который уже добавлен в тест.

После заполнения формы выполните клик по кнопке с текстом "Зарегистрироваться". После этого проверьте, что на странице отобразилось сообщение "Добро пожаловать, имя пользователя!" с помощью скриншота.

Во втором тесте "Register negative" заполните поля формы невалидными данными (используйте данные из объекта wrongUserData), затем выполните клик по кнопке. В результате должны отобразиться сообщения валидации с ошибками для каждого поля. Выполните проверку с помощью скриншота.

Выполните команду генерации скриншотов в терминале. В результате должно сгенерироваться два скриншота в директории tests/application.spec.js-snapshots


import { test, expect } from '@playwright/test';

const userData = {
  username: 'username',
  password: 'password',
};

const wrongUserData = {
  username: '1',
  password: '2',
  passwordConfirm: '3',
};

const fillByLabel = async (page, labelText, value) => {
  const input = page.getByLabel(labelText);
  await input.fill(value);
};

test('Register positive', async ({ page }) => {
  await page.goto('http://localhost:8080');

  // BEGIN (write your solution here)
  await fillByLabel(page, 'Имя пользователя', userData.username);
  await fillByLabel(page, 'Пароль', userData.password);
  await fillByLabel(page, 'Подтверждение пароля', userData.password);

  const submit = page.getByText('Зарегистрироваться');
  await submit.click();

  await expect(page).toHaveScreenshot();
  // END
});

test('Register negative', async ({ page }) => {
  await page.goto('http://localhost:8080');

  // BEGIN (write your solution here)
  await fillByLabel(page, 'Имя пользователя', wrongUserData.username);
  await fillByLabel(page, 'Пароль', wrongUserData.password);
  await fillByLabel(page, 'Подтверждение пароля', wrongUserData.passwordConfirm);

  const submit = page.getByText('Зарегистрироваться');
  await submit.click();

  await expect(page).toHaveScreenshot();
  // END
});






7. Генерация тестов
npx playwright codegen demo.playwright.dev/todomvc




8. tests/application.spec.js
В этом упражнении вам предстоит протестировать приложение для создания списка покупок. Приложение позволяет добавлять товары в список и удалять их. Приложение доступно через кнопку Web-доступ в правом меню.

Приложение содержит следующие элементы:
Поле ввода для добавления нового товара
Кнопка добавления товара
Кнопка удаления товара, которая появляется рядом с каждым добавленным товаром
Задачи
В тесте должен быть переход на адрес /, затем проверяться основной функционал приложения: добавление и удаление товара. Решение должно использовать Page Object Pattern. В файле /models/ShoppingListMVCPage.js доработайте класс, представляющий страницу. В тестах используйте этот класс.






1 файл
export default class TodoMVCPage {
  // BEGIN (write your solution here)
  constructor(page) {
    this.page = page
    this.inputForNewItem = page.getByPlaceholder('Enter a new item')
    this.buttonForNewItem = page.getByRole('button', { name: 'Add Item' })
  }

  async goto() {
    await this.page.goto('/')
  }

  getItemByName(name) {
    return this.page.getByText(name)
  }

  async addItem(name) {
    await this.inputForNewItem.fill(name)
    await this.buttonForNewItem.click()
  }

  async deleteItem(name) {
    const item = this.page.getByRole('listitem').filter({ hasText: name })
    const deleteButton = item.getByRole('button', { name: 'Delete' })
    await deleteButton.click()
  // END
  }
}


2 файл
import { test, expect } from '@playwright/test'
import ShoppingListMVCPage from '../models/ShoppingListMVCPage.js'

// BEGIN (write your solution here)
test('ShoppingListMVCPage', async ({ page }) => {
  // Инициализируем модель страницы, передавая ей экземпляр page
  const todoMVCPage = new ShoppingListMVCPage(page)

  // Переходим на нужный URL (уточните актуальный адрес)
  await page.goto('/') // <-- ЗАМЕНИТЕ НА РЕАЛЬНЫЙ URL

  const taskName1 = 'task 1'
  const taskName2 = 'task 2'

  // Добавляем задачи
  await todoMVCPage.addItem(taskName1)
  await todoMVCPage.addItem(taskName2)

  // Проверяем, что задачи видны
  const item1 = todoMVCPage.getItemByName(taskName1)
  await expect(item1).toBeVisible()

  const item2 = todoMVCPage.getItemByName(taskName2)
  await expect(item2).toBeVisible()

  // Удаляем первую задачу и проверяем, что она исчезла
  await todoMVCPage.deleteItem(taskName1)
  await expect(item1).not.toBeVisible() // item1 — тот же локатор, он теперь должен быть невидим

  // Удаляем вторую задачу и проверяем
  await todoMVCPage.deleteItem(taskName2)
  await expect(item2).not.toBeVisible()
})

// END






9. tests/e2e/order/order.spec.js
В этом упражнении вам нужно написать тесты для примитивного интернет-магазина. В тестах нужно добавить проверку создания заказов.

Откройте приложение через веб-доступ и ознакомьтесь с его работой. Добавьте несколько тестов для проверки авторизации и добавления заказов. Используйте хук beforeEach() для авторизации перед каждым тестом. Используйте данные для авторизации из объекта userData. Используйте адрес '/' для перехода на страницу с приложением.






import { test, expect } from '@playwright/test'
import { fillByLabel, userData } from '../../utils.js'

// BEGIN (write your solution here)
test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Войти' }).click()
  await fillByLabel(page, 'Ваш логин', userData.username)
  await fillByLabel(page, 'Пароль', userData.password)
  await page.getByRole('button', { name: 'Отправить' }).click()
})

test.afterEach(async ({ page }) => {
  await page.close()
})

test('Success order 1', async ({ page }) => {
  const item = { name: 'Автомобиль', price: 999999 }
  await page.getByRole('row').filter({ hasText: item.name }).getByRole('button', { name: 'Заказать' }).click()
  await page.getByRole('button', { name: 'Оформить заказ' }).click()
  await page.getByRole('button', { name: 'Заказы' }).click()
  await page.getByRole('row').filter({ hasText: item.price }).getByRole('button', { name: 'Подробнее' }).click()
  const row = page.getByRole('row', { name: 'Автомобиль 999999' })
  await expect(row).toBeVisible()
})

test('Success order 2', async ({ page }) => {
  const item = { name: 'Компьютер', price: 25000, count: 2 }
  await page.getByRole('row').filter({ hasText: item.name }).getByRole('button', { name: 'Заказать' }).click()
  await fillByLabel(page, 'Какое количество вы хотите добавить?', 2)
  await page.getByRole('button', { name: 'Оформить заказ' }).click()
  await page.getByRole('button', { name: 'Заказы' }).click()
  await page.getByRole('row').filter({ hasText: item.price * item.count }).getByRole('button', { name: 'Подробнее' }).click()
  const row = page.getByRole('row', { name: `${item.name} ${item.price}` })
  await expect(row).toBeVisible()
})
// END







10. tests/e2e/order/order.spec.js
В этом упражнении вам нужно дописать тесты для примитивного интернет-магазина. В тестах нужно добавить регистрацию пользователя.

Откройте приложение через веб-доступ и ознакомьтесь с его работой. Добавьте регистрацию пользователя в хуке beforeEach().

Сайт не управляется тестами, но имеет сброс состояния. Используйте апи для сброса состояния. Для этого выполните запрос POST /api/reset. Затем выполните переход на главную страницу / и зарегистрируйте нового пользователя через форму.


import { test, expect } from '@playwright/test'
import { fillByLabel } from '../../utils.js'

test.beforeEach(async ({ page, request }) => {
  // BEGIN (write your solution here)
  const userData = {
    username: 'username',
    password: 'password',
  }
  await request.post('/api/reset')
  await page.goto('/')
  await page.getByRole('button', { name: 'Войти' }).click()
  await page.getByRole('link', { name: 'Регистрация' }).click()
  await fillByLabel(page, 'Логин пользователя', userData.username)
  await fillByLabel(page, /Пароль/, userData.password)
  await fillByLabel(page, 'Подтвердите пароль', userData.password)
  await page.getByRole('button', { name: 'Зарегистрироваться' }).click()
})

test.afterEach(async ({ page }) => {
  await page.close()
})

test('Success order 1', async ({ page }) => {
  const item = { name: 'Автомобиль', price: 999999 }
  await page.getByRole('row').filter({ hasText: item.name }).getByRole('button', { name: 'Заказать' }).click()
  await page.getByRole('button', { name: 'Оформить заказ' }).click()
  await page.getByRole('button', { name: 'Заказы' }).click()
  await page.getByRole('row').filter({ hasText: item.price }).getByRole('button', { name: 'Подробнее' }).click()
  const row = page.getByRole('row', { name: 'Автомобиль 999999' })
  await expect(row).toBeVisible()
})

test('Success order 2', async ({ page }) => {
  const item = { name: 'Компьютер', price: 25000, count: 2 }
  await page.getByRole('row').filter({ hasText: item.name }).getByRole('button', { name: 'Заказать' }).click()
  await fillByLabel(page, 'Какое количество вы хотите добавить?', 2)
  await page.getByRole('button', { name: 'Оформить заказ' }).click()
  await page.getByRole('button', { name: 'Заказы' }).click()
  await page.getByRole('row').filter({ hasText: item.price * item.count }).getByRole('button', { name: 'Подробнее' }).click()
  const row = page.getByRole('row', { name: `${item.name} ${item.price}` })
  await expect(row).toBeVisible()
})
// END






11. tests/application.spec.js
В данном упражнении вам необходимо протестировать список продуктов. В веб доступе вы можете посмотреть его работающую версию.

При добавлении нового продукта в список он сначала отправляется в базу данных, а уже потом новым запросом подтягивается в интерфейс. Если при получении продуктов с бэкенда прилетает ошибка, то вместо списка продуктов отображается сообщение об ошибке (Failed to fetch).

Задача
Вам необходимо протестировать два варианта поведения приложения - успешное (товары возвращаются и отображаются на странице) и неуспешное (вместо товаров отображается сообщение об ошибке). Используйте адрес '/' для перехода на страницу с приложением.

Данные о товарах загружаются через маршрут /api/products. Создайте мок для этого маршрута, чтобы подставить в тестах свои данные. Используйте для этого любые данные с похожей структурой:

[
    { id: 1, name: 'Product 1', price: 100 },
    { id: 2, name: 'Product 2', price: 200 },
]
Подсказки
Можно использовать test.describe.serial(), чтобы тесты внутри describe выполнялись последовательно






import { test, expect } from '@playwright/test'

const mainPageUrl = '/'

// BEGIN (write your solution here)
test.describe.serial('Products Page', () => {
  test('should display list of products', async ({ page }) => {
    await page.route('/api/products', (route) => {
      const json = [
        { id: 1, name: 'Product 1', price: 100 },
        { id: 2, name: 'Product 2', price: 200 },
      ]
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(json),
      })
    })

    await page.goto(mainPageUrl, {
      waitUntil: 'domcontentloaded',
    })

    const productNames = await page.getByRole('listitem').allTextContents()
    expect(productNames).toEqual(['Product 1 - $100', 'Product 2 - $200'])
    await page.unroute('/api/products')
  })

  test('should display error message on 404', async ({ page }) => {
    await page.route('/api/products', (route) => {
      route.fulfill({ status: 404 })
    })

    await page.goto(mainPageUrl, {
      waitUntil: 'domcontentloaded',
    })

    const errorMessage = page.getByText('Failed to fetch')
    await expect(errorMessage).toBeVisible()
    await page.unroute('/api/products')
  })
})
// END






12. tests/integration/application.spec.js
В данном упражнении вам необходимо протестировать API, развернутое на localhost. Перейдите в веб доступ и изучите запросы и данные.

Задача:

Отправить GET-запрос, чтобы получить статью с идентификатором 1.
Проверить, что запрос был успешным.
Сравнить возвращенные данные с ожидаемыми значениями (данные должны соответствовать версии API в веб доступе).






import { test, expect } from '@playwright/test'

// BEGIN (write your solution here)
test('posts/:id', async ({ request }) => {
  const data = { id: '1', title: 'a title', views: 100 }

  const response = await request.get('/articles/1')

  expect(response.ok()).toBeTruthy()

  const responseData = await response.json()
  expect(responseData).toMatchObject(
    expect.objectContaining(data),
  )
})
// END