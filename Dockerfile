# Базовый образ
FROM node:20-alpine

# Рабочая директория
WORKDIR /app

# Копируем package.json и lock
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем остальной код
COPY . .

# Билдим TypeScript
RUN npm run build

# Открываем порт (пример)
EXPOSE 3000

# Запуск
CMD ["node", "dist/main.js"]