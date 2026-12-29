
pipeline {
    agent any

    environment {
        IMAGE_NAME = 'irzasaqibmurtaza/my-portfolio'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo 'Source code checked out successfully.'
            }
        }

        stage('Validate Project') {
            steps {
                sh '''
                    test -f index.html
                    test -f server.js
                    test -f Dockerfile
                    echo "All required project files exist."
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build -t $IMAGE_NAME:1.0 .
                    docker tag $IMAGE_NAME:1.0 $IMAGE_NAME:latest
                '''
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKERHUB_USERNAME',
                    passwordVariable: 'DOCKERHUB_TOKEN'
                )]) {
                    sh '''
                        echo "$DOCKERHUB_TOKEN" | docker login \
                            -u "$DOCKERHUB_USERNAME" --password-stdin

                        docker push $IMAGE_NAME:1.0
                        docker push $IMAGE_NAME:latest

                        docker logout
                    '''
                }
            }
        }
    }
}
