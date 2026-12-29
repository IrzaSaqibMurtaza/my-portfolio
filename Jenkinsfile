pipeline {
    agent any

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
    }
}