
pipeline {
    agent any

    stages {

        stage('Pipeline Initialization') {
            steps {
                echo 'Weather API CI/CD Pipeline Started!'
            }
        }

stage('Kubernetes Connection Test') {
    steps {
        withCredentials([
            file(
                credentialsId: 'weather-kubeconfig',
                variable: 'KUBECONFIG'
            )
        ]) {
            sh '''
                kubectl get nodes
                kubectl get deployments
            '''
        }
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
stage('Docker Image Build') {
    steps {
        echo 'Building Docker images...'

        sh '''
            docker build \
                -t pubudul/weather-api-backend:${BUILD_NUMBER} \
                -t pubudul/weather-api-backend:latest \
                "$WORKSPACE/backend"

            docker build \
                -t pubudul/weather-api-frontend:${BUILD_NUMBER} \
                -t pubudul/weather-api-frontend:latest \
                "$WORKSPACE/frontend"
        '''
    }
}

stage('Docker Hub Push') {
    steps {
        echo 'Pushing Docker images to Docker Hub...'

        withCredentials([
            usernamePassword(
                credentialsId: 'dockerhub-credentials',
                usernameVariable: 'DOCKERHUB_USERNAME',
                passwordVariable: 'DOCKERHUB_TOKEN'
            )
        ]) {
            sh '''
                set +x

                echo "$DOCKERHUB_TOKEN" | docker login \
                    --username "$DOCKERHUB_USERNAME" \
                    --password-stdin

                docker push pubudul/weather-api-backend:${BUILD_NUMBER}
                docker push pubudul/weather-api-backend:latest

                docker push pubudul/weather-api-frontend:${BUILD_NUMBER}
                docker push pubudul/weather-api-frontend:latest

                docker logout
            '''
        }
    }
}


    }
}
