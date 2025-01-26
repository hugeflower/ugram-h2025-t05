### Building and running your image

If you want to build this specific image :
`docker build -t frontend .`

The image will be visible in Docker Desktop with the name you chose (in this case frontend)

You can run the image with this command `docker run -d frontend .` or click run in Docker Desktop

You can use the `-d` flag to run in detached mode (as a background task instead of using your current terminal)

Your application will be available at http://localhost:3000.

### References
* [Docker's Node.js guide](https://docs.docker.com/language/nodejs/)