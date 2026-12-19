# Практика Areal HR

## Инструментарий

- **ОС:** Windows 11 + WSL2 (Ubuntu 24.04)
- **IDE:** VS Code (терминал и вкладка Source Control)
- **PostgreSQL 17:** установлен и запускается через Docker-контейнер (`image: postgres:17`, порт 5432), в систему отдельно не ставил
- **Backend:** NestJS 10, `pg`, `node-pg-migrate`, `joi`, `@nestjs/passport`
- **Frontend:** Vue 3.5, Quasar, Vite
- **Docker / Docker Compose**, Nginx

## Структура проекта

- `api/` — backend на NestJS, миграции в `api/migrations/`
- `app/` — frontend
- `containers/api/Dockerfile`, `containers/app/Dockerfile`
- `docs/` — схема БД (`db-schema.drawio`, `db-schema.png`)
- `.gitignore`, `.env.example`, `docker-compose.yml`, `README.md`

## Команды Git

Консоль:
- `git status` — проверить состояние файлов
- `git add .` — добавить изменения
- `git commit -m "сообщение"` — зафиксировать
- `git push origin main` — отправить на GitHub
- `git pull origin main` — забрать изменения
- `git branch` — список веток
- `git checkout -b feature/название` — создать ветку
- `git log --oneline --graph` — история коммитов

VS Code:
- вкладка **Source Control**: `+` — stage, галочка — commit, `Sync Changes` — push/pull
- переключение веток — клик по текущей ветке внизу слева
