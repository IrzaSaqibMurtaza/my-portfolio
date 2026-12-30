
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

        stage('Run Tests') {
            steps {
                sh '''
                    docker run --rm \
                        --volumes-from jenkins \
                        -w "$WORKSPACE" \
                        node:24-alpine npm test
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build -t $IMAGE_NAME:1.1 .
                    docker tag $IMAGE_NAME:1.1 $IMAGE_NAME:latest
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

                        docker push $IMAGE_NAME:1.1
                        docker push $IMAGE_NAME:latest

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy to Azure') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'azure-jenkins-sp',
                    usernameVariable: 'AZURE_CLIENT_ID',
                    passwordVariable: 'AZURE_CLIENT_SECRET'
                )]) {
                    sh '''
                        docker run --rm \
                            -e AZURE_CLIENT_ID \
                            -e AZURE_CLIENT_SECRET \
                            --entrypoint /bin/sh \
                            mcr.microsoft.com/azure-cli:latest \
                            -c '
                                az login \
                                    --service-principal \
                                    -u "$AZURE_CLIENT_ID" \
                                    -p "$AZURE_CLIENT_SECRET" \
                                    --tenant "45f37446-1f6d-4db0-9ccf-38bb9f76bb00" &&

                                az account set \
                                    --subscription "Azure subscription 1" &&

                                az webapp config container set \
                                    --resource-group rg-my-portfolio \
                                    --name my-portfolio-irza-2026 \
                                    --container-image-name irzasaqibmurtaza/my-portfolio:1.1 &&

                                az webapp restart \
                                    --resource-group rg-my-portfolio \
                                    --name my-portfolio-irza-2026
                            '
                    '''
                }
            }
        }
    }
}
