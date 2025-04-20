# How to start the server

## Local

1. ```mvn clean install```
2. ```mvn compile```
3. ```mvn spring-boot:run```

## Building and running your docker image

If you want to build this specific image :
`docker build -t backend .`

The image will be visible in Docker Desktop with the name you chose (in this case backend)

You can run the image with this command `docker run [-d] backend .` or click run in Docker Desktop

You can use the `-d` flag to run in detached mode (as a background task instead of using your current terminal)

Your application will be available at http://localhost:8181.

`docker compose up [-d]` also works at this level to start the docker file in one command.

## Swagger

The `springdoc` library was used for API documentation and integration with Swagger
UI. ([Documentation](https://springdoc.org))

To access the Swagger UI for this application:

1. Start the Spring Boot application.
2. Open a web browser and navigate
   to [https://d36uu7gmhgzd7j.cloudfront.net/swagger-ui/index.html#/](http://localhost:8181/swagger-ui/index.html#).

## Database migrations
run the following command to apply new migrations
```sh
mvn flyway:migrate -Dflyway.url=jdbc:postgresql://localhost:5432/ugram-dev -Dflyway.user=your_user -Dflyway.password=your_password
```
Note that Powershell on Windows understands poorly characters like ":" and "/" so to avoid a bad compilation of those commands, you can wrap the flyway configurations with double quotes.
This way, Powershell will understand that this is one complete statement. Here is an example :
```sh
mvn flyway:migrate "-Dflyway.url=jdbc:postgresql://localhost:5432/ugram-dev" "-Dflyway.user=user" "-Dflyway.password=password"

```
