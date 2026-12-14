pipeline {
    agent any

    tools {
        nodejs 'NodeJS-24'
    }
    
    options {
    skipDefaultCheckout(true)
    timestamps()
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '10'))
    timeout(time: 20, unit: 'MINUTES')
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
                sh '''
                test -f frontend/package.json
                test -f backend/package.json
                test -f frontend/Dockerfile
                test -f backend/Dockerfile
                test -f docker-compose.yml
                echo "Project structure verified successfully"
                '''
            }
        }
        stage('Verify Build Tools') {
            steps {
                sh '''
                node --version
                npm --version
                git --version
                echo "Build tools verified successfully"
                '''
            }
        }

        stage('Install Frontend Dependencies') {
           steps {
               dir('frontend') {
                 sh 'npm ci'
               }
           }
        }
        stage('Build Backend') {
            steps {
                dir('backend') {
                    sh 'npm run build'
                    sh 'test -f dist/index.js'
                }
            }
        }

        stage('Build frontend steps') {
            steps {
                dir('frontend') {
                    sh 'npm run build'
                    sh 'test -f dist/index.html'
                }
            }
        }

        stage('Archive Build Artifacts') {
            steps {
                archiveArtifacts(
                artifacts: 'backend/dist/**,frontend/dist/**',
                fingerprint: true,
                onlyIfSuccessful: true
                )        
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
