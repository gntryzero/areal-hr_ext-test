# Проект по практике Areal HR

## Среда и стек

- **Система:** Windows 11, работа через WSL2 (Ubuntu 24.04) и Docker Desktop.
- **Редактор:** VS Code (терминал + панель управления Git).
- **БД:** PostgreSQL 17 запускается в контейнере Docker (`postgres:17`, порт 5432). В саму ОС PostgreSQL не устанавливал, чтобы не смешивать окружения.
- **Серверная часть:** NestJS 10 (пакетный менеджер npm), работа с БД через `pg`, миграции через `node-pg-migrate`, валидация `joi`, авторизация через `@nestjs/passport`.
- **Клиентская часть:** Vue 3.5, Quasar, сборка Vite.
- **Инфраструктура:** Docker Compose, Nginx.

## Каталоги и файлы

- `api/` — сервер на NestJS; миграции складываются в `api/migrations/`.
- `app/` — клиентское приложение Vue/Quasar.
- `containers/api/Dockerfile`, `containers/app/Dockerfile` — файлы сборки образов (пока базовые заготовки).
- `docs/` — проектная документация: исходник ER-диаграммы `db-schema.drawio` и её экспорт `db-schema.png`.
- В корне: `.gitignore`, `.env.example`, `docker-compose.yml`, `README.md`.

## Что выполнено на первой неделе

1. Спроектирована схема БД в Draw.io (10 таблиц): `organizations`, `departments`, `positions`, `employees`, `files`, `employee_files`, `hr_operations`, `users`, `roles`, `audit_log`.
   - В `departments` добавлены `parent_id` (для вложенных отделов) и `comment`.
   - В `organizations` добавлено поле `comment`.
   - В `positions` нет `department_id` — должности ведутся одним справочником.
   - Во всех таблицах предусмотрено поле `deleted_at` для мягкого удаления записей.
   - Паспортные данные: `passport_series CHAR(4)`, `passport_number CHAR(6)`.
   - Связи между таблицами подписаны как `1:N` и привязаны к конкретным полям.
2. Создана структура репозитория и служебные файлы для дальнейшего запуска через Docker.
3. Удалён старый серверный код на Express; вместо него добавлен каркас NestJS 10 (`package.json`, `tsconfig.json`, `nest-cli.json`, `src/main.ts`, `src/app.module.ts`).
4. Описан проект в README.

## Git: команды и работа в редакторе

### Консоль

- `git init` / `git clone <url>` — инициализация или клонирование репозитория.
- `git status` — просмотр изменённых и новых файлов.
- `git add <файл>` / `git add .` — добавление изменений в индекс.
- `git commit -m "описание"` — создание коммита.
- `git push origin main` — отправка коммитов в GitHub.
- `git pull origin main` — подтягивание изменений из удалённой ветки.
- `git branch` — просмотр веток.
- `git checkout -b feature/имя` (или `git switch -c`) — создание новой ветки и переход в неё.
- `git merge feature/имя` — слияние ветки.
- `git log --stat --oneline` — просмотр истории коммитов.

### VS Code

- Изменённые файлы отображаются во вкладке **Source Control**.
- Добавление файла — кнопка `+` (Stage Changes).
- Сохранение коммита — ввод сообщения и нажатие галочки (Commit).
- Отправка и получение изменений — `Sync Changes` или через меню `...` -> Push / Pull.
- Переключение и создание веток — клик по названию текущей ветки в нижней панели окна.
- История — встроенная панель Timeline либо расширение Git Graph.
