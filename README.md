# Minimalistic DevOps Full-Stack E-Commerce Application

A beginner-friendly, production-ready Full-Stack Web Application designed to demonstrate **Docker Containerization, REST APIs, Database Migrations, and DevOps Operations**.

---

## 🏗 Architecture & Stack

1. **Backend**: Python 3.11 + Django 5 + Django REST Framework (DRF)
   - Clean architecture with `accounts` (User authentication & Address management), `products`, and `orders`.
   - **Automated Container Lifecycle**:
     - Database connection polling via `pg_isready`.
     - Automatic database migrations on startup.
     - Automatic default superuser creation (`admin` / `admin123`).
2. **Frontend**: React 18 + Vite
   - Minimalist operational storefront (`Products` & `Orders`) + User Profile & Authentication (`Login`, `Register`, `Profile`).
   - Built with a **Bright Luxury Glassmorphism Theme** (`#F8FAFC` background, frosted white glass panels, `#0F172A` high-contrast typography, warm orange accents).
   - Features **Instant 1-Click Ordering** directly from product cards with inline address creation.
   - Vite reverse proxy configured for seamless `/api` and `/media` asset routing.
3. **Database**: PostgreSQL 15-alpine
   - Volume-mounted persistence (`postgres_data`).
4. **DevOps & Containerization**: Docker Compose
   - Orchestrates `db` (`5432`), `backend` (`8000`), and `frontend` (`3000`) containers with hot-reload volume mounts.

---

## 🚀 Quick Start (Docker Compose)

1. **Environment Setup**:
   Copy `.env.example` to `.env` (a pre-configured `.env` is included by default):
   ```bash
   cp .env.example .env
   ```

2. **Build and start all services in detached mode**:
   ```bash
   docker compose up --build -d
   ```

2. **Verify running containers**:
   ```bash
   docker compose ps
   ```
   You should see `ecommerce_postgres`, `ecommerce_backend`, and `ecommerce_frontend` running and healthy.

3. **Default Admin Credentials**:
   Upon startup, a default superuser is automatically created:
   - **Username**: `admin`
   - **Password**: `admin123`
   - **Email**: `admin@example.com`

---

## 🌐 Operational Endpoints

| Service | URL | Description |
| :--- | :--- | :--- |
| **Frontend Storefront** | http://localhost:3000 | Browse products, manage profile/addresses, and place 1-click test orders |
| **Orders History** | http://localhost:3000/orders | View recorded database transactions for the authenticated user |
| **Django Admin Dashboard** | http://localhost:8000/admin/ | Inspect & manage database tables (`Products`, `Orders`, `Users`, `Addresses`) |
| **Products API** | http://localhost:8000/api/products/ | REST API catalog for products |
| **Accounts & Addresses API** | http://localhost:8000/api/accounts/ | REST API for authentication and address management |

---

## 🛠 DevOps Commands Reference

### Automatic vs. Manual Superuser Creation
The container automatically creates `admin` / `admin123` on startup. To manually create an additional superuser interactively:
```bash
docker exec -it ecommerce_backend python manage.py createsuperuser
```

### View Backend Container Logs
```bash
docker compose logs -f backend
```

### Stop Containers
```bash
docker compose down
```

### Reset Database & Wipe Volumes
To wipe the database completely and start with a clean state:
```bash
docker compose down -v
docker compose up --build -d
```
