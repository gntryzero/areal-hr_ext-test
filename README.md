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
- `containers/api/Dockerfile`, `containers/app/Dockerfile` — файлы сборки образов.
- `docs/` — проектная документация: исходник ER-диаграммы `db-schema.drawio` и её экспорт `db-schema.png`.
- В корне: `.gitignore`, `.env`, `.env.example`, `docker-compose.yml`, `README.md`.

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

## Что сделано на второй неделе

1. Добавлена SQL-миграция `node-pg-migrate` (`api/migrations/1734000000000_orgs_depts_positions.js`) для таблиц `organizations`, `departments`, `positions`.
2. Настроено подключение к PostgreSQL через пул `pg` (провайдер `PG_POOL` в `api/src/db/db.module.ts`).
3. Сделан свой пайп валидации `JoiPipe` (`api/src/pipes/joi.pipe.ts`).
4. Реализованы CRUD-модули в `api/src/modules/`:
   - `organizations` — `/api/organizations`
   - `departments` — `/api/departments` (с проверкой организации и защитой от назначения отдела родителем самому себе)
   - `positions` — `/api/positions`
5. Везде используется мягкое удаление: `DELETE` ставит `deleted_at = NOW()`, а чтение фильтрует `WHERE deleted_at IS NULL`.
6. Все модули подключены в `api/src/app.module.ts`.

## Запуск (черновик)

1. Скопировать `.env.example` в `.env`, при необходимости поправить порт/пароль.
2. Поднять PostgreSQL в Docker.
3. В папке `api`:
   - `npm install`
   - `npm run migrate:up`
   - `npm run start:dev`
4. Сервер поднимется на порту из `.env` (`API_PORT`, по умолчанию 4000), префикс `/api`.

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

- вкладка **Source Control**: `+` — Stage, галочка — Commit, `Sync Changes` — Push/Pull
- переключение/создание веток — клик по текущей ветке (`main`) внизу слева
- история — панель Timeline или расширение Git Graph
