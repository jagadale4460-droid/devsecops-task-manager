pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        timestamps()
        disableConcurrentBuilds()

buildDiscarder(logRotator(numToKeepStr: '10'))
        timeout(time: 15, unit: 'MINUTES')
    }

    stages {
        stage('Checkout source code') {
            steps {
                echo "checking out source code from GitHub"
                checkout scm
            }
        }

        stage('verify Project staructure') {
            steps {
                echo "verifying project files"
                sh '''
                pwd
                ls -al
                
                test -f frontend/package.json
                test -f backend/package.json
                test -f frontend/Dockerfile
                test -f backend/Dockerfile
                test -f docker-compose.yml
                echo "Project structure verified successfully"
                '''
            }
        }
    }

    post{
        success {
            echo "Pipeline completed successfully"
        }
        failure {
            echo "Pipeline failed. Check console output."
        }
        always {
            echo "Pipeline execution finished."
        }

    }
}