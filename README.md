# Experiment 9: Containerize Full-Stack Application with Docker & Docker Compose

## 📋 Overview

This project containerizes a full-stack student management application with:
- Spring Boot backend
- React frontend
- MySQL database

The application is orchestrated with Docker Compose so the frontend, backend, and database run together on a shared Docker network.

## ✅ Requirement Check
The repository already satisfies the experiment requirements:
- **(a)** `backend/Dockerfile` builds the Spring Boot JAR and runs it inside a runtime container
- **(b)** `frontend/Dockerfile` builds the React app and serves the production bundle with Nginx
- **(c)** `docker-compose.yml` runs frontend, backend, and database containers together with proper networking and environment variables

## 🏗️ Project Structure

```
exp-9/
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/example/backend/
│       │   ├── BackendApplication.java
│       │   ├── config/WebConfig.java
│       │   ├── controller/StudentController.java
│       │   ├── model/Student.java
│       │   └── repository/StudentRepository.java
│       └── resources/
│           └── application.properties
├── frontend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── nginx.conf
│   ├── package.json
│   ├── public/index.html
│   └── src/
│       ├── App.js
│       ├── index.css
│       ├── index.js
│       └── components/
│           ├── StudentForm.js
│           └── StudentList.js
├── docker-compose.yml
└── README.md
```

## 🚀 How to Run

### Prerequisites
- Docker Desktop installed and running
- Docker Compose available (bundled with Docker Desktop)

### Start All Services

```bash
docker-compose up --build
```

### Verify in Browser
- Frontend UI: `http://localhost:3000`
- Backend API: `http://localhost:8080/api/students`

### Stop Services

```bash
docker-compose down
```

Remove database data as well:

```bash
docker-compose down -v
```

## 🐳 Dockerfiles Explained

### Backend Dockerfile
- Uses `maven:3.9-eclipse-temurin-17` to build the Spring Boot JAR
- Uses `eclipse-temurin:17-jre` to run the JAR
- Exposes port `8080`

### Frontend Dockerfile
- Uses `node:18-alpine` to install dependencies and build the React app
- Uses `nginx:alpine` to serve the production bundle
- Serves app on port `80` inside the container, mapped to host port `3000`

## 🔧 Docker Compose Configuration

### Services
- `db`: MySQL 8.0 with persistent storage and health check
- `backend`: Spring Boot application connected to the database
- `frontend`: React app served by Nginx with API proxy to backend

### Networking
All services use the `app-network` bridge network. The frontend proxies API requests to `backend:8080`.

### Environment Variables
| Variable | Service | Value |
|---|---|---|
| `MYSQL_ROOT_PASSWORD` | db | `rootpassword` |
| `MYSQL_DATABASE` | db | `studentdb` |
| `MYSQL_USER` | db | `studentuser` |
| `MYSQL_PASSWORD` | db | `studentpass` |
| `DB_HOST` | backend | `db` |
| `DB_PORT` | backend | `3306` |
| `DB_NAME` | backend | `studentdb` |
| `DB_USER` | backend | `studentuser` |
| `DB_PASS` | backend | `studentpass` |

## 🧪 Verification Steps
1. Run `docker-compose up --build`
2. Open `http://localhost:3000`
3. Confirm the React UI loads and can display student data
4. Open `http://localhost:8080/api/students` to verify backend responses
5. Use the form to add a student and confirm it persists
6. Run `docker-compose ps` to confirm all services are running

## 📌 Useful Docker Commands

```bash
# View running containers
docker-compose ps

# Follow logs
docker-compose logs -f

# Rebuild only backend
docker-compose up --build backend

# Rebuild only frontend
docker-compose up --build frontend
```

