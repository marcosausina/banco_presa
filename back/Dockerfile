# Etapa de construcción: Maven con JDK 21
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Primero las dependencias, para que la caché de Docker las reutilice
COPY pom.xml .
RUN mvn -B dependency:go-offline

COPY src ./src
# Los tests se pasan con mvnw package (ver agents_wiki/comun/compilar-y-arrancar.md)
RUN mvn -B package -DskipTests

# Etapa de ejecución: solo el JRE y el jar
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
