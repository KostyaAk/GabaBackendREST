# Инструкция по запуску

## Скачать проект из github

### Ввести в терминале команду docker-compose up --build

#### Проверить работу (например через Postman). Примеры запросов:

- Создание промокода: http://localhost:3000/promo-codes - тело запроса
  {
  "code": "TOP",
  "discount":55,
  "activationLimit": 15,
  "expiresAt": "2026-04-05"
  }
- Получить все промокоды
  -- http://localhost:3000/promo-codes
- Получить один промокод
  -- http://localhost:3000/promo-codes/TOP
- Активировать промокод http://localhost:3000/promo-codes/TOP/activate
  -- тело запроса
  {
  "email": "@example.com"
  }
