# ============================================
# Stage 1: Build the Spring Boot application
# ============================================
FROM maven:3.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copy the Maven project files
COPY pom.xml .

# Download dependencies (cached layer)
RUN mvn dependency:go-offline -B

# Copy the source code
COPY src ./src

# Build the application JAR (skip tests for faster build)
RUN mvn clean package -DskipTests

# ============================================
# Stage 2: Run the application
# ============================================
FROM eclipse-temurin:17-jre

WORKDIR /app

# Copy the built JAR from the build stage
COPY --from=build /app/target/*.jar app.jar

# Expose the application port
EXPOSE 8080

# Run the Spring Boot application
ENTRYPOINT ["java", "-jar", "app.jar"]
