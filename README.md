# Experiment 9: Containerize Full-Stack Application with Docker & Docker Compose

## 📋 Overview

This project demonstrates containerization of a complete full-stack application using Docker and Docker Compose. It consists of three services:

| Service      | Technology         | Container Port | Host Port |
|--------------|--------------------|----------------|-----------|
| **Frontend** | React + Nginx      | 80             | 3000      |
| **Backend**  | Spring Boot (Java) | 8080           | 8080      |
| **Database** | MySQL 8.0          | 3306           | 3306      |

## 🏗️ Project Structure

```
exp10/
├── backend/
│   ├── Dockerfile                    # Multi-stage: Maven build → JRE runtime
│   ├── .dockerignore
│   ├── pom.xml                       # Maven dependencies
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
│   ├── Dockerfile                    # Multi-stage: Node build → Nginx serve
│   ├── .dockerignore
│   ├── nginx.conf                    # Nginx config with API proxy
│   ├── package.json
│   ├── public/index.html
│   └── src/
│       ├── index.js
│       ├── index.css
│       ├── App.js
│       └── components/
│           ├── StudentForm.js
│           └── StudentList.js
├── docker-compose.yml                # Orchestrates all 3 services
└── README.md
```

## 🚀 How to Run

### Prerequisites
- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)

### Step 1: Build and Start All Services

```bash
docker-compose up --build
```

This will:
1. Pull the MySQL 8.0 image
2. Build the Spring Boot backend JAR (multi-stage Docker build)
3. Build the React production bundle and serve via Nginx
4. Create a shared network (`app-network`) for inter-container communication
5. Start all three containers

### Step 2: Access the Application

| URL                              | Description       |
|----------------------------------|--------------------|
| http://localhost:3000             | React Frontend UI  |
| http://localhost:8080/api/students | Backend REST API  |

### Step 3: Stop All Services

```bash
docker-compose down
```

To also remove the database volume (deletes all data):

```bash
docker-compose down -v
```

## 🐳 Dockerfiles Explained

### Backend Dockerfile (Multi-Stage)

```
Stage 1 (maven:3.9-eclipse-temurin-17):
  → Copies pom.xml, downloads dependencies
  → Copies source, builds JAR with `mvn clean package`

Stage 2 (eclipse-temurin:17-jre):
  → Copies only the JAR from Stage 1
  → Runs with `java -jar app.jar`
  → Exposes port 8080
```

### Frontend Dockerfile (Multi-Stage)

```
Stage 1 (node:18-alpine):
  → Installs npm dependencies
  → Builds production React bundle with `npm run build`

Stage 2 (nginx:alpine):
  → Copies custom nginx.conf (with /api proxy to backend)
  → Copies production build to Nginx html directory
  → Exposes port 80
```

## 🔧 Docker Compose Configuration

### Services
- **db**: MySQL 8.0 with health checks, persistent volume for data
- **backend**: Spring Boot app, waits for DB health check before starting
- **frontend**: React/Nginx, depends on backend being up

### Networking
All three services share the `app-network` bridge network. The frontend's Nginx proxies `/api/*` requests to `http://backend:8080`, using Docker's internal DNS to resolve the `backend` hostname.

### Environment Variables

| Variable              | Service  | Default Value  |
|-----------------------|----------|----------------|
| `MYSQL_ROOT_PASSWORD` | db       | rootpassword   |
| `MYSQL_DATABASE`      | db       | studentdb      |
| `MYSQL_USER`          | db       | studentuser    |
| `MYSQL_PASSWORD`      | db       | studentpass    |
| `DB_HOST`             | backend  | db             |
| `DB_PORT`             | backend  | 3306           |
| `DB_NAME`             | backend  | studentdb      |
| `DB_USER`             | backend  | studentuser    |
| `DB_PASS`             | backend  | studentpass    |

## 🧪 Verification

1. **Frontend**: Open http://localhost:3000 → You should see the Student Management UI
2. **Backend API**: Open http://localhost:8080/api/students → Returns JSON array
3. **Add a Student**: Use the form to add a student and verify it appears in the list
4. **Container Status**: Run `docker-compose ps` to check all containers are running
5. **Logs**: Run `docker-compose logs -f` to view real-time logs

## 📌 Useful Docker Commands

```bash
# View running containers
docker-compose ps

# View logs for a specific service
docker-compose logs backend

# Rebuild a specific service
docker-compose up --build backend

# Execute command inside a container
docker exec -it student-backend bash

# Connect to MySQL
docker exec -it student-db mysql -u studentuser -pstudentpass studentdb

# Run containers separately (without Compose)
docker build -t student-backend ./backend
docker run -p 8080:8080 student-backend

docker build -t student-frontend ./frontend
docker run -p 3000:80 student-frontend
```
