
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
                --volumes-from jenkins \
                -w "$WORKSPACE/backend" \
                python:3.14-slim \
                sh -c "pip install --no-cache-dir -r requirements.txt && python -m pytest -v"
        '''
    }
}
stage('Frontend Build') {
    steps {
        echo 'Building React frontend for production...'

        sh '''
            docker run --rm \
                --volumes-from jenkins \
                -w "$WORKSPACE/frontend" \
                node:24-alpine \
                sh -c "npm ci && npm run build"
        '''
    }
}

    }
}
