# WSpeedrun.com — Backend System

Platform backend untuk speedrunning berbasis **NestJS Microservice Architecture**.

---

## Tech Stack

- **NestJS** — Framework backend
- **MySQL** (via XAMPP) — Database
- **Prisma ORM** — Database client & schema management
- **JWT + Passport** — Authentication
- **Swagger** — API Documentation

---

## Microservice Structure

| Service       | Port | Database          |
|---------------|------|-------------------|
| auth-service  | 3000 | wspeedrun_auth    |
| game-service  | 3001 | wspeedrun_game    |
| run-service   | 3002 | wspeedrun_run     |

---

## Setup Instructions

### 1. Import Database (XAMPP)

1. Start XAMPP — pastikan **Apache** dan **MySQL** running
2. Buka **phpMyAdmin** → `http://localhost/phpmyadmin`
3. Klik **Import** → pilih file `sql/wspeedrun.sql` → klik **Go**
4. Ini akan membuat 3 database sekaligus: `wspeedrun_auth`, `wspeedrun_game`, `wspeedrun_run`

---

### 2. Setup Each Service

Lakukan langkah berikut untuk **masing-masing** service (`auth-service`, `game-service`, `run-service`):

```bash
cd auth-service   # atau game-service / run-service
```

#### a. Install dependencies

```bash
npm install
```

#### b. Configure environment

Edit file `.env` — sesuaikan dengan konfigurasi MySQL XAMPP kamu:

```env
# auth-service/.env
DATABASE_URL="mysql://root:@localhost:3306/wspeedrun_auth"
JWT_SECRET="wspeedrun_super_secret_key_2025"
JWT_EXPIRES_IN="1d"
PORT=3000

# game-service/.env
DATABASE_URL="mysql://root:@localhost:3306/wspeedrun_game"
JWT_SECRET="wspeedrun_super_secret_key_2025"
PORT=3001

# run-service/.env
DATABASE_URL="mysql://root:@localhost:3306/wspeedrun_run"
JWT_SECRET="wspeedrun_super_secret_key_2025"
PORT=3002
AUTH_SERVICE_URL="http://localhost:3000"
GAME_SERVICE_URL="http://localhost:3001"
```

> ⚠️ **Penting:** `JWT_SECRET` harus **sama persis** di semua service agar token bisa diverifikasi lintas service.

> ⚠️ Kalau MySQL XAMPP kamu pakai password, ganti `root:` jadi `root:password_kamu`.

#### c. Generate Prisma Client

```bash
npm run prisma:generate
```

#### d. Push schema ke database

```bash
npm run prisma:push
```

#### e. Jalankan service

```bash
npm run start:dev
```

---

### 3. Jalankan Semua Service

Buka **3 terminal terpisah**, masing-masing untuk satu service:

```bash
# Terminal 1
cd auth-service && npm run start:dev

# Terminal 2
cd game-service && npm run start:dev

# Terminal 3
cd run-service && npm run start:dev
```

---

## Swagger API Docs

Setelah semua service berjalan, buka di browser:

| Service      | Swagger URL                        |
|--------------|------------------------------------|
| Auth Service | http://localhost:3000/api          |
| Game Service | http://localhost:3001/api          |
| Run Service  | http://localhost:3002/api          |

---

## API Endpoints Summary

### Auth Service (Port 3000)

| Method | Endpoint            | Auth     | Role  | Description               |
|--------|---------------------|----------|-------|---------------------------|
| POST   | /auth/register      | ❌        | -     | Register new user         |
| POST   | /auth/login         | ❌        | -     | Login, get JWT token      |
| GET    | /users/:id/profile  | ❌        | -     | Get user profile          |

### Game Service (Port 3001)

| Method | Endpoint                       | Auth | Role  | Description                  |
|--------|--------------------------------|------|-------|------------------------------|
| GET    | /games                         | ❌    | -     | List all games               |
| GET    | /games/:id                     | ❌    | -     | Get game + run categories    |
| POST   | /admin/games                   | ✅    | ADMIN | Create game                  |
| PATCH  | /admin/games/:id/update        | ✅    | ADMIN | Update game                  |
| DELETE | /admin/games/:id/delete        | ✅    | ADMIN | Delete game                  |
| GET    | /categories/:id                | ❌    | -     | Get run category detail      |
| POST   | /admin/categories              | ✅    | ADMIN | Create run category          |
| PATCH  | /admin/categories/:id/update   | ✅    | ADMIN | Update run category          |
| DELETE | /admin/categories/:id/delete   | ✅    | ADMIN | Delete run category          |

### Run Service (Port 3002)

| Method | Endpoint                    | Auth | Role  | Description                          |
|--------|-----------------------------|------|-------|--------------------------------------|
| GET    | /runs/:id/category          | ❌    | -     | Leaderboard by category              |
| GET    | /runs/:id/user              | ✅    | USER  | Runs by user (own: all, others: accepted) |
| GET    | /runs/:id                   | ❌    | -     | Run detail + comments                |
| POST   | /runs                       | ✅    | USER  | Submit run (status: PENDING)         |
| POST   | /comments                   | ✅    | USER  | Post comment on run                  |
| DELETE | /comments/:id               | ✅    | USER  | Delete own comment                   |
| GET    | /admin/runs/:status         | ✅    | ADMIN | Get runs by status                   |
| POST   | /admin/runs/:id/accept      | ✅    | ADMIN | Accept a run                         |
| POST   | /admin/runs/:id/reject      | ✅    | ADMIN | Reject a run                         |

---

## User Roles

| Role  | Permissions                                                                 |
|-------|-----------------------------------------------------------------------------|
| Guest | View games, leaderboard, user profile. Register & login.                   |
| USER  | All guest permissions + submit runs, view run history, post/delete comments |
| ADMIN | All permissions + CRUD games/categories, accept/reject runs                 |

> **Cara buat akun ADMIN:** Register seperti biasa, lalu update kolom `role` di tabel `users` database `wspeedrun_auth` via phpMyAdmin menjadi `ADMIN`.

---

## Authentication Flow

1. Register → `POST /auth/register`
2. Login → `POST /auth/login` → dapat `access_token`
3. Untuk endpoint protected, tambahkan header:
   ```
   Authorization: Bearer <access_token>
   ```
4. Di Swagger, klik tombol **Authorize** → masukkan token

---

## Notes

- Run duration disimpan dalam **detik** (seconds)
- Format tampilan durasi: `XX Hour(s) YY Minute(s) ZZ Second(s)`
- Leaderboard hanya menampilkan run dengan status **ACCEPTED**, diurutkan dari durasi tercepat
- Semua service harus berjalan bersamaan karena run-service memanggil auth-service dan game-service untuk validasi data
