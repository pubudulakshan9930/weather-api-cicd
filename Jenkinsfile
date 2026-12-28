
pipeline {
    agent any

    stages {

        stage('Pipeline Initialization') {
            steps {
                echo 'Weather API CI/CD Pipeline Started!'
            }
        }

        stage('Backend Tests') {
            steps {
                echo 'Running backend automated tests...'

                sh '''
                    docker run --rm \
                        -v "$WORKSPACE/backend:/app" \
                        -w /app \
                        python:3.14-slim \
                        sh -c "pip install --no-cache-dir -r requirements.txt && python -m pytest -v"
                '''
            }
        }
    }
}
