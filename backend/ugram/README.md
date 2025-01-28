# How to start the server

## Local

1. ```mvn clean install```
2. ```mvn compile```
3. ```mvn spring-boot:run```

## Docker

```docker-compose up -d```

## Swagger

The `springdoc` library was used for API documentation and integration with Swagger
UI. ([Documentation](https://springdoc.org))

To access the Swagger UI for this application:

1. Start the Spring Boot application.
2. Open a web browser and navigate
   to [http://localhost:8181/swagger-ui/index.html#](http://localhost:8181/swagger-ui/index.html#).
