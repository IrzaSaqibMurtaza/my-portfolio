# My Portfolio

A simple portfolio website deployed using Docker, Jenkins, GitHub Actions, and Microsoft Azure.

## Technologies Used

- HTML
- Node.js
- Docker
- Jenkins
- GitHub Actions
- Microsoft Azure App Service

## Deployment

The application is containerized using Docker and published to Docker Hub.

Two independent CI/CD pipelines are configured:

1. **Jenkins:** Builds, tests, publishes, and deploys the Docker image.
2. **GitHub Actions:** Tests, builds, publishes, and deploys the Docker image.

Both pipelines deploy to the same Azure App Service.

## Live Website

https://my-portfolio-irza-2026-frcbfdayffhzbaes.centralindia-01.azurewebsites.net/