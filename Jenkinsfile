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
        stage('Checkout Source Code') {
            steps {
                echo 'Checking out source code from GitHub'
                checkout scm
            }
        }

        stage('Verify Project Structure') {
            steps {
                sh '''
                    test -f frontend/package.json
                    test -f frontend/package-lock.json
                    test -f backend/package.json
                    test -f backend/package-lock.json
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
                '''
            }
        }

        stage('Install Backend Dependencies') {
            steps {
                dir('backend') {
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

        stage('Install Frontend Dependencies') {
            steps {
                dir('frontend') {
                    sh 'npm ci'
                }
            }
        }

        stage('Build Frontend') {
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

    post {
        success {
            echo 'Frontend and backend builds successful!'
        }

        failure {
            echo 'Build failed. Check console output.'
        }

        always {
            echo 'Pipeline execution finished.'
        }
    }
}
